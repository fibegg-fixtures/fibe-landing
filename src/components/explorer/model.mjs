// Fictional Compose stacks for the public demo. Keep the row order in sync with SCREENSHOTS.md.
const db = {name: 'db', image: 'postgres:17', output: 'database system is ready to accept connections'};
const cache = {name: 'cache', image: 'redis:7-alpine', output: 'Ready to accept connections on port 6379'};
const checkoutApi = {repo: 'checkout-api', branches: ['main', 'tax-fix'], needs: ['db', 'cache']};

export const specs = {
  Checkout: [
    {name: 'web', repo: 'checkout-web', branches: ['new-cart', 'main', 'fix/retry'], needs: ['api'], output: 'GET /cart 200 · 18 ms'},
    {...checkoutApi, name: 'api', output: 'POST /checkout/estimate 200 · 32 ms'},
    {...checkoutApi, name: 'worker', output: 'Processed job cart.updated · 12 ms'},
    db, cache,
  ],
  Storefront: [
    {name: 'web', repo: 'storefront', branches: ['main', 'refunds-mobile', 'catalog-search'], needs: ['api'], output: 'GET /products 200 · 23 ms'},
    {name: 'api', repo: 'catalog-api', branches: ['main', 'search-v2'], needs: ['db', 'cache'], output: 'GET /catalog/search 200 · 15 results'},
    db, cache,
  ],
  Orders: [
    {name: 'api', repo: 'orders-api', branches: ['main', 'order-history'], needs: ['db'], output: 'GET /orders 200 · 84 ms'},
    db,
  ],
  Notifications: [
    {name: 'worker', repo: 'notifications', branches: ['main', 'receipt-emails'], needs: ['cache'], output: 'Rendered receipt email · 4 ms'},
    cache,
  ],
};

const rows = [
  ['checkout-qa', 'Checkout', 'dev-host', 2],
  ['checkout-main', 'Checkout', 'dev-host', null, {web: 'main'}],
  ['cart-v1', 'Checkout', 'dev-host', null, {web: 'main'}, true],
  ['refunds-mobile', 'Storefront', 'preview-host', 1, {web: 'refunds-mobile'}],
  ['orders-api', 'Orders', 'build-host'],
  ['tax-fix', 'Checkout', 'preview-host', 3, {web: 'main', api: 'tax-fix'}],
  ['receipt-emails', 'Notifications', 'preview-host', null, {worker: 'receipt-emails'}, true],
  ['catalog-search', 'Storefront', 'build-host', 4, {web: 'catalog-search'}],
  ['release-demo', 'Storefront', 'preview-host', 5],
];

function startup(service) {
  const {name, repo, branch, image, output} = service;
  return [
    [name, repo ? 'Starting ' + repo + ' @ ' + branch : 'Starting ' + image],
    [name, output],
  ];
}

function shutdown(services) {
  return services.map(({name}) => [name, 'Stopped · exit code 0']);
}

function stamp(entries, now) {
  return entries.map(([service, message], i) => ({
    service, message, time: now - (entries.length - i - 1) * 1000,
  }));
}

export function createPlaygrounds(preview = {}, now = Date.now()) {
  return rows.map(([name, spec, host, days, overrides, stopped = false]) => {
    const branches = name === 'checkout-qa' ? preview : overrides;
    return createPlayground({name, spec, host, days, branches, stopped}, now - 120000);
  });
}

export function servicesFor(spec, version) {
  // Checkout v2 preceded the asynchronous worker. v3 added it.
  return spec === 'Checkout' && version === 2 ? specs.Checkout.filter(s => s.name !== 'worker') : specs[spec];
}

export function createPlayground({name, spec, host, days, deadline = days ? 'Destroy' : 'Never', branches, stopped = false, version = spec === 'Checkout' ? 3 : null}, now) {
  const services = servicesFor(spec, version).map(service => {
    if (!service.repo) return service;
    const branch = branches?.[service.name];
    return {...service, branch: service.branches.includes(branch) ? branch : service.branches[0]};
  });
  const entries = services.slice().reverse().flatMap(startup);
  if (stopped) entries.push(...shutdown(services));
  return {name, spec, host, version, days: deadline === 'Never' ? null : days, deadline, services, stopped, logs: stamp(entries, now)};
}

// Each Playground owns its own pending rollout and bounded log history.
export function updatePlayground(pg, action, now = Date.now()) {
  const log = entries => [...pg.logs, ...entries.map(([service, message]) => ({service, message, time: now}))].slice(-150);
  if (pg.pending) {
    if (action.type !== 'finish') return pg;
    const {name, branch} = pg.pending;
    const service = {...pg.services.find(s => s.name === name), branch};
    return {
      ...pg,
      pending: null,
      lastRollout: name,
      services: pg.services.map(s => s.name === name ? service : s),
      logs: log([...startup(service), [name, 'Rollout complete · ' + branch + ' is healthy']]),
    };
  }
  if (action.type === 'deadline') {
    const {deadline} = action;
    if (!['Never', 'Destroy', 'Stop'].includes(deadline)) return pg;
    const days = deadline === 'Never' ? null : action.days;
    if (deadline !== 'Never' && (!Number.isInteger(days) || days < 1)) return pg;
    if (deadline === pg.deadline && days === pg.days) return pg;
    return {...pg, deadline, days};
  }
  // Visitors can advance this sample to its Stop without waiting for the deadline.
  if (action.type === 'due') {
    if (pg.deadline !== 'Stop') return pg;
    const logs = pg.stopped ? pg.logs : log(shutdown(pg.services));
    return {...pg, deadline: 'Never', days: null, stopped: true, logs, lastRollout: null};
  }
  if (action.type === 'toggle') {
    const entries = pg.stopped ? pg.services.slice().reverse().flatMap(startup) : shutdown(pg.services);
    return {...pg, stopped: !pg.stopped, lastRollout: null, logs: log(entries)};
  }
  if (action.type === 'rollout' && !pg.stopped) {
    const {name, branch} = action;
    const service = pg.services.find(s => s.name === name);
    if (service?.branches?.includes(branch) && service.branch !== branch) {
      return {...pg, pending: {name, branch}, logs: log([[name, 'Building ' + service.repo + ' @ ' + branch]])};
    }
  }
  return pg;
}

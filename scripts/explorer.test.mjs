import {list, graph} from '../src/components/explorer/targets.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {entryFor, entryFromSearch, sections} from '../src/components/explorer/entry.mjs';
import {change, createWorkspace, launchError} from '../src/components/explorer/workspace.mjs';
import {createPlaygrounds, updatePlayground} from '../src/components/explorer/model.mjs';

test('each row opens its own Playground in both list exports', () => {
  for (const width of [960, 1600]) {
    const img = {dataset: {fibeDemo: 'playgrounds'}, src: '/img/heroes/playgrounds-' + width + '.webp', clientWidth: width, clientHeight: width * 730 / 1344};
    assert.deepEqual(entryFor(img), {section: 'Playgrounds'});
    assert.deepEqual(entryFor(img, {offsetX: 10, offsetY: 210}), {section: 'Playgrounds'});
    createPlaygrounds().forEach((_, row) => {
      const event = {offsetX: width * 0.3, offsetY: (227 + row * 51) * img.clientHeight / 730};
      assert.deepEqual(entryFor(img, event), {section: 'Configuration', row});
    });
  }
});

test('the cropped service screenshot uses the same nodes as the full capture', () => {
  for (const clientHeight of [220, 260]) {
    const img = {dataset: {fibeDemo: 'service'}, src: '/img/screens/community/open-service.jpg', clientWidth: 500, clientHeight};
    assert.equal(entryFor(img, {offsetX: 228, offsetY: 121}).service, 'api');
    assert.equal(entryFor(img, {offsetX: 140, offsetY: 194}).service, 'cache');
    assert.equal(entryFor(img, {offsetX: 30, offsetY: 10}).service, undefined);
  }
});

test('every project has valid dependencies and service logs', () => {
  for (const pg of createPlaygrounds()) {
    for (const s of pg.services) {
      assert.ok(pg.logs.some(line => line.service === s.name));
      for (const dep of s.needs || []) assert.ok(pg.services.some(other => other.name === dep));
      if (s.repo) assert.ok(s.branches.includes(s.branch));
    }
  }
});

test('preview choices and rollouts affect only the targeted Playground and service', () => {
  const [qa, main] = createPlaygrounds({web: 'main', api: 'tax-fix'});
  assert.equal(qa.services[0].branch, 'main');
  assert.equal(qa.services[1].branch, 'tax-fix');
  assert.equal(main.services[1].branch, 'main');
  const pending = updatePlayground(qa, {type: 'rollout', name: 'web', branch: 'fix/retry'});
  assert.equal(pending.services[0].branch, 'main');
  assert.equal(pending.pending.branch, 'fix/retry');
  assert.equal(updatePlayground(pending, {type: 'toggle'}), pending);
  const completed = updatePlayground(pending, {type: 'finish'});
  assert.equal(completed.services[0].branch, 'fix/retry');
  assert.deepEqual(completed.services.slice(1), qa.services.slice(1));
  assert.equal(main.services[0].branch, 'main');
  assert.match(completed.logs.at(-1).message, /fix\/retry is healthy/);
  assert.equal(createPlaygrounds()[0].services[0].branch, 'new-cart');
});

test('stopped Playgrounds keep configuration and reject rollouts until started', () => {
  const cart = createPlaygrounds()[2];
  const change = {type: 'rollout', name: 'web', branch: 'new-cart'};
  assert.equal(updatePlayground(cart, change), cart);
  const running = updatePlayground(cart, {type: 'toggle'});
  assert.equal(running.stopped, false);
  assert.deepEqual(running.services, cart.services);
  assert.ok(updatePlayground(running, change).pending);
  assert.equal(updatePlayground(running, {...change, name: 'db'}), running);
  assert.equal(updatePlayground(running, {...change, branch: 'unknown'}), running);
});

test('all sample sections have direct links and screenshots open the relevant flow', () => {
  for (const section of sections) {
    assert.equal(entryFromSearch('?demo=' + section.toLowerCase().replace(' ', '-')).section, section);
  }
  assert.equal(entryFromSearch('?demo=unknown'), undefined);
  assert.deepEqual(entryFor({dataset: {fibeDemo: 'agent'}}), {section: 'Bridge'});
});

test('unbadged captures never open a demo, even if they reuse a hero asset', () => {
  for (const name of ['schedule.jpg', 'inbox.jpg', 'checkout-agent.jpg', 'open-service.jpg', 'playgrounds-960.webp', 'agents-rich.jpg']) {
    assert.equal(entryFor({src: '/img/' + name, dataset: {}}), null);
  }
});

test('Template versions apply to new launches only and quotas leave existing copies intact', () => {
  const original = createWorkspace({}, 1000000);
  const event = {type: 'launch', spec: 'Checkout', name: 'checkout-v2', host: 'dev-host', branches: {api: 'tax-fix'}, now: 1100000};
  const v2 = change(original, {type: 'version', value: 2, now: 1050000});
  const result = change(v2, event);
  assert.equal(result.items[0].version, 3);
  assert.equal(result.items.at(-1).version, 2);
  assert.equal(result.items.at(-1).services.length, 4);
  assert.equal(result.items.at(-1).services[1].branch, 'tax-fix');
  assert.equal(result.audit[0].resource, event.name);
  assert.deepEqual(result.notices, [event.name]);
  assert.match(launchError(result, event), /already exists/);
  const limited = change(result, {type: 'limit', value: 0, now: 1200000});
  assert.equal(limited.audit[0].channel, 'Admin');
  assert.equal(change(limited, {...event, name: 'another'}), limited);
  assert.equal(limited.items.length, 10);
});

test('maintenance blocks placements, leaves containers running and requires re-enabling CI', () => {
  const original = createWorkspace();
  const toggle = {type: 'host', name: 'dev-host', now: Date.now()};
  const ci = {type: 'task', source: 'Pull request', host: 'dev-host', branch: 'fix/retry', now: Date.now()};
  const disabled = change(original, toggle);
  assert.equal(disabled.items, original.items);
  assert.match(launchError(disabled, {host: 'dev-host', name: 'review'}), /enabled Host/);
  assert.equal(change(disabled, ci), disabled);
  const enabled = change(disabled, toggle);
  assert.equal(change(enabled, ci), enabled);
  const ready = change(enabled, {type: 'trigger', value: true, now: Date.now()});
  assert.equal(change(ready, {...ci, branch: 'main'}), ready);
  const result = change(ready, ci);
  assert.equal(result.runs[0].exit, 1);
  assert.equal(result.audit[0].channel, 'System');
});

test('a scheduled run keeps its watched-service result separately from manual runs', () => {
  const state = createWorkspace();
  const job = {type: 'task', source: 'Schedule', host: 'build-host', branch: 'main', now: Date.now()};
  assert.equal(change(state, job), state);
  const scheduled = change(state, {type: 'schedule', value: 'Every day at 9am', now: Date.now()});
  const result = change(scheduled, job);
  assert.equal(result.runs[0].exit, 0);
  assert.deepEqual(result.runs.slice(1), state.runs);
});

test('only accepted operations appear in the audit history, without duplicate completion events', () => {
  const state = createWorkspace();
  const action = {type: 'playground', name: 'checkout-qa', now: Date.now()};
  const pending = change(state, {...action, operation: {type: 'rollout', name: 'web', branch: 'main'}});
  assert.equal(pending.audit.length, state.audit.length + 1);
  assert.equal(change(pending, {...action, operation: {type: 'toggle'}}), pending);
  const completed = change(pending, {...action, operation: {type: 'finish'}});
  assert.equal(completed.items[0].services[0].branch, 'main');
  assert.equal(completed.audit, pending.audit);
});

test('Bridge keeps conversations separate and snapshots replies at send time', () => {
  const state = createWorkspace();
  const question = {type: 'message', value: 'Compare branches', now: 300};
  const first = change(state, question);
  assert.equal(first.agents[0].threads[0][1].reply.rows[0][1], 'new-cart vs. main');
  const event = {type: 'playground', name: 'checkout-qa', now: 400};
  const pending = change(first, {...event, operation: {type: 'rollout', name: 'web', branch: 'main'}});
  const done = change(pending, {...event, operation: {type: 'finish'}});
  const second = change(change(done, {type: 'newThread'}), question);
  assert.equal(second.agents[0].threads[0][0].reply.rows[0][1], 'Both on main');
  assert.equal(second.agents[0].threads[1][1].reply.rows[0][1], 'new-cart vs. main');
  assert.equal(second.audit, done.audit);
  const switched = change(second, {type: 'chooseAgent', value: 1});
  const answer = change(switched, {type: 'message', value: 'Show QA logs', now: 500});
  assert.equal(answer.agents[0], second.agents[0]);
  assert.match(answer.agents[1].threads[0].at(-1).reply.rows[0][1], /main is healthy/);
});

test('Bridge creates sample Agents, respects Host availability and preserves stopped chat', () => {
  const state = createWorkspace();
  const create = {type: 'createAgent', name: 'test-agent', host: 'dev-host', provider: 'Gemini', now: 100};
  const created = change(state, create);
  assert.equal(created.activeAgent, 3);
  assert.equal(created.agents[3].network, 'Off');
  for (const network of ['Tailscale', 'NetBird', 'ZeroTier', 'WireGuard']) {
    const sample = change(state, {...create, network});
    assert.equal(sample.agents[3].network, network);
    assert.equal(sample.agents[0].network, 'Off');
  }
  assert.equal(change(state, {...create, network: 'unknown'}), state);
  assert.equal(created.audit[0].action, 'agent.create');
  assert.equal(change(created, create), created);
  const start = {type: 'agent', value: true, now: 200};
  const paused = change(created, {type: 'host', name: 'dev-host', now: 150});
  assert.equal(change(paused, start), paused);
  const question = {type: 'message', value: 'Show status', now: 300};
  assert.equal(change(created, question), created);
  const answer = change(change(created, start), question);
  const stopped = change(answer, {...start, value: false});
  assert.equal(stopped.agents[3].threads[0][0].message, question.value);
  assert.equal(stopped.agents[3].running, false);
  assert.equal(stopped.agents[0].running, true);
});

test('a failed Task opens its own conversation on checkout-agent', () => {
  const state = change(createWorkspace(), {type: 'chooseAgent', value: 1});
  const review = change(state, {type: 'review', run: state.runs[0], now: 100});
  assert.equal(review.activeAgent, 0);
  assert.match(review.agents[0].threads[0][0].reply.text, /#42 failed on fix\/retry/);
  assert.equal(review.agents[0].threads[1], state.agents[0].threads[0]);
});

test('exported targets match the sample project and every service opens by name', () => {
  const rows = createPlaygrounds();
  assert.deepEqual(list.targets.map(([name]) => name), rows.map(pg => pg.name));
  assert.deepEqual(graph.targets.map(([name]) => name).sort(), rows[0].services.map(s => s.name).sort());
  const img = {dataset: {fibeDemo: 'service'}, clientWidth: graph.width, clientHeight: graph.height};
  for (const [service, x, y, w, h] of graph.targets) {
    assert.equal(entryFor(img, {offsetX: x + w / 2, offsetY: y + h / 2}).service, service);
  }
});

test('demo email changes stay local to the session and Audit Logs omit field values', () => {
  const mail = {relay: 'smtp+starttls://smtp.example.com:587', sender: 'team@example.com'};
  const initial = createWorkspace();
  const next = change(initial, {type: 'mail', value: mail, now: 1});
  assert.deepEqual(next.mail, mail);
  assert.equal(next.audit[0].channel, 'Admin');
  assert.equal(JSON.stringify(next.audit).includes('example.com'), false);
  assert.deepEqual(createWorkspace().mail, initial.mail);
});

test('a scheduled Stop is consumed once and leaves the Playground ready for Start', () => {
  const state = createWorkspace();
  const act = (current, operation) => change(current, {type: 'playground', name: 'checkout-qa', operation, now: 500});
  const scheduled = act(state, {type: 'deadline', deadline: 'Stop', days: 1});
  assert.equal(scheduled.items[0].deadline, 'Stop');
  assert.equal(scheduled.audit[0].action, 'playground.update');
  assert.equal(scheduled.items[1], state.items[1]);
  const stopped = act(scheduled, {type: 'due'});
  assert.equal(stopped.items[0].stopped, true);
  assert.equal(stopped.items[0].deadline, 'Never');
  assert.equal(stopped.items[0].days, null);
  assert.equal(stopped.audit[0].channel, 'System');
  const restarted = act(stopped, {type: 'toggle'});
  assert.equal(restarted.items[0].stopped, false);
  assert.deepEqual(restarted.items[0].services, state.items[0].services);
  assert.equal(act(restarted, {type: 'due'}), restarted);
  const cleared = act(scheduled, {type: 'deadline', deadline: 'Never'});
  assert.equal(act(cleared, {type: 'due'}), cleared);
  assert.equal(act(scheduled, {type: 'deadline', deadline: 'Stop', days: 0}), scheduled);
});

test('Host operation slots limit concurrent rollouts without limiting running Playgrounds', () => {
  const state = createWorkspace();
  const slots = value => change(state, {type: 'concurrency', name: 'dev-host', value});
  for (const invalid of [0, 1.5, 17]) assert.equal(slots(invalid), state);
  assert.equal(slots(16).concurrency['dev-host'], 16);
  const run = (s, name, branch) => change(s, {type: 'playground', name, operation: {type: 'rollout', name: 'web', branch}});
  const busy = run(slots(1), 'checkout-qa', 'main');
  assert.ok(busy.items[0].pending);
  assert.equal(run(busy, 'checkout-main', 'new-cart'), busy);
  assert.ok(run(busy, 'refunds-mobile', 'main').items[3].pending);
  const done = change(busy, {type: 'playground', name: 'checkout-qa', operation: {type: 'finish'}});
  assert.ok(run(done, 'checkout-main', 'new-cart').items[1].pending);
  assert.equal(createWorkspace().concurrency['dev-host'], 2);
});

test('a new Spec launch can keep its data with Stop or clear the deadline entirely', () => {
  const launch = deadline => change(createWorkspace(), {type: 'launch', name: 'try-stop', spec: 'Checkout',
    host: 'dev-host', deadline, days: 2, now: 500}).items.at(-1);
  assert.equal(launch('Stop').deadline, 'Stop');
  assert.equal(launch('Never').days, null);
  assert.equal(launch('Destroy').days, 2);
});

test('Isolation demo distinguishes accepted operations from completed reads in both editions', async () => {
  const {readFileSync} = await import('node:fs');
  const {isolationChecks} = await import('../src/components/isolationChecks.mjs');
  const checks = allowed => {
    const sample = {allowed, reason: 'example', kind: allowed ? 'allowed' : 'denied-scope'};
    return isolationChecks({
      listPg: {...sample, label: allowed ? '200 (3 records)' : '403 Blocked'},
      qaRestart: sample, prodRestart: sample, qaDelete: sample, prodHost: sample, secretsRead: sample,
    });
  };
  assert.deepEqual(checks(false).map(row => row.status), Array(6).fill('403 Blocked'));
  for (const edition of ['community/', '']) {
    const contract = new URL(`../static/native/${edition}openapi.json`, import.meta.url);
    const {paths} = JSON.parse(readFileSync(contract, 'utf8'));
    for (const {endpoint, status} of checks(true)) {
      const [method, target] = endpoint.split(' ');
      const route = target.replace(/\/\d+(?=\/|$)/g, '/{id}');
      // The demo uses an Enterprise workspace. Secret Vault is exclusive to that edition.
      if (edition === 'community/' && route === '/api/secrets') {
        assert.equal(paths[route], undefined);
        continue;
      }
      assert.ok(paths[route]?.[method.toLowerCase()], endpoint);
      const {responses} = paths[route][method.toLowerCase()];
      const code = status.split(' ')[0];
      assert.match(code, /^2\d\d$/);
      assert.ok(Object.hasOwn(responses, code), `${edition || 'enterprise/'} ${endpoint} does not return ${code}`);
    }
  }
});

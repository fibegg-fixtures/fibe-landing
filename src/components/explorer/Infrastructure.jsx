import React, {useState} from 'react';
import {servicesFor, specs} from './model.mjs';
import {hosts, launchError, repositories} from './workspace.mjs';
import {Facts, Grid, Head, Pane, Pick, Previews, Tabs, useDemo} from './UI';
import styles from './Explorer.module.css';

export function Hosts() {
  const {state, route, send, go} = useDemo();
  const [host, select] = useState(route.host || 'dev-host');
  const disabled = state.disabled.includes(host);
  const [purpose, cpu, memory, disk] = hosts[host];
  const items = state.items.filter(pg => pg.host === host);
  return (
    <>
      <Head count={Object.keys(hosts).length} />
      <Tabs options={Object.keys(hosts)} current={host} onChange={select} />
      <Grid>
        <Pane title={host}>
          <Facts rows={[
            ['Use', purpose], ['Status', disabled ? 'Disabled' : 'Connected over SSH'],
            ['Machine', cpu + ' · ' + memory + ' RAM'], ['Disk used', disk + ' of 100 GB'],
          ]} />
          <progress value={disk} max="100" aria-label="Disk used" />
          <Pick label="Playground concurrency" options={Array.from({length: 16}, (_, i) => i + 1)}
            value={state.concurrency[host]} onChange={value => send({type: 'concurrency', name: host, value: Number(value)})} />
          <small>Simultaneous operations on this Host. Running Playgrounds do not use a slot.</small>
          <p role="status">{disabled ? 'New launches are paused. Existing containers stay on this Host.' + (host === 'dev-host' ? ' Re-enable the CI trigger after maintenance.' : '') : 'Disable new launches before planned maintenance.'}</p>
          <button className={styles.secondary} onClick={() => send({type: 'host', name: host})}>{disabled ? 'Enable Host' : 'Disable Host'}</button>
        </Pane>
        <Pane title="Playgrounds on this Host">
          <Previews items={items} />
          <button className={styles.primary} disabled={disabled} onClick={() => go('Launch', {host})}>Launch on {host}</button>
        </Pane>
      </Grid>
    </>
  );
}

export function Repositories() {
  const {state, route, go} = useDemo();
  const [repo, setRepo] = useState(route.repo || 'checkout-web');
  const [branch, setBranch] = useState('main');
  const spec = Object.keys(specs).find(key => specs[key].some(s => s.repo === repo));
  const service = specs[spec].find(s => s.repo === repo);
  const items = state.items.filter(pg => pg.services.some(s => s.repo === repo && s.branch === branch));
  return (
    <>
      <Head count={Object.keys(repositories).length} />
      <Grid>
        <Pane title="Connected Repositories">
          <div className={styles.repoSelect}>
            <Pick label="Repository" options={Object.keys(repositories)} value={repo}
              onChange={name => {setRepo(name); setBranch('main');}} />
          </div>
          {Object.keys(repositories).map(name => (
            <button key={name} className={styles.preview} aria-pressed={name === repo}
              onClick={() => {setRepo(name); setBranch('main');}}>
              {name}<small>{repositories[name].length} branches</small>
            </button>
          ))}
        </Pane>
        <Pane title={'acme/' + repo}>
          <Pick label="Git branch" options={repositories[repo]} value={branch} onChange={setBranch} />
          <p>{spec} builds {specs[spec].filter(s => s.repo === repo).map(s => s.name).join(' and ')} from this Repository.</p>
          <h3>Playgrounds using {branch}</h3>
          {items.length ? <Previews items={items} /> : <p>No copies use this branch yet.</p>}
          <button className={styles.primary} onClick={() => go('Launch', {spec, branches: {[service.name]: branch}})}>Preview this branch</button>
        </Pane>
      </Grid>
    </>
  );
}

function Compose({services}) {
  const lines = ['services:'];
  for (const service of services) {
    lines.push('  ' + service.name + ':');
    if (service.image) lines.push('    image: ' + service.image);
    else {
      lines.push('    build: .', '    labels:', '      fibe.gg/repo_url: https://github.com/acme/' + service.repo,
        '      fibe.gg/branch: ' + service.branches[0]);
      if (service.name === 'worker') lines.push('    command: npm run worker');
      if (service.needs) lines.push('    depends_on: [' + service.needs.join(', ') + ']');
    }
  }
  return <pre className={styles.yaml} tabIndex={0}>{lines.join('\n')}</pre>;
}

export function Templates() {
  const {state, send, go} = useDemo();
  const [version, select] = useState(3);
  const services = servicesFor('Checkout', version);
  const linked = version === state.version;
  return (
    <>
      <Head />
      <Grid>
        <Pane title="Checkout stack">
          <Facts rows={[['Repository', 'checkout-web'], ['Source', 'main / fibe.yml'], ['Checkout Spec', 'Pinned to v' + state.version]]} />
          <Tabs options={['v3', 'v2']} current={'v' + version} onChange={label => select(Number(label.slice(1)))} />
          <p>{version === 3 ? 'Adds a worker to process cart changes in the background.' : 'Runs the web app, API, PostgreSQL and Redis without a background worker.'}</p>
          <p role="status">{linked ? 'New Checkout launches use this version.' : 'Switching versions leaves existing Playgrounds alone.'}</p>
          {linked
            ? <button className={styles.primary} onClick={() => go('Specs')}>Open Checkout Spec</button>
            : <button className={styles.primary} onClick={() => send({type: 'version', value: version})}>Switch Checkout to v{version}</button>}
        </Pane>
        <Pane title={'Compose · ' + services.length + ' services'}><Compose services={services} /></Pane>
      </Grid>
    </>
  );
}

export function Specs() {
  const {state, route, go} = useDemo();
  const [spec, select] = useState(route.spec || 'Checkout');
  const services = servicesFor(spec, state.version);
  const job = spec === 'Checkout tests';
  return (
    <>
      <Head count={Object.keys(specs).length + 1} />
      <Tabs options={[...Object.keys(specs), 'Checkout tests']} current={spec} onChange={select} />
      {job ? (
        <Pane title="Checkout tests · Job mode">
          <Facts rows={[['Repository', 'checkout-web'], ['Command', 'npm test'], ['Watched service', 'test'], ['Supporting service', 'db'], ['Schedule', state.schedule], ['Pull requests', state.trigger ? 'fix/retry on dev-host' : 'Off']]} />
          <button className={styles.primary} onClick={() => go('Tasks')}>Run a Task</button>
        </Pane>
      ) : (
        <Grid>
          <Pane title={spec + ' · Service mode'}>
            {spec === 'Checkout'
              ? <button className={styles.link} onClick={() => go('Templates')}>Checkout stack · Template v{state.version} ›</button>
              : <p>Saved from Docker Compose</p>}
            <Facts rows={services.map(s => [s.name, s.repo ? s.repo + ' @ ' + s.branches[0] : s.image])} />
            <button className={styles.primary} onClick={() => go('Launch', {spec})}>Launch Playground</button>
            <details className={styles.source}><summary>View Compose</summary><Compose services={services} /></details>
          </Pane>
          <Pane title="Playgrounds"><Previews items={state.items.filter(pg => pg.spec === spec)} /></Pane>
        </Grid>
      )}
    </>
  );
}

export function Launch() {
  const {state, route, send, go} = useDemo();
  const [spec, select] = useState(route.spec || 'Checkout');
  const [host, setHost] = useState(route.host || Object.keys(hosts).find(h => !state.disabled.includes(h)) || '');
  const [branches, setBranches] = useState(route.branches || {});
  const [name, setName] = useState('');
  const [deadline, setDeadline] = useState('Never');
  const [days, setDays] = useState('2');
  const services = servicesFor(spec, state.version);
  const suggested = spec.toLowerCase() + '-preview-' + (state.items.length + 1);
  const event = {type: 'launch', spec, name: name || suggested, host, branches, deadline, days: Number(days)};
  const error = launchError(state, event);
  return (
    <>
      <Head />
      <Grid>
        <Pane title="Launch settings">
          <Pick label="Spec" options={Object.keys(specs)} value={spec} onChange={s => {select(s); setBranches({});}} />
          <Pick label="Host" options={Object.keys(hosts).filter(h => !state.disabled.includes(h))} value={host} onChange={setHost} />
          <label>Playground name<input value={name} placeholder={suggested} maxLength={30} onChange={e => setName(e.target.value)} /></label>
          <Pick label="Expiration" options={['Never', 'Destroy', 'Stop']} value={deadline} onChange={setDeadline} />
          {deadline !== 'Never' && <Pick label={deadline + ' after (days)'} options={['1', '2', '7', '14']} value={days} onChange={setDays} />}
          {deadline === 'Stop' && <small>Stop once and keep your data volumes. Use Start to resume.</small>}
        </Pane>
        <Pane title="Service branches">
          {services.filter(s => s.repo).map(s => (
            <Pick key={s.name} label={s.name + ' · ' + s.repo} value={branches[s.name] || s.branches[0]} options={s.branches}
              onChange={branch => setBranches({...branches, [s.name]: branch})} />
          ))}
          <p role="status">{error || services.length + ' services will run on ' + host + '.'}</p>
          {error && (!host || state.items.length >= state.limit)
            ? <button className={styles.link} onClick={() => go(!host ? 'Hosts' : 'Admin')}>{!host ? 'Manage Hosts' : 'Review quota'}</button>
            : <button className={styles.primary} disabled={!!error} onClick={() => {
                send(event);
                go('Configuration', {row: state.items.length});
              }}>Launch Playground</button>}
        </Pane>
      </Grid>
    </>
  );
}

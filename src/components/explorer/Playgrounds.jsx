import React, {useEffect, useRef, useState} from 'react';
import {rolloutLimitReached} from './workspace.mjs';
import FibeIcon from '../FibeIcons';
import {Head, Status, status, useDemo} from './UI';
import styles from './Explorer.module.css';

export function PlaygroundList() {
  const {state: {items}, open, go} = useDemo();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('');
  const [picked, pick] = useState('');
  const [inspection, show] = useState(true);
  const matches = items.filter(pg =>
    pg.name.includes(query.trim().toLowerCase()) &&
    (!filter || status(pg) === filter));
  const current = matches.find(pg => pg.name === picked) || matches[0];
  return (
    <>
      <Head count={matches.length}>
        <button className={styles.primary} onClick={() => go('Launch')}>+ New Playground</button>
      </Head>
      <div className={styles.filters}>
        <input type="search" aria-label="Search Playgrounds" placeholder="Find by name" value={query} onChange={e => setQuery(e.target.value)} />
        <select aria-label="Filter by status" value={filter} onChange={e => setFilter(e.target.value)}>
          <option value="">All statuses</option>
          <option>Running</option>
          <option>Stopped</option>
          <option>In progress</option>
        </select>
      </div>
      <div className={styles.strip}>
        <small>{matches.filter(pg => status(pg) === 'Running').length} running · {matches.length} shown</small>
        <button className={styles.secondary} aria-pressed={inspection} onClick={() => show(!inspection)}>{inspection ? 'Hide' : 'Show'} inspector</button>
      </div>
      <div className={styles.directory} data-split={Boolean(inspection && current)}>
      <div className={styles.list}>
        <div className={styles.columns} aria-hidden="true">
          <span>Playground</span><span>Status</span><span>Host</span><span>Spec</span><span>Expiration</span>
        </div>
        {matches.map(pg => (
          <div className={styles.resource} key={pg.name} data-selected={inspection && pg === current}>
          <button className={styles.columns} onClick={() => open(pg)} aria-label={'Open ' + pg.name}>
            <strong><FibeIcon name="playgrounds" />{pg.name}</strong>
            <Status pg={pg} />
            <span>{pg.host}</span><span>{pg.spec}</span>
            <span>{deadlineLabel(pg)}</span>
            <span className={styles.arrow}>Console ›</span>
          </button>
          {inspection && <button className={styles.inspect} aria-pressed={current === pg} aria-label={'Inspect ' + pg.name} onClick={() => pick(pg.name)}>◎</button>}
          </div>
        ))}
        {!matches.length && <p role="status">No Playgrounds match. <button className={styles.link} onClick={() => {setQuery(''); setFilter('');}}>Clear filters</button></p>}
      </div>
      {inspection && current && <DirectoryInspector key={current.name} pg={current} open={open} />}
      </div>
    </>
  );
}

function DirectoryInspector({pg, open}) {
  const [service, select] = useState(pg.services[0]);
  const [logs, toggle] = useState(false);
  return (
    <aside className={styles.peek} aria-label="Playground inspector">
      <div className={styles.strip}><h3>{pg.name}</h3><Status pg={pg} /></div>
      <small>{pg.spec} · {pg.host}</small>
      <div className={styles.strip}>
        <button className={styles.primary} onClick={() => open(pg)}>Open console</button>
        <button className={styles.secondary} aria-expanded={logs} onClick={() => toggle(!logs)}>{logs ? 'Hide logs' : 'Live logs'}</button>
      </div>
      <div className={styles.nodes}>{pg.services.map(s => (
        <button key={s.name} aria-pressed={service.name === s.name} onClick={() => select(s)}>{s.name}</button>
      ))}</div>
      <strong>{service.repo ? service.repo + ' @ ' + service.branch : service.image}</strong>
      <small>{service.needs ? 'Depends on ' + service.needs.join(', ') : 'No dependencies'}</small>
      {logs && <pre role="log">{pg.logs.filter(line => line.service === service.name).map(line => line.message).join('\n')}</pre>}
    </aside>
  );
}

// Positions on the Compose canvas, in percent. Derive edges from the Spec.
const positions = {db: [17, 26], cache: [17, 74], api: [50, 26], worker: [50, 74], web: [83, 50]};

function Services({pg, selected, select}) {
  return (
    <div className={styles.canvas} role="group" aria-label="Services">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {pg.services.map(s => s.needs?.map(dep => {
          const [x, y] = positions[s.name];
          const [dx, dy] = positions[dep];
          const mid = (x + dx) / 2;
          return <path key={s.name + dep} d={`M${x} ${y} C${mid} ${y} ${mid} ${dy} ${dx} ${dy}`} vectorEffect="non-scaling-stroke" />;
        }))}
      </svg>
      {pg.services.map(s => {
        const [left, top] = positions[s.name];
        return (
          <button key={s.name} aria-pressed={selected === s.name} onClick={() => select(s.name)}
            style={{left: left + '%', top: top + '%'}}>
            <strong><FibeIcon name={s.repo ? 'repositories' : 'package'} />{s.name}</strong>
            <span>{s.branch || s.image}</span>
          </button>
        );
      })}
    </div>
  );
}

function Inspector({pg, service, dispatch, viewLogs, blocked}) {
  const {go, state} = useDemo();
  const atLimit = !pg.pending && rolloutLimitReached(state, pg.host);
  const building = pg.pending?.name === service.name;
  const [branch, setBranch] = useState(building ? pg.pending.branch : service.branch);
  const deployed = !pg.pending && pg.lastRollout === service.name && branch === service.branch;
  return (
    <div className={styles.inspector}>
      <div className={styles.heading}>
        <h3>{service.name}</h3>
        <button className={styles.link} onClick={viewLogs}><FibeIcon name="terminal" /> View logs</button>
      </div>
      <dl>
        <dt>{service.repo ? 'Repository' : 'Image'}</dt><dd>{service.repo
          ? <button className={styles.inline} onClick={() => go('Repositories', {repo: service.repo})}>{service.repo}</button>
          : service.image}</dd>
        {service.branch && <><dt>Current branch</dt><dd>{service.branch}</dd></>}
        {service.needs && <><dt>Depends on</dt><dd>{service.needs.join(', ')}</dd></>}
        {service.name === 'web' && <><dt>Internal URL</dt><dd>{pg.name === 'checkout-qa' ? 'qa' : pg.name}.preview.example.com</dd></>}
      </dl>
      {service.repo && (
        <label>Git branch
          <select value={branch} disabled={blocked || !!pg.pending || pg.stopped} onChange={e => setBranch(e.target.value)}>
            {service.branches.map(b => <option key={b}>{b}</option>)}
          </select>
        </label>
      )}
      <p role="status" className={deployed ? styles.confirmed : undefined}>
        {blocked ? 'Enable this Host to make changes.' : pg.stopped ? 'Start this Playground to run its services.'
          : building ? 'Building ' + pg.pending.branch + '…'
          : !service.repo ? 'This service runs from a container image.'
          : atLimit ? 'All rollout slots on this Host are in use. Try again when a rollout finishes.'
          : branch !== service.branch ? 'Only ' + service.name + ' in ' + pg.name + ' will change.'
          : deployed ? 'Rollout complete. ' + service.name + ' is running ' + service.branch + '.'
          : 'Choose a different branch to try a rollout.'}
      </p>
      {service.repo && (
        <button className={styles.primary} disabled={blocked || atLimit || pg.stopped || !!pg.pending || branch === service.branch}
          onClick={() => dispatch({type: 'rollout', name: service.name, branch})}>
          {building ? 'Rolling out…' : 'Roll out branch'}
        </button>
      )}
    </div>
  );
}

function Logs({pg, initialService}) {
  const [filter, setFilter] = useState(initialService);
  const [search, setSearch] = useState('');
  const output = useRef(null);
  const lines = pg.logs.filter(line =>
    (!filter || filter === line.service) && line.message.toLowerCase().includes(search.trim().toLowerCase()));
  useEffect(() => {
    output.current.scrollTop = output.current.scrollHeight;
  }, [pg.logs, filter, search]);
  return (
    <>
      <div className={styles.filters}>
        <select autoFocus value={filter} onChange={e => setFilter(e.target.value)} aria-label="Log service">
          <option value="">All services</option>
          {pg.services.map(s => <option key={s.name}>{s.name}</option>)}
        </select>
        <input type="search" aria-label="Search logs" placeholder="Search logs" value={search} onChange={e => setSearch(e.target.value)} />
      </div>
      <div ref={output} role="log" tabIndex={0} aria-label="Service logs" className={styles.logs}>
        {lines.map(({service, time, message}, i) => (
          <div key={i}><time>{new Date(time).toTimeString().slice(0, 8)}</time> <b>{service}</b> <span>{message}</span></div>
        ))}
        {!lines.length && 'No matching log lines.'}
      </div>
    </>
  );
}

function deadlineLabel({deadline, days}) {
  if (!days) return 'Never';
  return (deadline === 'Stop' ? 'Stop in ' : '') + days + (days === 1 ? ' day' : ' days');
}

function Deadline({pg, dispatch, disabled}) {
  const [editing, edit] = useState(false);
  const [mode, choose] = useState(pg.deadline);
  const [days, duration] = useState(pg.days || 2);
  if (!editing) return (
    <div className={styles.deadline}>
      <button className={styles.link} disabled={disabled} onClick={() => {
        choose(pg.deadline);
        duration(pg.days || 2);
        edit(true);
      }}>Expiration · {pg.deadline === 'Destroy' ? 'Destroy in ' : ''}{deadlineLabel(pg)}</button>
      {pg.deadline === 'Stop' &&
        <button className={styles.secondary} disabled={disabled} onClick={() => dispatch({type: 'due'})}>Simulate scheduled Stop</button>}
    </div>
  );
  return (
    <form className={styles.deadline} onSubmit={e => {
      e.preventDefault();
      dispatch({type: 'deadline', deadline: mode, days});
      edit(false);
    }}>
      <label>Expiration
        <select value={mode} onChange={e => choose(e.target.value)}>
          {['Never', 'Destroy', 'Stop'].map(action => <option key={action}>{action}</option>)}
        </select>
      </label>
      {mode !== 'Never' && <label>Days
        <input type="number" min="1" required value={days} onChange={e => duration(e.target.value === '' ? '' : Number(e.target.value))} />
      </label>}
      <button type="submit" className={styles.primary} disabled={disabled}>Save expiration</button>
      <button type="button" className={styles.secondary} onClick={() => edit(false)}>Cancel</button>
      {mode !== 'Never' && <small>{mode === 'Stop' ? 'Stops once and keeps your data volumes.' : 'Removes the Playground when it expires.'}</small>}
    </form>
  );
}

export function Console() {
  const {state, route, send, go} = useDemo();
  const pg = state.items[route.row ?? 0];
  const initialService = route.service;
  const blocked = state.disabled.includes(pg.host);
  const dispatch = operation => send({type: 'playground', name: pg.name, operation});
  const [serviceName, select] = useState(initialService || pg.services[0].name);
  const [logFilter, logs] = useState(null);
  const service = pg.services.find(s => s.name === serviceName);
  return (
    <>
      <button className={styles.link} onClick={() => go('Playgrounds')}>‹ All Playgrounds</button>
      <div className={styles.heading}>
        <h2 tabIndex={-1}>{pg.name}</h2>
        <span role="status"><Status pg={pg} /></span>
        <button className={styles.secondary} disabled={blocked || !!pg.pending} onClick={() => dispatch({type: 'toggle'})}>
          {pg.stopped ? 'Start' : 'Stop'}
        </button>
      </div>
      <p className={styles.byline}>
        <button className={styles.inline} onClick={() => go('Specs', {spec: pg.spec})}>{pg.spec}</button>
        {pg.version && ' v' + pg.version} on{' '}
        <button className={styles.inline} onClick={() => go('Hosts', {host: pg.host})}>{pg.host}</button>
        {blocked && ' (disabled)'} · {pg.services.length} services
      </p>
      <Deadline key={pg.name} pg={pg} dispatch={dispatch} disabled={blocked || !!pg.pending} />
      <div className={styles.views}>
        <button aria-pressed={logFilter === null} onClick={() => logs(null)}>Configuration</button>
        <button aria-pressed={logFilter !== null} onClick={() => logs('')}>Logs</button>
        <button onClick={() => go('Audit Logs', {query: pg.name})}>Audit Logs</button>
      </div>
      {logFilter === null ? (
        <div className={styles.configuration}>
          <Services pg={pg} selected={serviceName} select={select} />
          <Inspector key={serviceName} pg={pg} service={service} blocked={blocked} dispatch={dispatch} viewLogs={() => logs(serviceName)} />
        </div>
      ) : <Logs pg={pg} initialService={logFilter} />}
    </>
  );
}

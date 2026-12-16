import React, {useEffect, useRef, useState} from 'react';
import FibeIcon from '../FibeIcons';
import {createPlaygrounds, specs, updatePlayground} from './model.mjs';
import styles from './Explorer.module.css';

function status(pg) {
  return pg.pending ? 'In progress' : pg.stopped ? 'Stopped' : 'Running';
}

function Status({pg}) {
  const state = status(pg);
  return <span className={styles.status} data-state={state}>{state}</span>;
}

function PlaygroundList({items, open}) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('');
  const matches = items.filter(pg =>
    pg.name.includes(query.trim().toLowerCase()) &&
    (!filter || status(pg) === filter));
  return (
    <>
      <h2 tabIndex={-1}>Playgrounds <small>{matches.length} total</small></h2>
      <p>Open a Playground to switch branches, check its services or read the logs.</p>
      <div className={styles.filters}>
        <input type="search" aria-label="Search Playgrounds" placeholder="Search Playgrounds" value={query} onChange={e => setQuery(e.target.value)} />
        <select aria-label="Filter by status" value={filter} onChange={e => setFilter(e.target.value)}>
          <option value="">All statuses</option>
          <option>Running</option>
          <option>Stopped</option>
          <option>In progress</option>
        </select>
      </div>
      <div className={styles.list}>
        <div className={styles.columns} aria-hidden="true">
          <span>Playground</span><span>Status</span><span>Host</span><span>Spec</span><span>Expires</span>
        </div>
        {matches.map(pg => (
          <button key={pg.name} className={styles.columns} onClick={() => open(pg)} aria-label={'Open ' + pg.name}>
            <strong><FibeIcon name="playgrounds" />{pg.name}</strong>
            <Status pg={pg} />
            <span>{pg.host}</span><span>{pg.spec}</span>
            <span>{pg.days ? pg.days + (pg.days === 1 ? ' day' : ' days') : 'Never'}</span>
            <span className={styles.arrow}>›</span>
          </button>
        ))}
        {!matches.length && <p role="status">No Playgrounds match. <button className={styles.link} onClick={() => {setQuery(''); setFilter('');}}>Clear filters</button></p>}
      </div>
    </>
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

function Inspector({pg, service, dispatch, viewLogs}) {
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
        <dt>{service.repo ? 'Repository' : 'Image'}</dt><dd>{service.repo || service.image}</dd>
        {service.branch && <><dt>Current branch</dt><dd>{service.branch}</dd></>}
        {service.needs && <><dt>Depends on</dt><dd>{service.needs.join(', ')}</dd></>}
        {service.name === 'web' && <><dt>Internal URL</dt><dd>{pg.name === 'checkout-qa' ? 'qa' : pg.name}.preview.example.com</dd></>}
      </dl>
      {service.repo && (
        <label>Git branch
          <select value={branch} disabled={!!pg.pending || pg.stopped} onChange={e => setBranch(e.target.value)}>
            {service.branches.map(b => <option key={b}>{b}</option>)}
          </select>
        </label>
      )}
      <p role="status" className={deployed ? styles.confirmed : undefined}>
        {pg.stopped ? 'Start this Playground to run its services.'
          : building ? 'Building ' + pg.pending.branch + '…'
          : !service.repo ? 'This service runs from a container image.'
          : branch !== service.branch ? 'Only ' + service.name + ' in ' + pg.name + ' will change.'
          : deployed ? 'Rollout complete. ' + service.name + ' is running ' + service.branch + '.'
          : 'Choose a different branch to try a rollout.'}
      </p>
      {service.repo && (
        <button className={styles.primary} disabled={pg.stopped || !!pg.pending || branch === service.branch}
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

function Console({pg, initialService, dispatch, back}) {
  const [serviceName, select] = useState(initialService || pg.services[0].name);
  const [logFilter, logs] = useState(null);
  const service = pg.services.find(s => s.name === serviceName);
  return (
    <>
      <button className={styles.link} onClick={back}>‹ All Playgrounds</button>
      <div className={styles.heading}>
        <h2 tabIndex={-1}>{pg.name}</h2>
        <span role="status"><Status pg={pg} /></span>
        <button className={styles.secondary} disabled={!!pg.pending} onClick={() => dispatch({type: 'toggle'})}>
          {pg.stopped ? 'Start' : 'Stop'}
        </button>
      </div>
      <p>{pg.spec} on {pg.host} · {pg.services.length} services</p>
      <div className={styles.views}>
        <button aria-pressed={logFilter === null} onClick={() => logs(null)}>Configuration</button>
        <button aria-pressed={logFilter !== null} onClick={() => logs('')}>Logs</button>
      </div>
      {logFilter === null ? (
        <div className={styles.configuration}>
          <Services pg={pg} selected={serviceName} select={select} />
          <Inspector key={serviceName} pg={pg} service={service} dispatch={dispatch} viewLogs={() => logs(serviceName)} />
        </div>
      ) : <Logs pg={pg} initialService={logFilter} />}
    </>
  );
}

function Specs({items, open}) {
  const [spec, setSpec] = useState('Checkout');
  return (
    <>
      <h2 tabIndex={-1}>Specs</h2>
      <p>A Spec describes the services you launch together. Open a Playground to try a different branch.</p>
      <div className={styles.views}>
        {Object.keys(specs).map(name => <button key={name} aria-pressed={spec === name} onClick={() => setSpec(name)}>{name}</button>)}
      </div>
      <div className={styles.configuration}>
        <div className={styles.inspector}>
          <h3>{spec} services</h3>
          <dl>
            {specs[spec].map(s => (
              <React.Fragment key={s.name}>
                <dt>{s.name}</dt><dd>{s.repo ? s.repo + ' @ ' + s.branches[0] : s.image}</dd>
              </React.Fragment>
            ))}
          </dl>
        </div>
        <div className={styles.inspector}>
          <h3>Playgrounds</h3>
          <Previews items={items.filter(pg => pg.spec === spec)} open={open} />
        </div>
      </div>
    </>
  );
}

function Previews({items, open}) {
  return items.map(pg => (
    <button className={styles.preview} key={pg.name} onClick={() => open(pg)}>
      {pg.name}<Status pg={pg} />›
    </button>
  ));
}

function AgentReport({items, open}) {
  const [question, setQuestion] = useState('Check status');
  const [qa, main, cart] = items;
  const previews = [main, cart, qa];
  return (
    <>
      <h2 tabIndex={-1}>checkout-agent</h2>
      <p>Try a sample question about the Checkout Playgrounds on dev-host.</p>
      <div className={styles.views}>
        {['Check status', 'Compare branches', 'Check QA logs'].map(label => (
          <button key={label} aria-pressed={question === label} onClick={() => setQuestion(label)}>{label}</button>
        ))}
      </div>
      <div className={styles.report}>
        {question === 'Check status' && (
          <>
            <h3>Checkout status</h3>
            <p>{previews.filter(pg => !pg.stopped && !pg.pending).length} of 3 Playgrounds running. Open one to inspect its services.</p>
            <Previews items={previews} open={open} />
          </>
        )}
        {question === 'Compare branches' && (
          <>
            <h3>checkout-qa vs. checkout-main</h3>
            <dl>{qa.services.filter(s => s.repo).map(s => {
              const other = main.services.find(m => m.name === s.name);
              return <React.Fragment key={s.name}><dt>{s.name}</dt><dd>{s.branch === other.branch ? 'Both on ' + s.branch : s.branch + ' vs. ' + other.branch}</dd></React.Fragment>;
            })}</dl>
          </>
        )}
        {question === 'Check QA logs' && (
          <>
            <h3>Latest messages from checkout-qa</h3>
            <dl>{qa.services.map(s => (
              <React.Fragment key={s.name}><dt>{s.name}</dt><dd>{qa.logs.findLast(line => line.service === s.name)?.message || 'No recent output'}</dd></React.Fragment>
            ))}</dl>
          </>
        )}
        {question !== 'Check status' && <button className={styles.primary} onClick={() => open(qa)}>Open checkout-qa</button>}
      </div>
    </>
  );
}

// Keep the clock with the rollout, even when the visitor navigates away from the service.
function Rollout({name, dispatch}) {
  useEffect(() => {
    const timer = setTimeout(() => dispatch(name, {type: 'finish'}), 1400);
    return () => clearTimeout(timer);
  }, [name, dispatch]);
  return null;
}

function Session({entry, reset}) {
  const [items, setItems] = useState(() => createPlaygrounds(entry.preview));
  const [section, navigate] = useState(entry.section);
  const [initialService, setInitialService] = useState(entry.service);
  const [row, setRow] = useState(entry.row || 0);
  const panel = useRef(null);
  const pg = items[row];
  const dispatch = React.useCallback((name, action) => {
    const now = Date.now();
    setItems(list => list.map(item => item.name === name ? updatePlayground(item, action, now) : item));
  }, []);
  const open = item => {
    setInitialService(null);
    setRow(items.indexOf(item));
    navigate('Configuration');
  };
  useEffect(() => {
    panel.current.scrollTop = 0;
    panel.current.querySelector('h2').focus({preventScroll: true});
  }, [section]);
  return (
    <div className={styles.shell}>
      <div className={styles.nav}>
        <strong><img src="/img/fibe-community.svg" alt="" width="30" height="30" />fibe.</strong>
        {['Playgrounds', 'Specs', 'Agents'].map(label => (
          <button key={label} aria-current={(section === 'Configuration' ? 'Playgrounds' : section) === label ? 'page' : undefined}
            onClick={() => navigate(label)}>
            <FibeIcon name={label.toLowerCase()} />{label}
          </button>
        ))}
        <button onClick={reset} aria-label="Reset demo">↺ Reset</button>
      </div>
      <div ref={panel} className={styles.panel}>
        {section === 'Playgrounds' && <PlaygroundList items={items} open={open} />}
        {section === 'Configuration' && <Console pg={pg} initialService={initialService} dispatch={action => dispatch(pg.name, action)} back={() => navigate('Playgrounds')} />}
        {section === 'Specs' && <Specs items={items} open={open} />}
        {section === 'Agents' && <AgentReport items={items} open={open} />}
      </div>
      {items.filter(item => item.pending).map(item => <Rollout key={item.name} name={item.name} dispatch={dispatch} />)}
    </div>
  );
}

export default function Explorer({entry}) {
  const [session, setSession] = useState(0);
  return <Session key={session} entry={entry} reset={() => setSession(session + 1)} />;
}

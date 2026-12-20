import React, {useCallback, useEffect, useReducer, useRef, useState} from 'react';
import {Workspace, Icon, useDemo} from './UI';
import {change, createWorkspace, hosts, repositories} from './workspace.mjs';
import {sections} from './entry.mjs';
import {specs} from './model.mjs';
import {Console, PlaygroundList} from './Playgrounds';
import {Hosts, Repositories, Templates, Specs, Launch} from './Infrastructure';
import {Tasks} from './Automation';
import Bridge from './Bridge';
import AgentLauncher from './AgentLauncher';
import {AuditLogs, Teams, Admin, Settings} from './Management';
import styles from './Explorer.module.css';

const pages = {Playgrounds: PlaygroundList, Configuration: Console, Bridge, Hosts, Repositories,
  Templates, Specs, Launch, Tasks, 'Audit Logs': AuditLogs, Teams, Admin, Settings};

function Navigation({active, menu}) {
  const {state, go} = useDemo();
  const [query, search] = useState('');
  const term = query.trim().toLowerCase();
  const results = term && [
    ...sections.map(name => [name, name]),
    ...state.items.map((pg, row) => [pg.name, 'Configuration', {row}]),
    ...Object.keys(hosts).map(host => [host, 'Hosts', {host}]),
    ...Object.keys(repositories).map(repo => [repo, 'Repositories', {repo}]),
    ...Object.keys(specs).map(spec => [spec, 'Specs', {spec}]),
    ...state.agents.map((a, agent) => [a.name, 'Bridge', {agent}]), ['Checkout tests', 'Tasks'],
  ].filter(([name]) => name.toLowerCase().includes(term));
  useEffect(() => {
    if (!menu) search('');
  }, [menu]);
  const visit = (section, options) => {
    search('');
    go(section, options);
  };
  return (
    <nav className={styles.nav} aria-label="Demo workspace" data-open={menu}>
      <div className={styles.brand}>
        <img src="/img/fibe-enterprise.svg" alt="" width="34" height="34" />
        <strong>fibe.<small>Enterprise</small></strong>
      </div>
      <input type="search" aria-label="Search demo" placeholder="Search workspace" value={query} onChange={e => search(e.target.value)}
        onKeyDown={e => {
          if (e.key === 'Enter' && results.length) visit(results[0][1], results[0][2]);
        }} />
      {term ? results.map(([name, section, options]) => (
        <button key={section + name} onClick={() => visit(section, options)}>{name}</button>
      )) : sections.map(name => (
        <React.Fragment key={name}>
          {name === 'Hosts' && <span>Infrastructure</span>}
          {name === 'Audit Logs' && <span>Manage</span>}
          <button aria-current={active === name ? 'page' : undefined} onClick={() => visit(name)}>
            <Icon name={name === 'More' ? 'Menu' : name} />{name}
          </button>
        </React.Fragment>
      ))}
      {term && !results.length && <span>No results</span>}
      <button className={styles.owner} onClick={() => visit('Settings')}>
        <b>MC</b><div>Maya Chen<small>Storefront Team</small></div>
      </button>
    </nav>
  );
}

function Rollout({name, send}) {
  useEffect(() => {
    const timer = setTimeout(() => send({type: 'playground', name, operation: {type: 'finish'}}), 1400);
    return () => clearTimeout(timer);
  }, [name, send]);
  return null;
}

function Session({entry, reset, close}) {
  const [state, dispatch] = useReducer(change, entry.preview, createWorkspace);
  const send = useCallback(event => dispatch({...event, now: Date.now()}), []);
  const [route, setRoute] = useState({...entry, visit: 0});
  const [menu, setMenu] = useState(false);
  const panel = useRef(null);
  const drafts = useRef(new Map());
  const go = (section, options) => {
    setMenu(false);
    if (section === 'Bridge' && options?.agent !== undefined) send({type: 'chooseAgent', value: options.agent});
    setRoute(previous => ({section, ...options, visit: previous.visit + 1}));
  };
  const open = pg => go('Configuration', {row: state.items.indexOf(pg)});
  const Page = pages[route.section];
  const active = ['Configuration', 'Launch'].includes(route.section) ? 'Playgrounds' : route.section;
  useEffect(() => {
    panel.current.scrollTop = 0;
    panel.current.querySelector('h2').focus({preventScroll: true});
  }, [route]);
  useEffect(() => {
    if (!menu) return;
    const dialog = panel.current.closest('dialog');
    const resized = window.matchMedia('(min-width: 901px)');
    const hide = () => setMenu(false);
    resized.addEventListener('change', hide);
    const cancel = e => {e.preventDefault(); setMenu(false);};
    dialog.addEventListener('cancel', cancel);
    return () => {
      dialog.removeEventListener('cancel', cancel);
      resized.removeEventListener('change', hide);
    };
  }, [menu]);
  return (
    <Workspace.Provider value={{state, route, send, go, open, drafts}}>
      <div className={styles.shell}>
        <Navigation active={active} menu={menu} />
        <div className={styles.bar}>
          <img src="/img/fibe-enterprise.svg" alt="" width="28" height="28" />
          <strong>Enterprise demo</strong>
          <span>Sample data · Changes reset on close</span>
          <button onClick={reset} aria-label="Reset demo" title="Reset demo"><Icon name="Reset" /> Reset</button>
          <button onClick={close} aria-label="Close demo" title="Close demo"><Icon name="Close" /></button>
        </div>
        <div className={styles.frame} data-menu={menu}>
          <div ref={panel} className={styles.panel} data-page={route.section}>
            <Page key={route.visit} />
          </div>
          <AgentLauncher />
        </div>
        <nav className={styles.dock} aria-label="Demo shortcuts">
          {['Bridge', 'Hosts', 'Specs', 'Playgrounds', 'More'].map(name => (
            <button key={name} aria-current={(menu ? name === 'More' : active === name) ? 'page' : undefined}
              aria-expanded={name === 'More' ? menu : undefined}
              onClick={() => name === 'More' ? setMenu(!menu) : go(name)}>
              <Icon name={name === 'More' ? 'Menu' : name} />{name}
            </button>
          ))}
        </nav>
        {state.items.filter(pg => pg.pending).map(pg => <Rollout key={pg.name} name={pg.name} send={send} />)}
      </div>
    </Workspace.Provider>
  );
}

export default function Explorer({entry, close}) {
  const [session, setSession] = useState(0);
  return <Session key={session} entry={entry} reset={() => setSession(session + 1)} close={close} />;
}

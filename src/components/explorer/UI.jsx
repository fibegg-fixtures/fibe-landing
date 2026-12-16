import React, {createContext, useContext} from 'react';
import FibeIcon from '../FibeIcons';
import styles from './Explorer.module.css';

export const Workspace = createContext(null);
export const useDemo = () => useContext(Workspace);

const icons = {
  Bridge: 'M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20M2 12h20M12 2c-6 6-6 14 0 20 6-6 6-14 0-20ZM4 6q8 6 16 0M4 18q8-6 16 0',
  Admin: 'M12 2 4 5v6q0 7 8 11 8-4 8-11V5Z',
  Templates: 'M9 8h12v13H9zM15 5V3H3v13h3M12 12h6M12 16h4',
  'Audit Logs': 'M3 5h14v4M3 11h6M3 17h4M16 11a5 5 0 1 0 0 10 5 5 0 0 0 0-10M16 14v2l2 1',
  Menu: 'M3 6h18M3 12h18M3 18h18',
  Close: 'M5 5l14 14M19 5 5 19',
  Reset: 'M3 4v6h6M3 10a9 9 0 1 1 2 9',
  Settings: 'M3 7h3m4 0h11M3 17h11m4 0h3M6 4h4v6H6zM14 14h4v6h-4z',
};

export function Icon({name}) {
  if (!icons[name]) return <FibeIcon name={name === 'Hosts' ? 'host' : name.toLowerCase()} />;
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[name]} /></svg>;
}

// Short on-screen definition, followed by a concrete example visitors can try.
const help = {
  Playgrounds: [
    'A Playground is a running copy of an app, launched from a Spec on a Host.',
    'Open checkout-qa and select web. Roll out a different branch, then read its startup logs. The other services and checkout-main keep their branches. Stopping a Playground keeps its configuration and volumes for the next start.',
    'Specs', 'Hosts', 'Audit Logs',
  ],
  Hosts: [
    'A Host is a Docker machine you connect to Fibe over SSH.',
    'You provide the machine, storage, network and DNS. Fibe uses it to run Playgrounds, Agents and Tasks. Disable a Host before maintenance to prevent new launches and scheduled work. Its existing containers stay in place.',
    'Playgrounds', 'Tasks',
  ],
  Repositories: [
    'A Repository connects Git branches and source files to Fibe.',
    'A single Spec can build its web and API services from different Repositories. Fibe can also mount a working tree for development. On Enterprise, changes to a tracked Compose file can publish Template versions, and Git events can trigger Tasks.',
    'Templates', 'Specs', 'Tasks',
  ],
  Templates: [
    'A Template is a reusable Docker Compose recipe with immutable versions.',
    'A new version leaves existing Specs pinned to their chosen version. Compare Checkout v2 and v3, then switch the Spec and launch a copy. Only v3 includes a worker. A source-linked Template can publish versions from Git.',
    'Repositories', 'Specs',
  ],
  Specs: [
    'A Spec saves a Compose file or a Template version with the inputs for one app.',
    'You can reuse a Spec with its variables and mounted files on different Hosts. At launch, pick the machine and the branches to test. A service Spec creates a Playground. A job-mode Spec runs a Task that exits when its work is done.',
    'Templates', 'Playgrounds', 'Tasks',
  ],
  Launch: [
    'Choose a saved Spec, then pick where this copy should run.',
    'The Host provides Docker and storage. Each Repository-backed service can use its own branch. The new Playground keeps these choices even if you later change the Spec.',
    'Specs', 'Hosts',
  ],
  Tasks: [
    'A Task runs a finite job such as a test suite, migration or backup.',
    'A job-mode Spec marks which services to watch. Every watched service must exit with code 0 for success. When they finish, Fibe cleans up the containers and keeps the result and the last 5,000 lines per watched service. Try fix/retry to see a failing test.',
    'Specs', 'Bridge', 'Audit Logs',
  ],
  Bridge: [
    'Bridge is where you talk to Agents and manage their Conversations.',
    'Each Agent runs on a Host with its own provider and workspace. Its API key controls what it can do through Fibe. An Agent has full access to the Host it runs on, so use a separate machine for work you don’t trust. These sample replies use the current demo state.',
    'Hosts', 'Tasks', 'Settings',
  ],
  'Audit Logs': [
    'See who changed a resource, when it happened and which channel they used.',
    'Filter the read-only timeline by action or channel. Launch a Playground or change a quota and return here to see the event. Routine browsing and individual Agent messages stay out of this history. For application output, open the service logs in a Playground.',
    'Playgrounds', 'Admin',
  ],
  Teams: [
    'A Team owns shared resources, credentials and quotas in a separate workspace.',
    'An installation administrator creates the Team. Accepted Team admins manage members, service accounts and Git connections. Being an installation administrator alone doesn’t grant membership. Switching workspaces leaves resources with their owner.',
    'Admin', 'Settings',
  ],
  Admin: [
    'Installation administrators manage users, workspace limits and updates across Fibe.',
    'Maya is both a Team admin and an installation administrator in this example. Lower the Playground quota to the current count and try to launch another copy. Existing Playgrounds keep running. Raising the quota allows new launches again.',
    'Teams', 'Playgrounds', 'Audit Logs',
  ],
  Settings: [
    'Control how tools and integrations interact with the current workspace.',
    'Use a separate API key per integration and give it only the scopes it needs. Webhooks work in the other direction, sending signed event notifications to a destination you choose. This demo creates no credentials and sends no requests.',
    'Teams', 'Bridge', 'Audit Logs',
  ],
};

export function Head({count, children}) {
  const {route, go} = useDemo();
  const [intro, example, ...related] = help[route.section];
  return (
    <>
      <div className={styles.heading}>
        <h2 tabIndex={-1}>{route.section === 'Launch' ? 'New Playground' : route.section}
          {count !== undefined && <small> {count} total</small>}
        </h2>
        {children}
      </div>
      <details className={styles.help}>
        <summary>{intro} <span>How it works</span></summary>
        <p>{example}</p>
        <div className={styles.related}>
          {related.map(section => <button key={section} onClick={() => go(section)}>{section} ›</button>)}
        </div>
      </details>
    </>
  );
}

export function Tabs({options, current, onChange}) {
  return <div className={styles.views}>{options.map(option => (
    <button key={option} aria-pressed={option === current} onClick={() => onChange(option)}>{option}</button>
  ))}</div>;
}

export function Facts({rows}) {
  return <dl>{rows.map(([label, value]) => (
    <React.Fragment key={label}><dt>{label}</dt><dd>{value}</dd></React.Fragment>
  ))}</dl>;
}

export function Grid({children}) {
  return <div className={styles.grid}>{children}</div>;
}

export function Pane({title, children}) {
  return <div className={styles.inspector}><h3>{title}</h3>{children}</div>;
}

export function Pick({label, options, value, onChange}) {
  return <label>{label}
    <select value={value} onChange={e => onChange(e.target.value)}>
      {options.map(option => <option key={option}>{option}</option>)}
    </select>
  </label>;
}

export function Previews({items}) {
  const {open} = useDemo();
  return items.map(pg => (
    <button key={pg.name} className={styles.preview} onClick={() => open(pg)}>
      {pg.name}<Status pg={pg} />›
    </button>
  ));
}

export function status(pg) {
  return pg.pending ? 'In progress' : pg.stopped ? 'Stopped' : 'Running';
}

export function Status({pg}) {
  const state = status(pg);
  return <span className={styles.status} data-state={state}>{state}</span>;
}

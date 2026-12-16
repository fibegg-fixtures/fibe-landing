import React, {useState} from 'react';
import {Facts, Grid, Head, Pane, Pick, Tabs, useDemo} from './UI';
import styles from './Explorer.module.css';

export function AuditLogs() {
  const {state, route} = useDemo();
  const [query, search] = useState(route.query || '');
  const [channel, select] = useState('');
  const entries = state.audit.filter(item => (!channel || channel === item.channel) &&
    [item.action, item.resource, item.actor].some(field => field.toLowerCase().includes(query.trim().toLowerCase())));
  return (
    <>
      <Head count={entries.length} />
      <div className={styles.filters}>
        <input type="search" aria-label="Search audit events" placeholder="Find events" value={query} onChange={e => search(e.target.value)} />
        <select aria-label="Channel" value={channel} onChange={e => select(e.target.value)}>
          <option value="">All channels</option>
          {['UI', 'API', 'System', 'Admin'].map(c => <option key={c}>{c}</option>)}
        </select>
      </div>
      <div className={styles.audit}>
        {entries.map(item => (
          <details key={item.time + item.action}>
            <summary><time>{new Date(item.time).toLocaleTimeString()}</time><strong>{item.action}</strong>
              <span>{item.resource}</span><small>{item.actor} · {item.channel}</small>
            </summary>
            <Facts rows={[['Workspace', 'Storefront'], ['Actor', item.actor], ['Channel', item.channel], ['Recorded', new Date(item.time).toLocaleString()]]} />
          </details>
        ))}
        {!entries.length && <p>No matching events. <button className={styles.link} onClick={() => {select(''); search('');}}>Clear filters</button></p>}
      </div>
    </>
  );
}

export function Teams() {
  const {state, send, go} = useDemo();
  const [tab, select] = useState('Members');
  return (
    <>
      <Head />
      <Tabs options={['Members', 'Service accounts', 'GitHub']} current={tab} onChange={select} />
      <Grid>
        <Pane title="Storefront">
          {tab === 'Members' && (
            <>
              <Facts rows={[['Maya Chen · You', 'Team admin'], ['Alex Kim', 'Member']]} />
              <Pick label="Sam Rivera’s role" options={['Member', 'Team admin']} value={state.role} onChange={value => send({type: 'role', value})} />
              <p role="status">{state.role === 'Member' ? 'Sam can work with shared projects.' : 'Sam can now manage members and Team settings.'}</p>
            </>
          )}
          {tab === 'Service accounts' && (
            <>
              <p>checkout-ci belongs to Storefront. Its automation can keep running when an individual leaves the Team.</p>
              <Facts rows={[['Principal', 'checkout-ci'], ['Scope', 'playgrounds:read']]} />
            </>
          )}
          {tab === 'GitHub' && (
            <>
              <p>The acme GitHub App installation supplies this Team’s Repositories. Personal Git credentials stay separate.</p>
              <button className={styles.link} onClick={() => go('Repositories')}>Browse connected Repositories ›</button>
            </>
          )}
        </Pane>
        <Pane title="Team resources">
          <Facts rows={[['Playgrounds', state.items.length + ' of ' + state.limit], ['Hosts', '3'], ['Agents', state.agents.length]]} />
          <p>Everyone in this demo works in the Storefront Team. New launches count against its quota.</p>
          <button className={styles.link} onClick={() => go('Audit Logs')}>Review Team changes ›</button>
        </Pane>
      </Grid>
    </>
  );
}

export function Admin() {
  const {state, send, go} = useDemo();
  const [limit, setLimit] = useState(state.limit);
  return (
    <>
      <Head />
      <Grid>
        <Pane title="Storefront · Resource quotas">
          <p role="status">{state.items.length} of {state.limit} Playgrounds used. {state.items.length >= state.limit && 'New launches are blocked.'}</p>
          <progress aria-label="Playground usage" value={state.items.length} max={Math.max(1, state.limit)} />
          <label>Playground limit<input type="number" min="0" max="100" value={limit} onChange={e => setLimit(e.target.value)} /></label>
          <button className={styles.primary} disabled={limit === '' || !Number.isInteger(Number(limit)) || limit < 0 || limit > 100 || Number(limit) === state.limit}
            onClick={() => send({type: 'limit', value: Number(limit)})}>Save limit</button>
          <button className={styles.link} onClick={() => go('Launch')}>Try a launch ›</button>
        </Pane>
        <Pane title="Installation · Updates">
          <p>Enterprise runs the API and workers with PostgreSQL, Redis and object storage. The updater can install signed releases on this installation.</p>
          <label className={styles.check}><input type="checkbox" checked={state.autoUpdate} onChange={e => send({type: 'autoUpdate', value: e.target.checked})} />Install official releases automatically</label>
          <p role="status">{state.autoUpdate ? 'Automatic updates enabled in this example. Backups are managed separately.' : 'Automatic updates are off.'}</p>
          <button className={styles.link} onClick={() => go('Audit Logs')}>Review changes ›</button>
        </Pane>
      </Grid>
    </>
  );
}

export function Settings() {
  const {state, route, send, go} = useDemo();
  const [tab, select] = useState(route.tab || 'API Keys');
  return (
    <>
      <Head />
      <Tabs options={['API Keys', 'Webhooks', 'Inbox', 'Secret Vault', 'Limits & Quotas']} current={tab} onChange={select} />
      {tab === 'API Keys' && (
        <Pane title="checkout-reader">
          <Facts rows={[['Workspace', 'Storefront'], ['Used by', 'checkout-agent'], ['Scopes', 'playgrounds:read · specs:read']]} />
          <label className={styles.check}><input type="checkbox" checked={state.allowRollout} onChange={e => send({type: 'allowRollout', value: e.target.checked})} />Also grant playgrounds:write</label>
          <p role="status">{state.allowRollout ? 'The key can now change Playgrounds. Delete access stays off.' : 'The Agent can inspect Playgrounds and Specs with this key.'}</p>
          <button className={styles.link} onClick={() => go('Bridge', {agent: 0, tab: 'Agent settings'})}>Check Agent settings ›</button>
        </Pane>
      )}
      {tab === 'Webhooks' && (
        <Pane title="Checkout events">
          <Facts rows={[['Destination', 'https://ci.example.com/fibe'], ['Events', 'Playgrounds and Tasks']]} />
          <button className={styles.primary} onClick={() => send({type: 'delivery'})}>Simulate test delivery</button>
          {state.delivery && <p role="status">Sample response · HTTP 200. No request was sent.</p>}
        </Pane>
      )}
      {tab === 'Inbox' && (
        <Pane title="Inbox notifications">
          <label className={styles.check}><input type="checkbox" checked={state.inbox} onChange={e => send({type: 'inbox', value: e.target.checked})} />Notify me when a Playground launches</label>
          <p>Launch a copy and return here to see its notification. Audit Logs keep recording changes even when notifications are off.</p>
          <button className={styles.link} onClick={() => go('Launch')}>New Playground ›</button>
          {state.notices.map(name => <button key={name} className={styles.preview}
            onClick={() => go('Configuration', {row: state.items.findIndex(pg => pg.name === name)})}>{name} launched ›</button>)}
        </Pane>
      )}
      {tab === 'Secret Vault' && (
        <Grid>
          <Pane title="Secret Vault">
            <p>Keep long-lived credentials out of Compose files. An Agent or Job ENV entry in the same workspace can reference an encrypted value by name.</p>
            <Facts rows={[[ 'Secret', 'PAYMENTS_SANDBOX' ], ['Owner', 'Storefront'], ['Value', 'Hidden']]} />
          </Pane>
          <Pane title="Job ENV">
            <p>This sample Task receives a payment sandbox key through Job ENV. Only Tasks linked to checkout-web receive it. A regular Playground launch gets no value from this entry.</p>
            <Facts rows={[['Repository', 'checkout-web'], ['Variable', 'PAYMENTS_KEY'], ['Source', 'PAYMENTS_SANDBOX']]} />
            <button className={styles.link} onClick={() => go('Tasks')}>Open Tasks ›</button>
          </Pane>
        </Grid>
      )}
      {tab === 'Limits & Quotas' && (
        <Pane title="Storefront">
          <Facts rows={[['Playgrounds', state.items.length + ' of ' + state.limit], ['Hosts', '3 of 5'], ['Agents', state.agents.length + ' of 5']]} />
          <button className={styles.link} onClick={() => go('Admin')}>Manage quotas in Admin ›</button>
        </Pane>
      )}
    </>
  );
}

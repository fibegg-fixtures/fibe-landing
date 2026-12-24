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
      <Tabs options={['Members', 'General & Security', 'Service accounts', 'GitHub']} current={tab} onChange={select} />
      <Grid>
        <Pane title="Storefront">
          {tab === 'Members' && (
            <>
              <Facts rows={[['Maya Chen · You', 'Team admin'], ['Alex Kim', 'Member']]} />
              <Pick label="Sam Rivera’s role" options={['Member', 'Team admin']} value={state.role} onChange={value => send({type: 'role', value})} />
              <p role="status">{state.role === 'Member' ? 'Sam can work with shared projects.' : 'Sam can now manage members and Team settings.'}</p>
            </>
          )}
          {tab === 'General & Security' && (
            <>
              <p>Control workspace identity, domain invitations, and Team security settings from one tab.</p>
              <Facts rows={[['Workspace', 'Storefront'], ['Domain invites', 'acme.example (Member)'], ['OIDC mapping', 'Verified email domain @acme.example']]} />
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
              <p>The acme GitHub App installation supplies this Team’s Repositories. Dedicated Agent API keys can be scoped to selected Team repositories while personal Git credentials stay separate.</p>
              <button className={styles.link} onClick={() => go('Repositories')}>Browse connected Repositories ›</button>
            </>
          )}
        </Pane>
        <Pane title="Team resources">
          <Facts rows={[['Playgrounds', state.items.length + ' of ' + state.limit], ['Hosts', '3'], ['Agents', state.agents.length]]} />
          <p>Everyone in this demo works in the Storefront Team, so members share its Hosts, Agents and Playgrounds. New launches count against its quota.</p>
          <button className={styles.link} onClick={() => go('Audit Logs')}>Review Team changes ›</button>
        </Pane>
      </Grid>
    </>
  );
}

const areas = [
  ['Resource quotas', 'Playground limit · Storefront'],
  ['Email', 'SMTP relay URL · Sender address'],
  ['Updates', 'Automatic updates · Official releases'],
  ['Sign-in & security', 'OpenID Connect · Team mappings'],
  ['Platform services', 'Mobile & browser notifications'],
];

function MailSetup() {
  const {state: {mail}, send} = useDemo();
  const [draft, set] = useState(mail);
  const [step, move] = useState(0);
  const [saved, confirm] = useState(false);
  const [tested, test] = useState(false);
  const changed = Object.keys(mail).filter(k => draft[k] !== mail[k]);
  const valid = /^smtp\+starttls:\/\/[a-z0-9.-]+:587$/i.test(draft.relay) && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.sender);
  const field = (key, label, sample) => (
    <label>{label}
      <input placeholder={sample} value={draft[key]} onChange={e => {
        set({...draft, [key]: e.target.value});
        test(false);
        confirm(false);
      }}/>
    </label>
  );
  return (
    <Pane title="Email">
      <p>Guided setup · Step {step + 1} of 3</p>
      {step === 0 && <>
        {field('relay', 'SMTP relay URL', 'smtp+starttls://smtp.example.com:587')}
        <button className={styles.link} onClick={() => {
          set({relay: 'smtp+starttls://smtp.example.com:587', sender: 'team@example.com'});
          test(false);
          confirm(false);
        }}>Use sample values</button>
        <p>Try the sample STARTTLS relay on port 587. Use fictional details only.</p>
      </>}
      {step === 1 && field('sender', 'Sender address', 'team@example.com')}
      {step === 2 && <>
        <h3>Test & review</h3>
        <Facts rows={Object.entries(draft).map(([k, value]) => [k === 'relay' ? 'SMTP relay URL' : 'Sender address', value])}/>
        <button className={styles.secondary} onClick={() => test(true)}>Simulate connection test</button>
        {tested && <p role="status">{valid ? 'Example check passed. No mail was sent.' : 'Check the sender and use the sample relay format.'}</p>}
      </>}
      <div className={styles.strip}>
        {step > 0 && <button className={styles.secondary} onClick={() => move(step - 1)}>Back</button>}
        {step < 2 ? <button className={styles.primary} onClick={() => move(step + 1)}>Continue</button> :
          <button className={styles.primary} disabled={!valid || !tested || !changed.length} onClick={() => {
            send({type: 'mail', value: draft});
            confirm(true);
            move(0);
          }}>Save in demo</button>}
      </div>
      {changed.length > 0 && <div className={styles.strip}>{changed.length} unsaved
        <button className={styles.link} onClick={() => {set(mail); test(false); move(0);}}>Discard</button>
      </div>}
      {saved && <p role="status">Saved to this demo. You can review it in Audit Logs.</p>}
    </Pane>
  );
}

export function Admin() {
  const {state, send, go} = useDemo();
  const [limit, setLimit] = useState(state.limit);
  const [query, search] = useState('');
  const [active, select] = useState(0);
  const results = areas.filter(area => area.join(' ').toLowerCase().includes(query.trim().toLowerCase()));
  const index = results.includes(areas[active]) ? active : areas.indexOf(results[0]);
  return (
    <>
      <Head />
      <div className={styles.settings}>
        <div className={styles.sectionList}>
          <h3>Installation settings</h3>
          <input type="search" aria-label="Search settings" placeholder="Search settings" value={query} onChange={e => search(e.target.value)} />
          {results.map(area => <button key={area[0]} aria-pressed={areas[index] === area} onClick={() => select(areas.indexOf(area))}>
            <strong>{area[0]}</strong><small>{area[1]}</small>
          </button>)}
          {!results.length && <button onClick={() => search('')}>No results · Clear search</button>}
        </div>
        <div hidden={index !== 1}><MailSetup /></div>
        {index === 0 && <Pane title="Storefront · Resource quotas">
          <p role="status">{state.items.length} of {state.limit} Playgrounds used. {state.items.length >= state.limit && 'New launches are blocked.'}</p>
          <progress aria-label="Playground usage" value={state.items.length} max={Math.max(1, state.limit)} />
          <label>Playground limit<input type="number" min="0" max="100" value={limit} onChange={e => setLimit(e.target.value)} /></label>
          <button className={styles.primary} disabled={limit === '' || !Number.isInteger(Number(limit)) || limit < 0 || limit > 100 || Number(limit) === state.limit}
            onClick={() => send({type: 'limit', value: Number(limit)})}>Save limit</button>
          <button className={styles.link} onClick={() => go('Launch')}>Try a launch ›</button>
        </Pane>}
        {index === 2 && <Pane title="Installation · Updates">
          <p>Enterprise runs the API and workers with PostgreSQL, Redis and object storage. The updater can install signed releases on this installation.</p>
          <label className={styles.check}><input type="checkbox" checked={state.autoUpdate} onChange={e => send({type: 'autoUpdate', value: e.target.checked})} />Install official releases automatically</label>
          <p role="status">{state.autoUpdate ? 'Automatic updates enabled in this example. Backups are managed separately.' : 'Automatic updates are off.'}</p>
          <button className={styles.link} onClick={() => go('Audit Logs')}>Review changes ›</button>
        </Pane>}
        {index === 3 && <Pane title="Sign-in & security · OpenID Connect">
          <p>Connect an external OpenID Connect provider with a custom PNG icon on either edition. Enterprise also maps verified ID-token group claims or verified email domains (@acme.example) to Team roles on sign-in.</p>
          <Facts rows={[['Connection', 'Acme Okta · Enabled'], ['Issuer', 'https://id.acme.example.test'], ['Team mappings', 'groups:storefront · email:@acme.example → Storefront (Member)']]} />
          <button className={styles.link} onClick={() => go('Teams')}>View Storefront members ›</button>
        </Pane>}
        {index === 4 && <Pane title="Platform services · Notifications">
          <p>Mobile push notifications stay disabled by default. When enabled, push.fibe.gg forwards opaque identifiers unless a device owner explicitly opts in to short signed reply previews.</p>
          <Facts rows={[['Mobile notifications', 'Off by default · push.fibe.gg'], ['Reply previews', 'Opt-in per device · Not persisted on relay'], ['Browser push', 'Enabled · Web Push subscriptions on Profile']]} />
          <button className={styles.link} onClick={() => go('Settings', {tab: 'Inbox'})}>Open Inbox preferences ›</button>
        </Pane>}
      </div>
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
          <Facts rows={[['Workspace', 'Storefront'], ['Used by', 'checkout-agent'], ['Scopes', 'playgrounds:read · specs:read'], ['GitHub access', '1 selected repository · contents read'], ['Endpoints', 'REST API · hosted stateless /mcp']]} />
          <label className={styles.check}><input type="checkbox" checked={state.allowRollout} onChange={e => send({type: 'allowRollout', value: e.target.checked})} />Also grant playgrounds:write</label>
          <p role="status">{state.allowRollout ? 'The key can now change Playgrounds (plus any opt-in created-resource grants). Delete access stays off.' : 'The Agent can inspect Playgrounds and Specs with this key.'}</p>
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

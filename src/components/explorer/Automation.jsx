import React, {useRef, useState} from 'react';
import {hosts, repositories} from './workspace.mjs';
import {Facts, Grid, Head, Pane, Pick, Tabs, useDemo} from './UI';
import styles from './Explorer.module.css';

export function Tasks() {
  const {state, send, go, route} = useDemo();
  const [branch, setBranch] = useState('main');
  const available = Object.keys(hosts).filter(host => !state.disabled.includes(host));
  const [host, setHost] = useState(available[0] || '');
  const [tab, select] = useState(route.tab || 'Run Task');
  const result = useRef(null);
  const [id, show] = useState(state.runs[0].id);
  const run = state.runs.find(r => r.id === id);
  const runTask = source => {
    show(state.runs[0].id + 1);
    const target = {
      Manual: {branch, host},
      Schedule: {branch: 'main', host: 'build-host'},
      'Pull request': {branch: 'fix/retry', host: 'dev-host'},
    };
    send({type: 'task', source, ...target[source]});
    result.current.focus({preventScroll: true});
    result.current.scrollIntoView({block: 'nearest'});
  };
  return (
    <>
      <Head />
      <Grid>
        <Pane title="Checkout tests">
          <Tabs options={['Run Task', 'Schedule & Triggers']} current={tab} onChange={select} />
          {tab === 'Run Task' ? (
            <>
              <Pick label="checkout-web branch" options={repositories['checkout-web']} value={branch} onChange={setBranch} />
              <Pick label="Host" options={available} value={host} onChange={setHost} />
              <p>Run npm test against a fresh database. Try fix/retry to reproduce a failed checkout.</p>
              {host ? <button className={styles.primary} onClick={() => runTask('Manual')}>Run tests</button>
                : <button className={styles.link} onClick={() => go('Hosts')}>Enable a Host</button>}
            </>
          ) : (
            <>
              <p>A job-mode Spec can run on a schedule or on a Git event. This one watches the source branch of a pull request.</p>
              <label className={styles.check}><input type="checkbox" disabled={state.disabled.includes('dev-host')} checked={state.trigger} onChange={e => send({type: 'trigger', value: e.target.checked})} />Enable CI trigger</label>
              <Facts rows={[['Repository', 'checkout-web'], ['Source branch', 'fix/retry'], ['Target Host', 'dev-host'], ['Failure logs', 'checkout-agent']]} />
              {state.disabled.includes('dev-host') ? <button className={styles.link} onClick={() => go('Hosts')}>Enable dev-host first</button>
                : <button className={styles.primary} disabled={!state.trigger} onClick={() => runTask('Pull request')}>Simulate pull request</button>}
              <Pick label="Schedule on build-host" value={state.schedule}
                options={['Off', 'Every day at 9am', 'Every Monday at 8am']}
                onChange={value => send({type: 'schedule', value})} />
              {state.schedule !== 'Off' && (state.disabled.includes('build-host')
                ? <button className={styles.link} onClick={() => go('Hosts', {host: 'build-host'})}>Enable build-host first</button>
                : <button className={styles.primary} onClick={() => runTask('Schedule')}>Simulate scheduled run</button>)}
            </>
          )}
        </Pane>
        <Pane title="Run history">
          <label>Task result
            <select ref={result} value={id} onChange={e => show(Number(e.target.value))}>
              {state.runs.map(r => <option key={r.id} value={r.id}>#{r.id} · {r.branch} · {r.exit ? 'Failed' : 'Passed'}</option>)}
            </select>
          </label>
          <div role="status">
            <Facts rows={[['Run #' + id, run.source + ' on ' + run.host], ['Watched service', 'test · exit ' + run.exit]]} />
            <pre className={styles.yaml}>{'$ npm test\n' + (run.exit
              ? 'FAIL cart.test.js\nRetry created two orders.\nExpected 1, received 2.'
              : 'PASS cart.test.js\n12 tests passed. No duplicate orders.')}</pre>
          </div>
          <p>Containers removed. The watched service’s logs stay with this result.</p>
          {run.exit ? <button className={styles.primary} onClick={() => {send({type: 'review', run}); go('Bridge');}}>Review failure in Bridge</button>
            : <button className={styles.link} onClick={() => go('Audit Logs', {query: '#' + run.id})}>View audit event ›</button>}
        </Pane>
      </Grid>
    </>
  );
}

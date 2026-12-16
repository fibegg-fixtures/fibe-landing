import React, {useState} from 'react';
import {MODES} from '../data/security';
import WorkflowDemo, {Facts, Flow, Heading} from './WorkflowDemo';
import styles from './WorkflowDemo.module.css';

const checks = [
  ['playgrounds:read', 'List Playgrounds'],
  ['specs:read', 'List Specs'],
  ['playgrounds:delete', 'Delete a Playground'],
];

export default function IsolationDemo() {
  const [scopes, setScopes] = useState(['playgrounds:read', 'specs:read']);
  return (
    <WorkflowDemo
      title="What can this Agent do?"
      hint="Choose a network, then try changing the scopes on a sample API key."
      tabs={MODES}
    >
      {(mode) => (
        <Flow
          setup={
            <>
              <Heading icon="host">{mode.host}</Heading>
              <Facts rows={[['Network', mode.network], ['Sources', mode.sources], ['Model', mode.model]]} />
              <p><strong>API key scopes</strong></p>
              {checks.map(([scope]) => (
                <label key={scope} className={styles.scope}>
                  <input
                    type="checkbox"
                    checked={scopes.includes(scope)}
                    onChange={(event) => setScopes(event.target.checked
                      ? [...scopes, scope]
                      : scopes.filter((item) => item !== scope))}
                  />
                  <code>{scope}</code>
                </label>
              ))}
            </>
          }
          note="Scopes apply to the Fibe API in one workspace. Owner checks still apply. Your firewall controls network access."
          to="/advanced/api-keys/"
          guide="See all API key scopes"
        >
          <Heading icon="agents">Agent access</Heading>
          {checks.map(([scope, action]) => (
            <div className={styles.check} key={scope}>
              <span>{action}<code>{scope}</code></span>
              <span className={styles.state} data-tone={scopes.includes(scope) ? 'live' : 'idle'}>
                {scopes.includes(scope) ? 'Allowed' : 'Blocked'}
              </span>
            </div>
          ))}
          <Facts rows={[['Inference', mode.provider]]} />
          <p>Agents have full access to their Host. Use a dedicated Host for work that needs its own security boundary.</p>
        </Flow>
      )}
    </WorkflowDemo>
  );
}

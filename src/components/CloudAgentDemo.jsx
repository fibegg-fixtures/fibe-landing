import React, {useState} from 'react';
import WorkflowDemo, {Choices, Facts, Flow, Heading} from './WorkflowDemo';
import styles from './WorkflowDemo.module.css';

function MobileControl() {
  const [running, setRunning] = useState(true);
  return (
    <Flow
      setup={
        <>
          <Heading icon="agents" status={running ? 'Running' : 'Stopped'} tone={running ? 'live' : 'idle'}>
            checkout-agent
          </Heading>
          <Facts rows={[['Provider', 'Codex'], ['Host', 'dev-host'], ['Conversation', 'Fix checkout retries']]} />
          <button type="button" className={styles.action} onClick={() => setRunning(!running)}>
            {running ? 'Stop Agent' : 'Restart Agent'}
          </button>
        </>
      }
      note="Stopping keeps the workspace. Cleaning up volumes permanently removes the workspace and local chat history."
      to="/concepts/agents/"
      guide="Manage an Agent"
    >
      <Heading icon="playgrounds" status="Running">checkout-qa</Heading>
      <Facts rows={[
        ['App', 'https://qa.preview.example.com'],
        ['Agent', running ? 'Ready for messages' : 'Stopped. Restart to continue the chat.'],
        ['Workspace', running ? 'Available on dev-host' : 'Saved on dev-host'],
      ]} />
      <p>The Playground runs independently. QA can keep testing even when the Agent is stopped.</p>
    </Flow>
  );
}

function GitTrigger() {
  const [event, setEvent] = useState('Pull request');
  const [branch, setBranch] = useState('fix/retry');
  const pr = event === 'Pull request';
  const matches = branch === (pr ? 'fix/retry' : 'main');
  return (
    <Flow
      setup={
        <>
          <Heading icon="repositories">checkout-web</Heading>
          <p>Trigger event</p>
          <Choices label="Trigger event" options={['Pull request', 'Push']} value={event} onChange={setEvent} />
          <p>Branch to watch</p>
          <Choices label="Branch to watch" options={['main', 'fix/retry']} value={branch} onChange={setBranch} />
        </>
      }
      note="Enterprise runs a Task from a job-mode Spec. If the Task fails, an optional Agent can use the logs to attempt a fix."
      to="/reference/mode-trigger-vcs/"
      guide="Configure Git triggers"
    >
      <Heading icon="tasks" status={matches ? 'Triggered' : 'Skipped'} tone={matches ? 'live' : 'idle'}>Test checkout</Heading>
      <Facts rows={[
        ['Event', pr ? 'PR opened from fix/retry into main' : 'Push to main'],
        ['Branch', <code>{branch}</code>],
        ['Task', matches ? 'Run the test suite' : 'No branch match'],
        ['Job ENV', !matches ? 'No Task started' : pr ? 'Secret entries withheld' : 'Includes configured secrets'],
      ]} />
      <p>{pr ? 'Fibe checks the source branch of a pull request, even when it targets main.' : 'For a push, the updated branch must match the watched branch exactly.'}</p>
    </Flow>
  );
}

function Schedule() {
  const [paused, setPaused] = useState(false);
  const [time, setTime] = useState('Weekdays at 9am');
  const [target, setTarget] = useState('Inbox');
  return (
    <Flow
      setup={
        <>
          <Heading icon="agents">Release assistant</Heading>
          <p>Send a prompt</p>
          <Choices label="Frequency" options={['Weekdays at 9am', 'Every 5 minutes']} value={time} onChange={setTime} />
          <p>Deliver to</p>
          <Choices label="Destination" options={['Inbox', 'Release checks']} value={target} onChange={setTarget} />
          <button type="button" className={styles.action} onClick={() => setPaused(!paused)}>
            {paused ? 'Resume schedule' : 'Pause schedule'}
          </button>
        </>
      }
      note="On Enterprise, leave at least five minutes between scheduled prompts. The Agent must be reachable on its Host for delivery."
      to="/concepts/agents/#schedules"
      guide="Schedule a prompt"
    >
      <Heading icon="tasks" status={paused ? 'Paused' : 'Scheduled'} tone={paused ? 'idle' : 'live'}>Release checks</Heading>
      <div className={styles.prompt}>Check for failing builds and list the pull requests they block.</div>
      <Facts rows={[
        ['Cron', <code>{time === 'Every 5 minutes' ? '*/5 * * * *' : '0 9 * * 1-5'}</code>],
        ['Destination', target === 'Inbox' ? 'Inbox (default)' : 'Release checks conversation'],
        ['Delivery', paused ? 'On hold until you resume' : time],
      ]} />
    </Flow>
  );
}

const workflows = [
  {id: 'mobile', label: 'Mobile', Example: MobileControl},
  {id: 'git', label: 'Git triggers', Example: GitTrigger},
  {id: 'schedules', label: 'Schedules', Example: Schedule},
];

export default function CloudAgentDemo() {
  return (
    <WorkflowDemo
      title="What keeps running when you step away?"
      hint="Stop a sample Agent, test a Git trigger or schedule a check. Nothing changes on your Host."
      tabs={workflows}
    >
      {({Example}) => <Example />}
    </WorkflowDemo>
  );
}

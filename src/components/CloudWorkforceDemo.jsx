import React, {useState} from 'react';
import {ROLES} from '../data/cloudAgents';
import WorkflowDemo, {Choices, Facts, Flow, Heading} from './WorkflowDemo';
import styles from './WorkflowDemo.module.css';

function Conversation({role}) {
  const [selected, setSelected] = useState(role.prompts[0][0]);
  const [, prompt, reply] = role.prompts.find(([label]) => label === selected);
  return (
    <Flow
      setup={
        <>
          <Heading icon="agents">{role.name}</Heading>
          <Facts rows={[['MCP tools', role.tools], ['Instructions', role.rule]]} />
          <p><strong>Choose a message</strong></p>
          <Choices label="Example message" options={role.prompts.map(([label]) => label)} value={selected} onChange={setSelected} />
        </>
      }
      note={role.id === 'team'
        ? 'Share an Agent with your Team on Enterprise. Use a scoped key to limit its Fibe API access.'
        : 'Connect your own tools through MCP and give the Agent instructions it can reuse across conversations.'}
      to="/getting-started/cloud-agents/"
      guide="Set up a cloud Agent"
    >
      <Heading icon="terminal">Sample conversation</Heading>
      <div key={selected} className={styles.reply}>
        <div className={styles.prompt}>{prompt}</div>
        <p><strong>{role.name}</strong></p>
        <p>{reply}</p>
      </div>
    </Flow>
  );
}

export default function CloudWorkforceDemo() {
  return (
    <WorkflowDemo
      title="What would you ask your Agent?"
      hint="Pick a role and try a message. Replies are examples. No accounts are connected."
      tabs={ROLES}
    >
      {(role) => <Conversation role={role} />}
    </WorkflowDemo>
  );
}

import React, {useEffect, useRef, useState} from 'react';
import {networks, providers, samplePrompts} from './conversations.mjs';
import {hosts} from './workspace.mjs';
import {Facts, Head, Icon, Pick, Tabs, useDemo} from './UI';
import ui from './Explorer.module.css';
import styles from './Bridge.module.css';

const paths = {
  conversation: 'M4 4h16v13H9l-5 4z',
  more: 'M5 11a1 1 0 1 0 0 2 1 1 0 1 0 0-2m7 0a1 1 0 1 0 0 2 1 1 0 1 0 0-2m7 0a1 1 0 1 0 0 2 1 1 0 1 0 0-2',
  user: 'M7 8a5 5 0 1 0 10 0A5 5 0 1 0 7 8M4 21q0-6 8-6t8 6',
  copy: 'M9 9h12v12H9zM15 6V3H3v12h3',
  send: 'M21 3 3 10l8 3 3 8zM11 13 21 3',
  add: 'M4 12h16M12 4v16',
};

function Glyph({name}) {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;
}

function Avatar({index}) {
  return <span className={styles.avatar} data-tone={index}><Icon name="agents" /></span>;
}

export function Agents({show}) {
  const {state, send} = useDemo();
  return (
    <div className={styles.agents} role="group" aria-label="Agents">
      {state.agents.map((agent, index) => (
        <button key={agent.name} aria-pressed={index === state.activeAgent} data-running={agent.running}
          title={agent.running ? 'Chat running' : 'Chat stopped'}
          onClick={() => {send({type: 'chooseAgent', value: index}); show('chat');}}>
          <Avatar index={index} />{agent.name}
        </button>
      ))}
      <button className={styles.create} onClick={() => show('create')} disabled={state.agents.length >= 5}>
        {state.agents.length >= 5 ? 'Agent limit reached' : <><Glyph name="add" />Create Agent</>}
      </button>
    </div>
  );
}

function AgentForm({show}) {
  const {state, send} = useDemo();
  const available = Object.keys(hosts).filter(host => !state.disabled.includes(host));
  const [host, setHost] = useState(available[0]);
  const [provider, setProvider] = useState(providers[0]);
  const [network, setNetwork] = useState(networks[0]);
  const [name, setName] = useState('qa-agent-' + (state.agents.length + 1));
  const valid = /^[a-z][a-z0-9-]{0,29}$/.test(name) && !state.agents.some(agent => agent.name === name);
  return (
    <form className={ui.inspector} onSubmit={e => {
      e.preventDefault();
      if (!valid || !host) return;
      send({type: 'createAgent', name, host, provider, network});
      show('chat');
    }}>
      <h3>Create Agent</h3>
      <label>Agent name<input value={name} onChange={e => setName(e.target.value)} maxLength={30} /></label>
      {!valid && <p role="alert">Choose a unique name starting with a lowercase letter. Use letters, numbers and hyphens.</p>}
      <Pick label="Provider" options={providers} value={provider} onChange={setProvider} />
      <Pick label="Host" options={available} value={host} onChange={setHost} />
      <Pick label="Private network" options={networks} value={network} onChange={setNetwork} />
      {network !== 'Off' && <p>The demo saves your selection locally. It won’t connect to {network} or ask for credentials.</p>}
      <p>{host ? 'This sample Agent uses local replies. No provider account is needed.' : 'Enable a Host to create an Agent.'}</p>
      <button disabled={!valid || !host} className={ui.primary}>Create sample Agent</button>
    </form>
  );
}

function AgentDetails({agent, show}) {
  const {state, go} = useDemo();
  const access = state.allowRollout ? 'Read and write Playgrounds' : 'Read Playgrounds and Specs';
  return (
    <div className={ui.inspector}>
      <h3>{agent.name}</h3>
      <Facts rows={[['Status', agent.running ? 'Running' : 'Stopped'], ['Provider', agent.provider],
        ['Private network', agent.network],
        ['Host', agent.host], ['API key', state.activeAgent === 0 ? access : 'Demo data only'],
        ...(state.activeAgent === 0 ? [['GitHub access', '1 selected repository · contents read']] : [])]} />
      {state.activeAgent === 0 && (
        <>
          <h3>System prompt</h3>
          <p>Check checkout-qa for the empty cart issue. Run the checkout tests and report any failure before recommending a merge.</p>
          <button className={ui.link} onClick={() => go('Settings')}>Inspect API key permissions ›</button>
        </>
      )}
      <button className={ui.primary} onClick={() => show('chat')}>Back to chat</button>
    </div>
  );
}

function History({agent, show}) {
  const {send} = useDemo();
  return (
    <div className={styles.history}>
      <button className={ui.primary} onClick={() => {send({type: 'newThread'}); show('chat');}}>
        <Glyph name="add" />New conversation
      </button>
      {agent.threads.map((thread, index) => (
        <button key={index} aria-pressed={index === agent.current}
          onClick={() => {send({type: 'openThread', value: index}); show('chat');}}>
          <Glyph name="conversation" />{thread[0]?.message || 'New conversation'}
        </button>
      ))}
    </div>
  );
}

function Timestamp({time, text}) {
  const [result, setResult] = useState('');
  useEffect(() => {
    if (!result) return;
    const timeout = setTimeout(() => setResult(''), 1800);
    return () => clearTimeout(timeout);
  }, [result]);
  return (
    <div className={styles.meta}>
      <time>{new Date(time).toLocaleTimeString([], {hour: 'numeric', minute: '2-digit'})}</time>
      <button aria-label="Copy message" onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setResult('Copied');
        } catch {
          setResult('Copy unavailable');
        }
      }}><Glyph name="copy" /></button>
      <span role="status">{result}</span>
    </div>
  );
}

const destinations = {Configuration: 'Open checkout-qa', Tasks: 'Open Tasks', Playgrounds: 'Open Playgrounds'};

function Turn({turn}) {
  const {go, state, open} = useDemo();
  const {message, time, reply} = turn;
  const copy = [reply.text, ...(reply.rows || []).map(row => row.join(' · '))].join('\n');
  return (
    <>
      <div className={styles.question}>
        <div>{message}<Timestamp time={time} text={message} /></div>
        <span><Glyph name="user" /></span>
      </div>
      <div className={styles.answer}>
        {reply.text}
        {reply.rows && (
          <dl>{reply.rows.map(([key, value]) => (
            <React.Fragment key={key}>
              <dt>{reply.section === 'Playgrounds'
                ? <button className={ui.inline} onClick={() => open(state.items.find(pg => pg.name === key))}>{key}</button>
                : key}</dt>
              <dd>{value}</dd>
            </React.Fragment>
          ))}</dl>
        )}
        {reply.section && reply.section !== 'Playgrounds' && (
          <button className={ui.link} onClick={() => go(reply.section)}>{destinations[reply.section]} ›</button>
        )}
        <Timestamp time={time} text={copy} />
      </div>
    </>
  );
}

function Chat({agent, drafts}) {
  const {send, state} = useDemo();
  const draftKey = [state.activeAgent, agent.threads.length - agent.current].join('-');
  const [draft, setDraft] = useState(drafts.current.get(draftKey) || '');
  const edit = text => {
    drafts.current.set(draftKey, text);
    setDraft(text);
  };
  const [expanded, setExpanded] = useState(false);
  const messages = useRef(null);
  const thread = agent.threads[agent.current];
  useEffect(() => {
    messages.current.scrollTop = messages.current.scrollHeight;
  }, [thread]);
  const ask = message => {
    send({type: 'message', value: message});
    setExpanded(false);
  };
  return (
    <>
      <div ref={messages} className={styles.messages} role="log" tabIndex={0} aria-label="Conversation">
        {thread.map((turn, i) => <Turn key={i} turn={turn} />)}
        {!thread.length && <div className={styles.empty}>
          <Avatar index={state.activeAgent} /><h3>{agent.name}</h3>
          <p>Ask about a Playground, a branch or the latest checkout tests.</p>
        </div>}
      </div>
      <div className={styles.composer}>
        <div className={styles.suggestions}>
          <button onClick={() => ask(samplePrompts.compare)}>Compare branches</button>
          <button onClick={() => ask(samplePrompts.logs)}>Check QA logs</button>
          {expanded && <>
            <button onClick={() => ask(samplePrompts.status)}>Check status</button>
            <button onClick={() => ask(samplePrompts.failure)}>Review failure</button>
            <button onClick={() => ask(samplePrompts.preview)}>Check preview-host</button>
          </>}
        </div>
        <form onSubmit={e => {
          e.preventDefault();
          if (!draft.trim()) return;
          ask(draft);
          edit('');
        }}>
          <button type="button" aria-label="More sample questions" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
            <Glyph name="add" />
          </button>
          <input value={draft} aria-description="Local demo replies about Playgrounds, branches, logs and tests." aria-label="Talk to Fibe" maxLength={500} autoComplete="off" onChange={e => edit(e.target.value)} placeholder="Talk to Fibe…" />
          <button type="submit" className={styles.send} disabled={!draft.trim()} aria-label="Send message"><Glyph name="send" /></button>
        </form>
      </div>
    </>
  );
}

export default function Bridge() {
  const {state, send, route, go, drafts} = useDemo();
  const agent = state.agents[state.activeAgent];
  const [view, show] = useState(route.tab === 'Agent settings' ? 'settings' : ['create', 'inbox'].includes(route.tab) ? route.tab : 'chat');
  const root = useRef(null);
  useEffect(() => {
    root.current.querySelector('h2').focus({preventScroll: true});
  }, [view, state.activeAgent]);
  const chatting = view === 'chat';
  useEffect(() => {
    if (chatting) return;
    const dialog = root.current.closest('dialog');
    const cancel = e => {e.preventDefault(); show('chat');};
    dialog.addEventListener('cancel', cancel);
    return () => dialog.removeEventListener('cancel', cancel);
  }, [chatting]);

  const titles = {history: 'Conversations', settings: 'Agent settings', agents: 'Agents', create: 'Create Agent',
    actions: 'Agent actions', help: 'How Bridge works', stop: 'Stop chat', inbox: 'Inbox'};
  return (
    <div className={styles.bridge} ref={root}>
      <aside className={styles.rail}>
        {view === 'agents' ? <div className={styles.history}>
          <button onClick={() => show('chat')}>‹ Back to {agent.name}</button>
          <button onClick={() => show('help')}>How Bridge works</button>
        </div> : <Agents show={show} />}
      </aside>
      <div className={styles.workspace}>
        <div className={styles.header}>
          {chatting && <button aria-label="Conversations" onClick={() => show('history')}><Icon name="Menu" /></button>}
          <h2 tabIndex={-1}>{chatting ? <><Glyph name="conversation" />{agent.provider}<small>· {agent.name}</small></> : titles[view]}</h2>
          {chatting
            ? <button aria-label="Agent actions" onClick={() => show('actions')}><Glyph name="more" /></button>
            : <button aria-label="Back to chat" onClick={() => show('chat')}><Icon name="Close" /></button>}
        </div>
        {chatting && agent.running
          ? <Chat drafts={drafts} key={state.activeAgent + '-' + agent.current} agent={agent} />
          : <div className={styles.body} key={view}>
              {chatting && <div className={styles.empty}>
                <Avatar index={state.activeAgent} /><h3>{agent.name}</h3>
                <p>No running chat. Start one to begin.</p>
                {state.disabled.includes(agent.host)
                  ? <button className={ui.primary} onClick={() => go('Hosts', {host: agent.host})}>Enable {agent.host}</button>
                  : <button className={ui.primary} onClick={() => send({type: 'agent', value: true})}>Start chat</button>}
                <button className={ui.link} onClick={() => show('agents')}>Switch Agents</button>
              </div>}
              {view === 'actions' && <div className={styles.history}>
                <button onClick={() => show('agents')}><Icon name="agents" />Switch Agents</button>
                <button onClick={() => show('settings')}><Icon name="Settings" />Agent settings</button>
                <button onClick={() => show('help')}><Icon name="Bridge" />How Bridge works</button>
                {agent.running && <button onClick={() => show('stop')}>Stop chat</button>}
              </div>}
              {view === 'stop' && <div className={ui.inspector}>
                <h3>Stop chat with {agent.name}?</h3>
                <p>Your Conversations and the Agent’s workspace will be kept.</p>
                <button className={ui.primary} onClick={() => {send({type: 'agent', value: false}); show('chat');}}>Confirm stop</button>
                <button className={ui.link} onClick={() => show('chat')}>Cancel</button>
              </div>}
              {view === 'history' && <History agent={agent} show={show} />}
              {view === 'settings' && <AgentDetails agent={agent} show={show} />}
              {view === 'create' && <AgentForm show={show} />}
              {view === 'help' && <Head />}
              {['agents', 'inbox'].includes(view) && <>
                <Tabs options={['Fibe', 'Inbox', 'Conversations']} current={view === 'agents' ? 'Fibe' : 'Inbox'}
                  onChange={tab => show({Fibe: 'agents', Inbox: 'inbox', Conversations: 'history'}[tab])} />
                {view === 'agents' ? <Agents show={show} /> : <>
                  {!state.notices.length && <p>No new notifications. Launch a Playground to see it here.</p>}
                  {state.notices.map(name => <button key={name} className={ui.link}
                    onClick={() => go('Configuration', {row: state.items.findIndex(pg => pg.name === name)})}>{name} launched ›</button>)}
                  <button className={ui.link} onClick={() => go('Settings', {tab: 'Inbox'})}>Notification settings ›</button>
                </>}
              </>}
            </div>}
      </div>
    </div>
  );
}

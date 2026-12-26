import {appendReply, initialAgents, networks, newAgent, providers, replyTo, samplePrompts, startConversation} from './conversations.mjs';
import {createPlayground, createPlaygrounds, specs, updatePlayground} from './model.mjs';

export const hosts = {
  'dev-host': ['Development', '8 cores', '32 GB', 62],
  'preview-host': ['Branch previews', '4 cores', '16 GB', 38],
  'build-host': ['Continuous integration', '16 cores', '64 GB', 47],
};

export const repositories = Object.fromEntries(Object.values(specs).flat()
  .filter(service => service.repo).map(service => [service.repo, service.branches]));

export function createWorkspace(preview, now = Date.now()) {
  const state = {
    items: createPlaygrounds(preview, now),
    concurrency: Object.fromEntries(Object.keys(hosts).map(host => [host, 2])),
    disabled: [], version: 3, limit: 15, role: 'Member', autoUpdate: false, mail: {relay: '', sender: ''},
    allowRollout: false, agents: initialAgents(), activeAgent: 0, trigger: true, schedule: 'Off', delivery: false,
    inbox: true, notices: [],
    runs: [
      {id: 42, branch: 'fix/retry', host: 'dev-host', source: 'Pull request', exit: 1},
      {id: 41, branch: 'main', host: 'build-host', source: 'Manual', exit: 0},
    ],
    audit: [
      {time: now - 120000, action: 'playground.start', resource: 'checkout-qa', channel: 'UI', actor: 'Maya Chen'},
      {time: now - 420000, action: 'task.create', resource: 'Checkout tests #42', channel: 'System', actor: 'System'},
      {time: now - 820000, action: 'spec.update', resource: 'Checkout', channel: 'API', actor: 'Sam Rivera'},
    ],
  };
  state.agents = state.agents.map((agent, index) => {
    const message = [samplePrompts.status, samplePrompts.failure, samplePrompts.preview][index];
    return startConversation(agent, {message, reply: replyTo(state, message), time: now - 60000});
  });
  return state;
}

export function launchError(state, {name, host}) {
  if (state.items.length >= state.limit) return 'Playground quota reached. Increase the limit in Admin to launch another.';
  if (!hosts[host] || state.disabled.includes(host)) return 'Choose an enabled Host. You can enable one in Hosts.';
  if (!/^[a-z][a-z0-9-]{0,29}$/.test(name)) return 'Use a lowercase letter first, then letters, numbers or hyphens.';
  if (state.items.some(pg => pg.name === name)) return 'That Playground already exists. Choose another name.';
  return '';
}

export function rolloutLimitReached(state, host) {
  return state.items.filter(pg => pg.host === host && pg.pending).length >= state.concurrency[host];
}

export function change(state, event) {
  const {type, name, value, now} = event;
  function record(patch, action, resource, channel = 'UI') {
    const actor = channel === 'System' ? 'System' : 'Maya Chen';
    const entry = {time: now, action, resource, channel, actor};
    return {...state, ...patch, audit: [entry, ...state.audit].slice(0, 100)};
  }

  const agent = state.agents[state.activeAgent];
  const replaceAgent = updated => state.agents.map(a => a === agent ? updated : a);
  switch (type) {
    case 'launch': {
      if (launchError(state, event)) return state;
      const version = event.spec === 'Checkout' ? state.version : null;
      const pg = createPlayground({...event, version}, now);
      const notices = state.inbox ? [name, ...state.notices].slice(0, 10) : state.notices;
      return record({items: [...state.items, pg], notices}, 'playground.create', name);
    }
    case 'playground': {
      const current = state.items.find(pg => pg.name === name);
      if (!current || (state.disabled.includes(current.host) && event.operation.type !== 'finish')) return state;
      if (event.operation.type === 'rollout' && rolloutLimitReached(state, current.host)) return state;
      const next = updatePlayground(current, event.operation, now);
      if (current === next) return state;
      const items = state.items.map(pg => pg === current ? next : pg);
      if (event.operation.type === 'finish') return {...state, items};
      if (event.operation.type === 'deadline') return record({items}, 'playground.update', name);
      if (event.operation.type === 'due') return record({items}, 'playground.stop', name, 'System');
      const verb = next.pending ? 'rollout' : next.stopped ? 'stop' : 'start';
      const target = next.pending ? name + ' · ' + next.pending.name + ' @ ' + next.pending.branch : name;
      return record({items}, 'playground.' + verb, target);
    }
    case 'concurrency':
      if (!Number.isInteger(value) || value < 1 || value > 16 || !Object.hasOwn(hosts, name)
        || state.concurrency[name] === value) return state;
      return record({concurrency: {...state.concurrency, [name]: value}}, 'host.update', name);
    case 'host': {
      const enabled = state.disabled.includes(name);
      const disabled = enabled ? state.disabled.filter(h => h !== name) : [...state.disabled, name];
      const trigger = name === 'dev-host' && !enabled ? false : state.trigger;
      return record({disabled, trigger}, enabled ? 'host.enable' : 'host.disable', name);
    }
    case 'task': {
      const {branch, host, source} = event;
      if (!hosts[host] || state.disabled.includes(host)) return state;
      if (source === 'Pull request' && (!state.trigger || branch !== 'fix/retry' || host !== 'dev-host')) return state;
      if (source === 'Schedule' && (state.schedule === 'Off' || host !== 'build-host')) return state;
      const id = state.runs[0].id + 1;
      const run = {id, branch, host, source, exit: branch === 'fix/retry' ? 1 : 0};
      return record({runs: [run, ...state.runs].slice(0, 20)}, 'task.create', 'Checkout tests #' + id, source === 'Manual' ? 'UI' : 'System');
    }
    case 'version':
      return record({version: value}, 'spec.update', 'Checkout · v' + value);
    case 'schedule':
      return record({schedule: value}, 'spec.update', 'Checkout tests · ' + value);
    case 'inbox':
      return {...state, inbox: value};
    case 'trigger':
      if (state.disabled.includes('dev-host')) return state;
      return record({trigger: value}, 'spec.update', 'Checkout tests · CI ' + (value ? 'on' : 'off'));
    case 'chooseAgent':
      return state.agents[value] ? {...state, activeAgent: value} : state;
    case 'createAgent': {
      if (!/^[a-z][a-z0-9-]{0,29}$/.test(name) || state.agents.some(a => a.name === name) ||
        state.agents.length >= 5 || !providers.includes(event.provider) ||
        (event.network !== undefined && !networks.includes(event.network)) ||
        !Object.hasOwn(hosts, event.host) || state.disabled.includes(event.host)) return state;
      const agents = [...state.agents, newAgent(name, event.provider, event.host, event.network)];
      return record({agents, activeAgent: agents.length - 1}, 'agent.create', name);
    }
    case 'agent': {
      if (agent.running === value || (value && state.disabled.includes(agent.host))) return state;
      const agents = replaceAgent({...agent, running: value});
      return record({agents}, value ? 'agent.start' : 'agent.stop', agent.name);
    }
    case 'openThread':
      if (!agent.threads[value]) return state;
      return {...state, agents: replaceAgent({...agent, current: value})};
    case 'newThread':
      return {...state, agents: replaceAgent(startConversation(agent))};
    case 'review': {
      const message = 'Why did Checkout tests #' + event.run.id + ' fail?';
      const turn = {message, reply: replyTo(state, message, event.run), time: now};
      const [checkout, ...others] = state.agents;
      return {...state, activeAgent: 0, agents: [startConversation(checkout, turn), ...others]};
    }
    case 'message': {
      const message = value.trim().slice(0, 500);
      if (!message || !agent.running) return state;
      const turn = {message, reply: replyTo(state, message), time: now};
      return {...state, agents: replaceAgent(appendReply(agent, turn))};
    }
    case 'role':
      return record({role: value}, 'team.update', 'Storefront · Sam Rivera · ' + value);
    case 'mail':
      return record({mail: value}, 'configuration.update', 'Email delivery', 'Admin');
    case 'limit':
      return record({limit: value}, 'quota.update', 'Storefront · ' + value + ' Playgrounds', 'Admin');
    case 'autoUpdate':
      return record({autoUpdate: value}, 'installation.update', 'Automatic updates ' + (value ? 'on' : 'off'), 'Admin');
    case 'allowRollout':
      return record({allowRollout: value}, 'api_key.update', 'checkout-reader');
    case 'delivery':
      return {...state, delivery: true};
    default:
      return state;
  }
}

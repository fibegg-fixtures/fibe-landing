// Replies are snapshots of the sample workspace at send time. Nothing leaves the browser.
export const samplePrompts = {
  status: 'Which Checkout Playgrounds are running on dev-host?',
  compare: 'Compare branches on checkout-qa and checkout-main.',
  logs: 'Show me the latest logs from checkout-qa.',
  failure: 'Why did the checkout tests fail?',
  preview: 'What’s running on preview-host?',
};

export const providers = ['Codex', 'Claude Code', 'Gemini', 'Antigravity', 'OpenCode', 'Pi'];
export const networks = ['Off', 'Tailscale', 'NetBird', 'ZeroTier', 'WireGuard'];

export function newAgent(name, provider, host, network = 'Off') {
  return {name, provider, host, network, running: false, threads: [[]], current: 0};
}

export function initialAgents() {
  return [
    {...newAgent('checkout-agent', 'Codex', 'dev-host'), running: true},
    {...newAgent('release-checks', 'Claude Code', 'build-host'), running: true},
    newAgent('mobile-refunds', 'Gemini', 'preview-host'),
  ];
}

function report(items, host) {
  const running = items.filter(pg => !pg.stopped && !pg.pending).length;
  return {
    text: running + ' of ' + items.length + ' Playgrounds are running on ' + host + '.',
    rows: items.map(pg => [pg.name, pg.pending ? 'In progress' : pg.stopped ? 'Stopped' : 'Running']),
    section: 'Playgrounds',
  };
}

export function replyTo(state, message, run) {
  const [qa, main] = state.items;
  if (run || /fail|test|retry|task|\bci\b/i.test(message)) {
    const failed = run || state.runs.find(r => r.exit);
    return {
      text: failed
        ? 'Checkout tests #' + failed.id + ' failed on ' + failed.branch + '. Retrying the payment created a second order. Check that the retry reuses the original request ID, then compare with a run on main.'
        : 'No failures in the latest test runs.',
      section: 'Tasks',
    };
  }
  if (/logs?|output/i.test(message)) {
    return {
      text: 'Here’s the latest output from each service in checkout-qa.',
      rows: qa.services.map(s => [s.name, qa.logs.findLast(line => line.service === s.name)?.message || 'No recent output']),
      section: 'Configuration',
    };
  }
  if (/branch|compare|diff|version/i.test(message)) {
    return {
      text: 'Here’s how checkout-qa compares with checkout-main.',
      rows: qa.services.filter(s => s.repo).map(s => {
        const other = main.services.find(m => m.name === s.name);
        return [s.name, s.branch === other.branch ? 'Both on ' + s.branch : s.branch + ' vs. ' + other.branch];
      }),
      section: 'Configuration',
    };
  }
  const host = message.toLowerCase().match(/(preview|build|dev)-host/)?.[0];
  if (host || /status|running|stopped|checkout|playgrounds?/i.test(message)) {
    const target = host || 'dev-host';
    return report(state.items.filter(pg => pg.host === target), target);
  }
  return {text: 'This demo can check Playground status, compare branches, read QA logs and review test failures. Try one of the sample questions below.'};
}

export function startConversation(agent, firstTurn) {
  const threads = [firstTurn ? [firstTurn] : [], ...agent.threads.filter(t => t.length)].slice(0, 20);
  return {...agent, current: 0, threads};
}

export function appendReply(agent, turn) {
  return {...agent, threads: agent.threads.map((thread, index) =>
    index === agent.current ? [...thread, turn].slice(-30) : thread)};
}

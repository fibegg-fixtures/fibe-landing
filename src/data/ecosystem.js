// Copy for /ecosystem/. Apps without a public store listing point to early access.
// Screenshots come from each app's built-in demo data (no real Hosts or accounts).

export const STRENGTHS = [
  {title: 'Your servers, your rules', desc: 'Choose where your apps run and which services your Agents can reach.'},
  {title: 'Every leading Agent', desc: 'Run Claude Code, OpenAI Codex, Gemini, Antigravity, OpenCode, and Pi side by side.'},
  {title: 'Everywhere you work', desc: 'iPhone, iPad, Mac, web, CLI, or MCP—control the exact same workspace from any screen.'},
  {title: 'Open-source tools', desc: 'The CLI, Go SDK, Agent runtime, and sign-in service are open source on GitHub.'},
];

export const APPS = [
  {
    id: 'hosts',
    name: 'Fibe Hosts',
    platforms: ['iPhone', 'iPad', 'Mac'],
    status: 'Early access',
    tagline: 'Your servers, in your pocket.',
    desc: 'Turn any Mac or Linux machine into a ready-to-run Fibe Host. Spin up virtual machines, manage domains, DNS, relays, and SSH keys in one place, and hand a fresh server straight to Fibe Agents for one-tap setup.',
    points: ['SSH keys secured in Apple Keychain', 'Private iCloud sync across devices', 'Available in English and Ukrainian'],
    screens: [
      {src: '/img/ecosystem/hosts-machines.jpg', alt: 'Fibe Hosts on iPhone: machines overview with vCPU and memory totals and machine status'},
      {src: '/img/ecosystem/hosts-detail.jpg', alt: 'Fibe Hosts on iPhone: a machine with its Host, guest type, virtualization and resources'},
    ],
    links: [
      {label: 'Get early access', to: '/early-access/', primary: true},
      {label: 'Start with Hosts + Agents', to: '/getting-started/hosts-and-agents/'},
      {label: 'About Hosts', to: '/concepts/hosts/'},
    ],
  },
  {
    id: 'agents',
    name: 'Fibe Agents',
    platforms: ['iPhone', 'iPad', 'Mac'],
    status: 'Early access',
    tagline: 'Your 24/7 Cloud Agents, one tap away.',
    desc: 'Follow a fix in a live Playground, answer a question or review a pull request from iPhone, iPad or Mac. Your Agents can keep checking Sentry and updating dependencies with your AI subscription or API key, skills and MCP tools. Apple Watch support is coming soon.',
    points: [
      'One-tap server setup and updates over SSH',
      'Multi-pane Mac workspace with fast sign-in',
      'Connect GitHub, switch Teams, and manage secrets',
      'Available in English, German, Spanish, French, and Ukrainian',
    ],
    screens: [
      {src: '/img/ecosystem/agents-rich.jpg', alt: 'Fibe Agents on iPhone: an Agent answer with a chart, a Playground table, disk usage and an activity timeline'},
      {src: '/img/ecosystem/agents-manage.jpg', alt: 'Fibe Agents on iPhone: Agent actions to configure, authenticate, restart, stop or duplicate an Agent'},
    ],
    links: [
      {label: 'Get early access', to: '/early-access/', primary: true},
      {label: 'Explore Cloud Agents', to: '/cloud-agents/'},
      {label: 'Set up a Cloud Agent', to: '/getting-started/cloud-agents/'},
    ],
  },
];

export const TOOLS = [
  {
    id: 'cli',
    icon: 'terminal',
    name: 'fibe CLI & Go SDK',
    kind: 'Command line · Go library · MCP server',
    desc: 'Manage Hosts, Specs, Playgrounds, and Agents from your terminal or Go code—plus a built-in MCP server so any AI assistant can run Fibe for you.',
    install: 'brew install --cask fibegg/sdk/fibe',
    links: [
      {label: 'Install guide', to: '/sdk/install/', primary: true},
      {label: 'GitHub', href: 'https://github.com/fibegg/sdk'},
      {label: 'Releases', href: 'https://github.com/fibegg/sdk/releases/latest'},
    ],
  },
  {
    id: 'agent',
    icon: 'agents',
    name: 'fibe-agent',
    kind: 'Agent runtime · Open source (MIT)',
    desc: 'The open-source runtime behind every Fibe Agent: streaming chat, code editor, terminal, and file explorer wrapping Claude Code, OpenAI Codex, Gemini, Antigravity, OpenCode, or Pi.',
    links: [
      {label: 'GitHub', href: 'https://github.com/fibegg/fibe-agent', primary: true},
      {label: 'Agents guide', to: '/concepts/agents/'},
    ],
  },
  {
    id: 'oauth',
    icon: 'key',
    name: 'fibe-oauth',
    kind: 'Provider sign-in service · Open source',
    desc: 'Connect your Agents to Gemini, Antigravity, and OpenAI Codex using the subscriptions you already pay for—no raw API keys to copy and paste.',
    links: [{label: 'GitHub', href: 'https://github.com/fibegg/fibe-oauth', primary: true}],
  },
];

export const COMING = [
  {id: 'watch', icon: 'watch', name: 'Apple Watch', desc: 'Check live Playgrounds and steer your 24/7 Cloud Agents right from your wrist.'},
  {id: 'android', icon: 'phone', name: 'Android', desc: 'Fibe Agents and Fibe Hosts on Android phones and tablets.'},
  {id: 'windows', icon: 'desktop', name: 'Windows desktop', desc: 'Full desktop experience for Windows.'},
  {id: 'linux', icon: 'desktop', name: 'Linux desktop', desc: 'Full desktop experience for Linux workstations.'},
  {id: 'cloud', icon: 'cloud', name: 'Cloud marketplaces', desc: 'One-click self-hosted Fibe Community and Enterprise images on AWS, DigitalOcean, and more—launch and try Fibe in minutes.'},
];

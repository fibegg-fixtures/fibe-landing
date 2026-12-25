// Copy and structured data for /agents/. Product facts match the live guide.

export const ENVIRONMENT_POINTS = [
  [
    'Every leading provider, one interface',
    'Run Claude Code, OpenAI Codex, Gemini, Antigravity, OpenCode, or Pi—switching models cleanly or assigning different providers to specialized Agents.',
  ],
  [
    'Rules, skills, files, and post-init scripts',
    'Sync CLAUDE.md, GEMINI.md, or AGENTS.md, choose built-in skills, mount docs and scripts into the container, and bootstrap toolchains on boot.',
  ],
  [
    'Custom MCP servers and reusable Presets',
    'Combine the built-in Fibe MCP server with your own MCP JSON config, then standardize setups across a Team with Enterprise Agent Defaults and Agent Presets.',
  ],
];

export const MOBILE_POINTS = [
  [
    'Rich answers & 3D previews for small screens',
    'Inspect Playground tables, CPU and disk charts, inline 3D .glb models, deliverable attachments, and activity timelines right inside the chat stream.',
  ],
  [
    'One-tap Agent & installation management',
    'Configure settings, authenticate providers, search conversations and Files & Links, or restart, stop, and duplicate an Agent from iPhone, iPad, Mac, Android, or desktop.',
  ],
  [
    'Always-on workspaces & push alerts',
    'Conversations persist on the Host while you step away, with opt-in mobile push notifications in both editions (plus Enterprise Inbox and browser push alerts) when work completes or needs input.',
  ],
];

export const AUTOMATION_POINTS = [
  [
    'Git & CI triggers with live logs',
    'On Enterprise, start a Task on a matching push or pull request. If tests fail, pass the logs to an Agent with a prompt such as “Fix these test failures. {{logs}}”',
  ],
  [
    'Recurring schedules in plain language',
    'Check Sentry errors, review open pull requests, and run weekly dependency updates with cron expressions or phrases like every weekday at 9am on Enterprise.',
  ],
  [
    'Start a review from Git or a webhook',
    'In both editions, choose which events reach an Agent. Let it wake for a prompt or stop after an idle period. Both options start off.',
  ],
];

export const CAPABILITIES = [
  {
    title: 'Providers & models',
    blurb: 'Claude Code, OpenAI Codex, Gemini, Antigravity, OpenCode, Pi, or local models—configured per Agent.',
    href: '/concepts/agents/',
  },
  {
    title: 'System prompts & rules',
    blurb: 'Sync CLAUDE.md, GEMINI.md, or AGENTS.md with append or override inheritance across workspaces.',
    href: '/advanced/agent-defaults/',
  },
  {
    title: 'Skills, mounted files & post-init',
    blurb: 'Mount architecture docs, scripts, and skills into every container and run setup commands on boot.',
    href: '/concepts/agents/',
  },
  {
    title: 'Custom MCP servers',
    blurb: 'Give cloud Agents the built-in Fibe MCP server alongside your own internal MCP tool servers.',
    href: '/sdk/mcp-server/',
  },
  {
    title: 'Agent Presets & Defaults',
    blurb: 'Package a developer’s tailored Agent into a reusable preset or Team default anyone can launch.',
    href: '/concepts/agent-presets/',
    enterprise: true,
  },
  {
    title: 'Versioned skills and prompts',
    blurb: 'Reuse a review checklist across projects. Fill in the project details and pin a version for each Agent.',
    href: '/concepts/agents/#reuse-versioned-skills-and-system-prompts',
  },
  {
    title: 'Tasks and schedules',
    blurb: 'Schedule recurring prompts, start a Task from a signed webhook or send CI failures to an Agent.',
    href: '/concepts/tasks/',
    enterprise: true,
  },
  {
    title: 'Granular isolation & offline mode',
    blurb: 'Keep every cloud Agent inside your own VPC with resource-scoped Fibe API keys and optional local models.',
    href: '/security/',
  },
];

export const MORE = [
  {
    title: 'Security & Isolation',
    blurb: 'Place Hosts inside private VPCs, issue resource-scoped Fibe API keys, and run local models completely offline.',
    href: '/security/',
    cta: 'Explore Security',
  },
  {
    title: 'Ecosystem',
    blurb: 'Control Fibe from iPhone, iPad, Mac, Android, Windows, Linux, your terminal, Go code, or any MCP client.',
    href: '/ecosystem/',
    cta: 'Explore the ecosystem',
  },
];

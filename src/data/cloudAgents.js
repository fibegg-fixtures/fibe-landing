// Copy and structured workflows for /cloud-agents/.
// Sales and marketing oriented, plain language, grounded in Community and Enterprise capabilities.

export const ROLES = [
  {
    id: 'email',
    label: 'Email',
    name: 'Inbox assistant',
    tools: 'Mail and calendar',
    rule: 'Draft replies for my review. Never send them.',
    prompts: [
      ['Triage inbox', 'What needs my attention before lunch?', 'Maya needs a slot for a demo on Thursday. The other four messages are receipts.'],
      ['Check calendar', 'When could I meet Maya on Thursday?', 'You have 30 minutes free at 10 and an hour at 2. Maya asked for a morning slot.'],
      ['Draft reply', 'Draft a reply offering the morning slot.', 'Hi Maya, would Thursday from 10 to 10:30 work for a demo? I can walk you through the new checkout flow.'],
    ],
  },
  {
    id: 'marketing',
    label: 'Campaigns',
    name: 'Campaign analyst',
    tools: 'Ad reports and signup data',
    rule: 'Compare cost per signup. Leave budgets alone.',
    prompts: [
      ['Compare ads', 'Which ad brought in more signups?', 'Search brought in 40 signups for $200. The newsletter brought in 30 for $90.'],
      ['Check cost', 'Where did we get the better deal?', 'Each newsletter signup cost $3. Search cost $5 per signup.'],
      ['Plan a test', 'What would another $60 buy us?', 'At the same rates, about 20 newsletter signups or 12 from search. I’d test a second newsletter slot.'],
    ],
  },
  {
    id: 'prs',
    label: 'PRs & Sentry',
    name: 'Checkout reviewer',
    tools: 'GitHub and Sentry',
    rule: 'Trace errors to a change. Ask before pushing.',
    prompts: [
      ['Triage errors', 'What broke after the last release?', 'The checkout page errors on empty carts. The first report came in just after PR #42 shipped.'],
      ['Inspect PR', 'What changed in #42?', 'Checkout now reads the first item’s price before checking whether the cart has any items.'],
      ['Suggest a test', 'How can we catch this next time?', 'Remove the last item, then open checkout. Assert that the empty cart message appears and no payment request fires.'],
    ],
  },
  {
    id: 'org',
    label: 'Project updates',
    name: 'Release coordinator',
    tools: 'Issue tracker and project notes',
    rule: 'Flag blockers and name the person who can help.',
    prompts: [
      ['Check progress', 'Are we ready for Friday?', 'The release build passed. The one open item is testing refunds on mobile. Jules owns that check.'],
      ['Find blocker', 'What does Jules need?', 'A test order in the preview store. The old one was already refunded.'],
      ['Draft update', 'Write a short update for the team.', 'Friday’s build is ready. Could someone place a new test order so Jules can finish checking mobile refunds?'],
    ],
  },
  {
    id: 'team',
    label: 'Team requests',
    name: 'Team desk',
    tools: 'Team docs and Fibe MCP',
    rule: 'Read Playground status. Leave deployments alone.',
    prompts: [
      ['Find preview', 'Where can QA test the new checkout?', 'Use checkout-qa on dev-host. The Playground is running and the web service requires Basic Auth.'],
      ['Check status', 'Is the main demo still up?', 'Yes. Both checkout-qa and checkout-main are running on dev-host.'],
      ['Request restart', 'Can you restart checkout-qa?', 'My key only lets me read Playground status. Ask the owner to restart it from Playgrounds.'],
    ],
  },
];

export const CONFIG_POINTS = [
  [
    'Use your subscriptions or API keys',
    'Power your cloud Agents with the AI subscriptions you already pay for (Claude, OpenAI Codex, Gemini, Antigravity) or API keys—with live remaining-limit and balance tracking right beside every Agent.',
  ],
  [
    'Equip every Agent with skills, MCPs, and tools',
    'Connect email, marketing platforms, GitHub, CRMs, spreadsheets, or internal tools through MCP. Add reusable skills, reference documents, and custom utilities so each Agent fits its exact job.',
  ],
  [
    'On your own hardware, completely under your control',
    'Run Agents on a home server, office machine or private cloud Host. Choose which model providers and tools can receive data from your workflows.',
  ],
];

export const ASSISTANT_PROMPT =
  'Connect to my Fibe at https://fibe.example.com using https://fibe.gg/llms.txt and set up a 24/7 cloud Agent with the skills and MCP tools I need.';

export const ASSISTANT_STEPS = [
  [
    '1. Share one link with your assistant',
    'Hand https://fibe.gg/llms.txt to Claude, Codex, or another AI assistant you already use, and describe the cloud Agent you want in plain words.',
  ],
  [
    '2. Approve sign-in in your browser',
    'Your assistant connects to your self-hosted Fibe installation and installs the Fibe MCP tools after you approve access—your passwords and keys never enter the chat.',
  ],
  [
    '3. Your 24/7 cloud Agent goes live',
    'Your assistant configures the Agent’s instructions, skills, MCP integrations, and tools, starts it on your hardware, and hands it over ready to use from web, iPhone, or Mac.',
  ],
];

export const MOBILE_POINTS = [
  [
    'Web, iPhone, and Mac—always in sync',
    'Start a request from your browser, check the answer on your iPhone while commuting, manage multiple cloud Agents side by side on Mac, and soon check in from Apple Watch.',
  ],
  [
    'Rich visual answers made for real work',
    'Read clean tables, charts, status summaries, and timelines directly inside Fibe Agents—attach photos or files whenever you need to hand over new material.',
  ],
  [
    'Full control without touching a server',
    'Create, configure, authenticate, restart, stop, or duplicate your 24/7 cloud Agents straight from Fibe Agents in one tap.',
  ],
];

export const EDITIONS = [
  {
    id: 'community',
    name: 'Community',
    pitch: 'Free and self-hosted on your own hardware. Everything an individual needs to run unlimited 24/7 cloud Agents.',
    stack: 'Personal workspace · Single container · Built-in storage',
    rows: [
      '24/7 always-on cloud Agents on your own hardware',
      'Subscriptions or API keys with live usage tracking',
      'Custom instructions, Skills, MCP servers, files & tools',
      'Configure manually or through Claude & Codex via MCP',
      'Web app (Bridge) + Fibe Agents on iPhone & Mac',
    ],
    href: '/getting-started/cloud-agents/',
    cta: 'Set up on Community',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    pitch: 'For teams sharing specialized cloud Agents, automated schedules, and full visibility. Pay only per Host and per Team, never per team member or CPU core.',
    stack: 'Teams · Schedules · Presets · Library · Audit Logs',
    lead: 'Everything in Community',
    rows: [
      'Everything in Community',
      'Shared Team workspaces so Agents handle requests from your team',
      'Pay only per Host and per Team (no seat or core fees)',
      'Built-in recurring schedules (e.g. every weekday at 9am)',
      'Reusable Agent Presets, Inbox, Secret Vault & Audit Logs',
    ],
    href: '/enterprise/',
    cta: 'Explore Enterprise',
  },
];

export const MORE = [
  {
    title: 'Step-by-step setup guide',
    blurb: 'Follow the plain-language walkthrough to launch your first 24/7 cloud Agent manually or through Claude and Codex.',
    href: '/getting-started/cloud-agents/',
    cta: 'Read the Cloud Agents guide',
  },
  {
    title: 'Fibe Agents for iPhone & Mac',
    blurb: 'See how Fibe Agents brings every cloud Agent to your pocket and desktop, and request Early Access.',
    href: '/ecosystem/',
    cta: 'Explore Fibe Agents',
  },
];

// Pure Cinetic Studio 60fps product films (no narration — clear on mute, scored with music & UI cues).
// Source scripts, edit plans, audio library and review reports live in fibe-assets/videos/2026-12-24-developer-flow/.

export const SHOWCASE_VIDEOS = [
  {
    id: 'developer-workflow',
    index: '01',
    shortTitle: 'Full developer flow',
    title: 'From fibe.gg/llms.txt to your phone',
    duration: '0:28',
    seconds: 28,
    file: 'showcase/developer-workflow',
    tagline: 'Connect MCP or lite skills, adjust four Compose labels, launch reusable Playgrounds, and steer 24/7 Cloud Agents on mobile.',
    highlights: ['fibe.gg/llms.txt & /mcp', 'docker-compose.yml + 4 labels', '24/7 Cloud Agents on iPhone'],
    posterAlt: 'Fibe developer workflow showing fibe.gg/llms.txt lite skills alongside the built-in MCP server and live tool calls',
    links: [
      {label: 'Open fibe.gg/llms.txt', href: '/llms.txt'},
      {label: 'MCP server guide', to: '/sdk/mcp-server/'},
      {label: 'Compose to Fibe', to: '/authoring/compose-to-fibe/'},
      {label: 'Set up a Cloud Agent', to: '/getting-started/cloud-agents/'},
    ],
  },
  {
    id: 'mcp-and-llms-txt',
    index: '02',
    shortTitle: 'MCP & llms.txt',
    title: 'Connect your AI assistant in one link',
    duration: '0:20',
    seconds: 20,
    file: 'showcase/mcp-and-llms-txt',
    tagline: 'Point Claude Code, Codex, Cursor, or Antigravity at fibe.gg/llms.txt for CLI and MCP setup—or call your installation’s stateless /mcp endpoint directly.',
    highlights: ['One-link onboarding', 'Stateless POST /mcp', 'Scoped API keys'],
    posterAlt: 'Stateless POST /mcp request streaming edition-filtered Fibe MCP tools including fibe_launch, fibe_schema, and fibe_agents_start_chat',
    links: [
      {label: 'CLI & AI assistants', to: '/getting-started/cli-and-ai-assistants/'},
      {label: 'MCP server guide', to: '/sdk/mcp-server/'},
      {label: 'API key scopes', to: '/advanced/api-keys/'},
    ],
  },
  {
    id: 'compose-to-playgrounds',
    index: '03',
    shortTitle: 'Compose to Playgrounds',
    title: 'Reusable Playgrounds from Compose',
    duration: '0:20',
    seconds: 20,
    file: 'showcase/compose-to-playgrounds',
    tagline: 'Keep your multi-service docker-compose.yml, add four fibe.gg/* labels, save it once as a Spec, and spin up isolated branch Playgrounds with automatic HTTPS.',
    highlights: ['Multi-repo Compose', 'Reusable Specs', 'Live logs & HTTPS'],
    posterAlt: 'A multi-service docker-compose.yml highlighting four added fibe.gg labels for repository URL, branch, subdomain, and zero-downtime rollouts',
    links: [
      {label: 'Use your Compose file', to: '/authoring/compose-to-fibe/'},
      {label: 'Specs', to: '/concepts/specs/'},
      {label: 'Playgrounds', to: '/concepts/playgrounds/'},
    ],
  },
  {
    id: 'cloud-agents-on-the-go',
    index: '04',
    shortTitle: 'Cloud Agents on mobile',
    title: 'Configure on your server. Steer from your pocket.',
    duration: '0:20',
    seconds: 20,
    file: 'showcase/cloud-agents-on-the-go',
    tagline: 'Run Claude, Codex, Gemini, Antigravity, OpenCode, or Pi with your skills, MCP servers, and scoped keys—then check live reports and steer from Fibe Agents.',
    highlights: ['6 AI providers', 'Skills, MCPs & Mounts', 'Fibe Agents mobile app'],
    posterAlt: 'Three iPhone screens showing Fibe Agents with running Cloud Agents, live Playground CPU and status charts, and one-tap Agent controls',
    links: [
      {label: 'Explore Cloud Agents', to: '/cloud-agents/'},
      {label: 'Mobile & desktop apps', to: '/ecosystem/'},
      {label: 'Join early access', to: '/early-access/'},
    ],
  },
].map(film => ({
  ...film,
  watchPath: `/videos/showcase/${film.id}/`,
  uploadDate: '2026-12-24T08:39:35Z',
  description: film.tagline,
}));

export const SHOWCASE_BY_ID = Object.fromEntries(SHOWCASE_VIDEOS.map((item) => [item.id, item]));

export const SHOWCASE_AUDIO_CREDITS = [
  {
    film: 'Full developer flow',
    credit: '“Origami” by Scott Buckley',
    license: 'CC BY 4.0',
    source: 'https://www.scottbuckley.com.au/library/origami/',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
  },
  {
    film: 'MCP & llms.txt',
    credit: '“Cipher” by Kevin MacLeod (incompetech.com)',
    license: 'CC BY 4.0',
    source: 'https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100844',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
  },
  {
    film: 'Compose to Playgrounds',
    credit: '“Resonance” by Scott Buckley',
    license: 'CC BY 4.0',
    source: 'https://www.scottbuckley.com.au/library/resonance/',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
  },
  {
    film: 'Cloud Agents on mobile',
    credit: '“Eunoia” by Nihilore',
    license: 'CC BY 4.0',
    source: 'https://www.nihilore.com/dreamy-0/',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
  },
];

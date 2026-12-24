// Product walkthrough clips embedded across fibe.gg and on dedicated /videos/showcase/* watch pages.
// Source scripts, edit plans, audio library and review reports live in fibe-assets/videos/2026-12-24-developer-flow/.

export const SHOWCASE_VIDEOS = [
  {
    id: 'developer-workflow',
    shortTitle: 'The full workflow',
    title: 'From your Compose file to your phone',
    duration: '0:28',
    seconds: 28,
    file: 'showcase/developer-workflow',
    tagline:
      'Share fibe.gg/llms.txt with your AI assistant, turn your docker-compose.yml into reusable Playgrounds on your own server, and guide a 24/7 Cloud Agent from Fibe Agents on your phone.',
    posterAlt:
      'Fibe walkthrough showing an AI assistant connecting through fibe.gg/llms.txt and MCP to deploy Playgrounds and Cloud Agents',
    links: [
      {label: 'Open fibe.gg/llms.txt', href: '/llms.txt'},
      {label: 'Connect over MCP', to: '/sdk/mcp-server/'},
      {label: 'Use your Compose file', to: '/authoring/compose-to-fibe/'},
      {label: 'Set up a Cloud Agent', to: '/getting-started/cloud-agents/'},
    ],
  },
  {
    id: 'mcp-and-llms-txt',
    shortTitle: 'Connect your AI assistant',
    title: 'Let your AI assistant handle the setup',
    duration: '0:20',
    seconds: 20,
    file: 'showcase/mcp-and-llms-txt',
    tagline:
      'Point Claude Code, Codex, Cursor, or Antigravity at fibe.gg/llms.txt, or connect over MCP. Your assistant gets scoped access to launch Playgrounds, inspect logs, and start Agents on your server.',
    posterAlt:
      'Claude Code, Codex, Cursor, and Antigravity connecting to a Fibe server over MCP with scoped permissions',
    links: [
      {label: 'CLI & AI assistants', to: '/getting-started/cli-and-ai-assistants/'},
      {label: 'Connect over MCP', to: '/sdk/mcp-server/'},
      {label: 'API key permissions', to: '/advanced/api-keys/'},
    ],
  },
  {
    id: 'compose-to-playgrounds',
    shortTitle: 'Compose to Playgrounds',
    title: 'Turn Docker Compose into live Playgrounds',
    duration: '0:20',
    seconds: 20,
    file: 'showcase/compose-to-playgrounds',
    tagline:
      'Keep the docker-compose.yml you already run locally, add four fibe.gg/* labels, and save it once as a Spec. Launch isolated Playgrounds for any branch with automatic HTTPS and live logs.',
    posterAlt:
      'A multi-service docker-compose.yml with four fibe.gg labels turning into isolated Playgrounds with automatic HTTPS',
    links: [
      {label: 'Use your Compose file', to: '/authoring/compose-to-fibe/'},
      {label: 'Specs', to: '/concepts/specs/'},
      {label: 'Playgrounds', to: '/concepts/playgrounds/'},
    ],
  },
  {
    id: 'cloud-agents-on-the-go',
    shortTitle: 'Cloud Agents on your phone',
    title: 'Close your laptop. Keep the Agent working.',
    duration: '0:20',
    seconds: 20,
    file: 'showcase/cloud-agents-on-the-go',
    tagline:
      'Run Claude Code, Codex, Gemini, Antigravity, OpenCode, or Pi on your own Host with your subscriptions, skills, and MCP tools. Review progress and steer the next change from your browser or Fibe Agents (Early Access).',
    posterAlt:
      'Fibe Agents on iPhone showing running Cloud Agents, live Playground health reports, and quick controls',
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
    id: 'developer-workflow',
    film: 'The full workflow',
    credit: '“Origami” by Scott Buckley',
    license: 'CC BY 4.0',
    source: 'https://www.scottbuckley.com.au/library/origami/',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
  },
  {
    id: 'mcp-and-llms-txt',
    film: 'Connect your AI assistant',
    credit: '“Cipher” by Kevin MacLeod (incompetech.com)',
    license: 'CC BY 4.0',
    source: 'https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100844',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
  },
  {
    id: 'compose-to-playgrounds',
    film: 'Compose to Playgrounds',
    credit: '“Resonance” by Scott Buckley',
    license: 'CC BY 4.0',
    source: 'https://www.scottbuckley.com.au/library/resonance/',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
  },
  {
    id: 'cloud-agents-on-the-go',
    film: 'Cloud Agents on your phone',
    credit: '“Eunoia” by Nihilore',
    license: 'CC BY 4.0',
    source: 'https://www.nihilore.com/dreamy-0/',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
  },
];

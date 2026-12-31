// Copy for /questions/ (formerly faq.fibe.gg). Answers are trusted static HTML.

export const QUESTIONS = [
  {
    q: 'What is Fibe?',
    a: '<p>Fibe runs your Docker Compose apps and AI Agents on your own servers. A Playground is a running copy of your app, whether it uses one service or several GitHub repositories.</p><p>Ask an Agent to test a fix in that Playground, check Sentry, review pull requests or update dependencies. It can keep working after you close your laptop. Use your own AI subscription, API key or local model.</p><p>Follow along in the browser or try Fibe Agents across iPhone, iPad, Mac, Android, Windows and Linux through <a href="/early-access/">early access</a>. Apple Watch and Wear OS support are coming soon. See <a href="/use-cases/">use cases</a> for examples, including offline setups.</p>',
  },
  {
    q: 'Who is Fibe for?',
    a: '<p>Anyone who builds or runs software: domain experts turning workflows into apps, developers automating environments and tests, founders shipping fast, engineering leaders rolling out shared workspaces, and researchers running Agents in isolation.</p><p>Not sure which path fits? <a href="/use-cases/">Use cases</a> walks through all seven.</p>',
  },
  {
    q: 'What is the difference between Community and Enterprise?',
    a: '<p><a href="/community/">Fibe Community</a> is the free self-hosted edition for solo builders—single-container setup with Hosts, Repositories, Specs, Fibe Templates, Playgrounds, Agents, OpenID Connect sign-in, opt-in mobile push notifications, and the SDK.</p><p><a href="/enterprise/">Fibe Enterprise</a> scales on PostgreSQL, Redis, and S3 and adds Teams (with shared workspace Agents and OIDC claim mappings), the Library, Bazaar, Agent Presets, Tasks with schedules and Git triggers, ENV packs, the Secret Vault, webhooks, and Audit Logs.</p>',
  },
  {
    q: 'How do I get started?',
    a: '<p>Request a personal Fibe Community beta environment and app invites via <a href="/early-access/">Early access</a>, or pick a self-hosted path from the <a href="/getting-started/">Getting started</a> guide:</p><ul><li><strong>Early access:</strong> leave your email on <a href="/early-access/">Early access</a> for a personal Fibe Community beta environment and a Fibe Agents invite (iPhone, iPad, Mac, Android, Windows, Linux; Apple Watch and Wear OS coming soon).</li><li><strong>Fibe Agents:</strong> use your phone to install Fibe on a computer you already own. <a href="/videos/getting-started/hosts-and-agents/">Watch the Mac setup</a> or read the <a href="/getting-started/hosts-and-agents/">guide</a>.</li><li><strong>Self-host with Docker Compose:</strong> deploy <a href="/getting-started/docker-compose-community/">Fibe Community</a> or <a href="/getting-started/docker-compose-enterprise/">Fibe Enterprise</a> on any Linux server in minutes.</li><li><strong>Drive from CLI or AI assistants:</strong> connect Claude, Codex, or your terminal to any self-hosted Fibe installation using the CLI or hosted <code>/mcp</code> endpoint (<a href="/getting-started/cli-and-ai-assistants/">setup guide</a>).</li></ul>',
  },
  {
    q: 'What can I build with Fibe?',
    a: '<p>Anything that runs in Docker Compose: web apps, APIs, internal tools, staging environments, scheduled jobs, and prototypes. Fibe handles routing, HTTPS, deployments, and Agent containers so your time goes to the product instead of server plumbing.</p><p>For a walkthrough, read the <a href="/community/">Community guide</a>.</p>',
  },
  {
    q: 'Is Fibe free?',
    a: '<p><a href="/community/">Fibe Community</a> is free to self-host on your own servers.</p><p><a href="/enterprise/">Fibe Enterprise</a> is a licensed self-hosted edition for teams. You pay only per Host and per Team—we do not charge per team member or per CPU core. Deploy Enterprise on your own infrastructure and activate a license in <strong>Admin &rarr; License</strong> (see <a href="/enterprise/#activate-the-enterprise-license">Enterprise licensing</a> or email <a href="mailto:support@fibe.gg?subject=Fibe%20Enterprise%20license">support@fibe.gg</a>).</p>',
  },
  {
    q: 'How do I get technical support?',
    a: '<p>Reach out wherever is easiest:</p><ul><li><strong>Email support</strong> at <a href="mailto:support@fibe.gg?subject=Fibe%20support">support@fibe.gg</a> for technical and licensing questions, or <a href="mailto:beta@fibe.gg?subject=Fibe%20app%20beta%20access%20request">beta@fibe.gg</a> for Fibe Agents beta access.</li><li><strong>Open an issue</strong> on <a href="https://github.com/fibegg" target="_blank" rel="noopener noreferrer">github.com/fibegg</a> for SDK, CLI, and Agent runtime bugs.</li><li><strong>Browse the guides</strong> — <a href="/community/">Community</a> and <a href="/enterprise/">Enterprise</a> — for setup, Compose authoring, and reference docs.</li></ul>',
  },
  {
    q: 'Where else can I explore Fibe?',
    a: '<ul><li><a href="/getting-started/">Getting started</a> — complete self-hosted paths for Fibe Agents, Docker Compose, and the CLI</li><li><a href="/use-cases/">Use cases</a> — how builders and teams use Fibe</li><li><a href="/agents/">Agents</a> — tailored 24/7 cloud Agents controlled from mobile and desktop and wired into CI/CD</li><li><a href="/security/">Security</a> — private VPCs, resource-scoped API keys, OpenID Connect, local models, and offline operation</li><li><a href="/ecosystem/">Ecosystem</a> — iPhone, iPad, Mac, Android, Windows, and Linux apps, CLI, Go SDK, and open-source tools</li><li><a href="/community/">Community</a> and <a href="/enterprise/">Enterprise</a> — full documentation</li><li><a href="/early-access/">Early access</a> — personal Fibe Community beta environments and mobile and desktop app invites</li><li><a href="https://github.com/fibegg" target="_blank" rel="noopener noreferrer">github.com/fibegg</a> — open-source code and issues</li></ul>',
  },
  {
    q: 'Is my code and data private?',
    a: '<p>You control the Hosts, storage and network rules. A remote AI provider or external tool may receive prompts and code you send it. For private workflows, use local models and tools and restrict outbound access. Each Agent can be restricted to a dedicated, resource-level <a href="/advanced/api-keys/">Fibe API key</a>.</p><p>See <a href="/security/">Security &amp; Isolation</a> for the full architecture, or email <a href="mailto:support@fibe.gg?subject=Privacy%20question">support@fibe.gg</a>.</p>',
  },
  {
    q: 'Can Fibe run completely offline with local models?',
    a: '<p>Yes. Operators can place Fibe and Docker Hosts inside a fully private VPC or local network with strict security groups, connect internal Git (GitHub Enterprise Server or Enterprise&rsquo;s built-in managed Gitea) and a private container registry, issue resource-scoped Fibe API keys for Agents, and pair OpenCode or Pi Agents with local models (such as Ollama or vLLM) on their own GPUs. Make images and dependencies available locally too. Workflows that need a remote provider or browser approval still require access to that service.</p><p>Explore the full topology on <a href="/security/">Security &amp; Isolation</a>.</p>',
  },
  {
    q: 'Can I mirror my local coding Agent setup in the cloud and steer it from mobile?',
    a: '<p>Yes. Every Fibe Agent can be configured with your chosen provider (Claude Code, OpenAI Codex, Gemini, Antigravity, OpenCode, or Pi), system prompt, rules (<code>CLAUDE.md</code>, <code>GEMINI.md</code>, <code>AGENTS.md</code>), skills, mounted files, post-init scripts, and custom MCP servers—running 24/7 on your own Hosts.</p><p>Steer running Agents to make live changes inside Playgrounds from web, iPhone, iPad, Mac, Android, Windows, or Linux (with opt-in mobile push alerts; Apple Watch and Wear OS coming soon), or run automated Agents that check Sentry, review pull requests, and update dependencies via Git triggers, schedules, webhooks, the <code>fibe</code> CLI, Go SDK, and MCP. See <a href="/agents/">Cloud Agents</a>.</p>',
  },
];

// Copy for /ecosystem/. Apps without a public store listing point to early access.
// Screenshots come from each app's built-in demo data (no real Hosts or accounts).

export const STRENGTHS = [
  {title: 'Your servers, your rules', desc: 'Choose where your apps run and which services your Agents can reach.'},
  {title: 'Every leading Agent', desc: 'Run Claude Code, OpenAI Codex, Gemini, Antigravity, OpenCode, and Pi side by side.'},
  {title: 'Everywhere you work', desc: 'iPhone, iPad, Mac, Android, Windows, Linux, web, CLI, or MCP—control the exact same workspace from any screen.'},
  {title: 'Open-source tools', desc: 'The CLI, Go SDK, Agent runtime, and sign-in service are open source on GitHub.'},
];

export const APPS = [
  {
    id: 'hosts',
    name: 'Fibe Hosts',
    platforms: ['iPhone', 'iPad', 'Mac', 'Android', 'Windows', 'Linux'],
    status: 'Early access',
    tagline: 'Your servers, on every screen.',
    desc: 'Turn any Mac or Linux machine into a ready-to-run Fibe Host. Spin up virtual machines, manage domains, DNS, relays, and SSH keys in one place, and hand a fresh server straight to Fibe Agents for one-tap setup.',
    points: [
      'SSH keys secured in your system keychain, Android Keystore, or desktop keyring',
      'Private iCloud sync on Apple devices and QR installer handoff across every OS',
      'Manage Linux (Incus) and macOS (Lima, Tart) VMs, wildcard TLS domains, DNS, and relays',
    ],
    defaultPlatform: 'android',
    views: [
      {
        id: 'android',
        label: 'Android',
        kind: 'phones',
        chrome: 'android',
        caption: 'Android · Machines inventory, VM actions, and managed Let’s Encrypt wildcard domains',
        screens: [
          {
            src: '/img/ecosystem/hosts-android-machines.jpg',
            width: 540,
            height: 1200,
            caption: 'Fibe Hosts on Android · Machines inventory, VM controls, and Install Fibe handoff.',
            alt: 'Fibe Hosts on Android showing Machines inventory, running VM controls, and Install Fibe handoff',
          },
          {
            src: '/img/ecosystem/hosts-android-domains.jpg',
            width: 540,
            height: 1200,
            caption: 'Fibe Hosts on Android · Domains and TLS Ingress with verified Let’s Encrypt wildcard HTTPS.',
            alt: 'Fibe Hosts on Android showing Domains and TLS Ingress with verified wildcard HTTPS',
          },
        ],
      },
      {
        id: 'windows',
        label: 'Windows',
        kind: 'desktop',
        chrome: 'windows',
        windowTitle: 'Fibe Hosts — Windows 11',
        caption: 'Windows 11 · Three-pane Machines workspace with one-click Fibe install and QR handoff',
        screens: [
          {
            src: '/img/ecosystem/hosts-windows-machines.jpg',
            width: 1440,
            height: 900,
            alt: 'Fibe Hosts on Windows 11 showing the Machines sidebar, VM inventory, and Install Fibe handoff controls',
          },
        ],
      },
      {
        id: 'linux',
        label: 'Linux',
        kind: 'desktop',
        chrome: 'linux',
        windowTitle: 'Fibe Hosts — Ubuntu Linux',
        caption: 'Ubuntu Linux · Domains & TLS Ingress with automated DNS and apex/wildcard verification',
        screens: [
          {
            src: '/img/ecosystem/hosts-linux-domains.jpg',
            width: 1440,
            height: 900,
            alt: 'Fibe Hosts on Ubuntu Linux showing Domains and TLS Ingress with Let’s Encrypt wildcard HTTPS',
          },
        ],
      },
      {
        id: 'iphone',
        label: 'iPhone',
        kind: 'phones',
        chrome: 'iphone',
        caption: 'iPhone · Machines overview with vCPU and memory totals alongside machine virtualization details',
        screens: [
          {
            src: '/img/ecosystem/hosts-machines.jpg',
            width: 460,
            height: 1000,
            caption: 'Fibe Hosts on iPhone · Machine inventory across Linux and Mac Hosts with live status and pinning.',
            alt: 'Fibe Hosts on iPhone: machine inventory across Linux and Mac Hosts with Running, Starting, Locked, Provisioning, and Stopped statuses',
          },
          {
            src: '/img/ecosystem/hosts-detail.jpg',
            width: 460,
            height: 1000,
            caption: 'Fibe Hosts on iPhone · Machine virtualization, guest type, and resource details.',
            alt: 'Fibe Hosts on iPhone: a machine with its Host, guest type, virtualization and resources',
          },
        ],
      },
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
    platforms: ['iPhone', 'iPad', 'Mac', 'Android', 'Windows', 'Linux'],
    status: 'Early access',
    tagline: 'Your 24/7 Cloud Agents, everywhere.',
    desc: 'Follow a fix in a live Playground, review diffs, restore file checkpoints, or steer coding Agents from your phone or desktop. Your Agents keep checking Sentry and updating dependencies with your AI subscription or API key, skills, and MCP tools.',
    points: [
      'One-tap server setup, updates over SSH, and opt-in mobile push alerts across workspaces (with per-Agent mutes, optional per-device reply previews, and Home Screen widgets)',
      'Multi-pane desktop workspace on Mac, Windows, and Linux with Review Changes, File Checkpoints, scoped Search, Files & Links, and inline 3D .glb previews & turntable exports',
      'Biometric App Lock plus native editing for account security, GitHub, Teams, Secret Vault, OpenID Connect, and Installation Settings',
    ],
    defaultPlatform: 'linux',
    views: [
      {
        id: 'linux',
        label: 'Linux',
        kind: 'desktop',
        chrome: 'linux',
        windowTitle: 'Fibe Agents — Ubuntu Linux',
        caption: 'Ubuntu Linux · Review Changes diff viewer with inline comments and one-click Add to Draft',
        screens: [
          {
            src: '/img/ecosystem/agents-linux-diff.jpg',
            width: 1440,
            height: 900,
            alt: 'Fibe Agents on Ubuntu Linux showing Review Changes syntax-highlighted diff and inline review comments',
          },
        ],
      },
      {
        id: 'windows',
        label: 'Windows',
        kind: 'desktop',
        chrome: 'windows',
        windowTitle: 'Fibe Agents — Windows 11',
        caption: 'Windows 11 · Saved File Checkpoints and selective per-file restore preview',
        screens: [
          {
            src: '/img/ecosystem/agents-windows-checkpoints.jpg',
            width: 1440,
            height: 900,
            alt: 'Fibe Agents on Windows 11 showing Saved File Checkpoints and selective restore preview',
          },
        ],
      },
      {
        id: 'android',
        label: 'Android',
        kind: 'phones',
        chrome: 'android',
        caption: 'Android · Running Agents across Codex, Claude, and OpenCode alongside selective File Checkpoints',
        screens: [
          {
            src: '/img/ecosystem/agents-android-list.jpg',
            width: 540,
            height: 1200,
            caption: 'Fibe Agents on Android · Running Agents across Codex, Claude, and OpenCode.',
            alt: 'Fibe Agents on Android listing Release Engineer, Docs Reviewer, and Staging Triage Agents',
          },
          {
            src: '/img/ecosystem/agents-android-checkpoints.jpg',
            width: 540,
            height: 1200,
            caption: 'Fibe Agents on Android · Saved File Checkpoints and selective per-file restore.',
            alt: 'Fibe Agents on Android showing Saved File Checkpoints and selective file restore',
          },
        ],
      },
      {
        id: 'iphone',
        label: 'iPhone',
        kind: 'phones',
        chrome: 'iphone',
        caption: 'iPhone · Rich Playground status replies and quick Agent lifecycle controls',
        screens: [
          {
            src: '/img/ecosystem/agents-rich.jpg',
            width: 460,
            height: 1000,
            caption: 'Fibe Agents on iPhone · Playground status table, disk chart, and activity timeline.',
            alt: 'Fibe Agents on iPhone: an Agent answer with a chart, a Playground table, disk usage and an activity timeline',
          },
          {
            src: '/img/ecosystem/agents-manage.jpg',
            width: 460,
            height: 1000,
            caption: 'Fibe Agents on iPhone · Quick actions to configure, restart, stop, or duplicate an Agent.',
            alt: 'Fibe Agents on iPhone: Agent actions to configure, authenticate, restart, stop or duplicate an Agent',
          },
        ],
      },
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
    name: 'fibe-agent-go',
    kind: 'Go + React Agent runtime · Open source (MIT)',
    desc: 'The open-source Go + React runtime behind every Fibe Agent (ghcr.io/fibegg/fibe-agent-go): streaming chat, deliverable reply attachments and inline 3D .glb viewer, code editor, terminal, and file explorer wrapping Claude Code, OpenAI Codex, Gemini, Antigravity, OpenCode, or Pi.',
    links: [
      {label: 'GitHub', href: 'https://github.com/fibegg/fibe-agent-go', primary: true},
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
  {id: 'watch', icon: 'watch', name: 'Apple Watch & Wear OS', desc: 'Check live Playgrounds and steer your 24/7 Cloud Agents right from your wrist.'},
  {id: 'cloud', icon: 'cloud', name: 'Cloud marketplaces', desc: 'One-click self-hosted Fibe Community and Enterprise images on AWS, DigitalOcean, and more—launch and try Fibe in minutes.'},
];

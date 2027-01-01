// Copy and structured data for /security/. Product facts match the live guide.

export const SECURITY_RECORDS = {
  playgrounds: [
    {id: 12, name: 'checkout-qa', env: 'staging'},
    {id: 13, name: 'checkout-main', env: 'demo'},
    {id: 14, name: 'checkout-prod', env: 'production'},
  ],
  hosts: [
    {id: 4, name: 'dev-host-03', env: 'staging'},
    {id: 9, name: 'prod-host-01', env: 'production'},
  ],
};

export const NETWORK_CHOICES = [
  {
    id: 'public',
    label: 'Public HTTPS',
    short: 'Automatic TLS',
    ingress: 'Public HTTPS (automatic TLS)',
    host: 'dev-host-03',
    allowsOutbound: true,
    tone: 'open',
  },
  {
    id: 'auth',
    label: 'Basic Auth',
    short: 'HTTPS + password',
    ingress: 'Public HTTPS · visibility: internal (Basic Auth)',
    host: 'staging-host-01',
    allowsOutbound: true,
    tone: 'balanced',
  },
  {
    id: 'vpc',
    label: 'Private VPC',
    short: 'VPN / SG only',
    ingress: 'Private VPC only (no public IP)',
    host: 'vpc-host-02',
    allowsOutbound: true,
    tone: 'restricted',
  },
  {
    id: 'offline',
    label: 'No egress',
    short: 'Air-gapped',
    ingress: 'Local LAN only · 0 outbound internet',
    host: 'gpu-host-01',
    allowsOutbound: false,
    tone: 'strict',
  },
];

export const SOURCE_CHOICES = [
  {id: 'github', label: 'GitHub & Docker Hub', detail: 'Public cloud Git + container registry', needsInternet: true},
  {id: 'private-git', label: 'Private Git / Gitea', detail: 'GitHub App or self-hosted Gitea + private registry', needsInternet: false},
  {id: 'mirror', label: 'Local mirror', detail: 'Internal Gitea + mirrored local registry', needsInternet: false},
];

export const MODEL_CHOICES = [
  {id: 'cloud', label: 'Cloud subscription', detail: 'Claude, Codex, or Gemini over HTTPS', needsInternet: true},
  {id: 'allowlist', label: 'API allowlist', detail: 'Provider API via egress allowlist only', needsInternet: true},
  {id: 'local', label: 'Local GPU (Ollama)', detail: 'Pi or OpenCode → Ollama on your LAN (0 external bytes)', needsInternet: false},
];

export const SECURITY_PRESETS = [
  {
    id: 'public',
    step: 1,
    label: 'Public & fast',
    kicker: 'Maximum convenience',
    keyLabel: 'Dev Agent · Fast previews',
    network: 'public',
    sources: 'github',
    model: 'cloud',
    scopes: ['playgrounds:read', 'playgrounds:write', 'specs:read', 'hosts:read'],
    granular: {},
    summary: 'Fastest setup: automatic public HTTPS, GitHub cloud, and cloud AI subscriptions—with destructive deletes and Secret Vault still off.',
  },
  {
    id: 'staging',
    step: 2,
    label: 'Protected staging',
    kicker: 'Scoped team review',
    keyLabel: 'Checkout Agent · QA record only',
    network: 'auth',
    sources: 'private-git',
    model: 'cloud',
    scopes: ['playgrounds:read', 'playgrounds:write', 'specs:read', 'hosts:read'],
    granular: {'playgrounds:write': [12], 'hosts:read': [4]},
    summary: 'Everyday team balance: Basic Auth protects preview URLs, while granular_scopes pins restarts strictly to checkout-qa (#12) so checkout-prod (#14) stays untouchable.',
  },
  {
    id: 'vpc',
    step: 3,
    label: 'Private VPC',
    kicker: 'No public IP',
    keyLabel: 'VPC Reviewer · Single Playground',
    network: 'vpc',
    sources: 'private-git',
    model: 'allowlist',
    scopes: ['playgrounds:read', 'playgrounds:write', 'specs:read', 'hosts:read'],
    granular: {'playgrounds:read': [12], 'playgrounds:write': [12], 'hosts:read': [4]},
    summary: 'Private network boundary: Hosts sit behind your VPN and security groups with egress allowlisted to the model API, and the Agent’s API key can read only checkout-qa (#12).',
  },
  {
    id: 'offline',
    step: 4,
    label: 'Air-gapped offline',
    kicker: 'Zero internet egress',
    keyLabel: 'Offline GPU Agent · Read-only #12',
    network: 'offline',
    sources: 'mirror',
    model: 'local',
    scopes: ['playgrounds:read', 'specs:read'],
    granular: {'playgrounds:read': [12]},
    summary: 'Maximum isolation: zero outbound internet access, local Git and image mirrors, local Ollama inference via Pi or OpenCode, and read-only visibility into one Playground.',
  },
];

export const MODES = SECURITY_PRESETS;

export const VPC_POINTS = [
  [
    'Operator-controlled security groups',
    'Lock down ingress, egress, CIDR ranges, and firewall rules directly in your cloud VPC or on-prem network. Fibe connects over SSH and never bypasses your rules.',
  ],
  [
    'Private Git and container registries',
    'Connect GitHub Enterprise Server on a private network, run Enterprise’s built-in managed Gitea, and pull images from your own internal registry.',
  ],
  [
    'Choose who can reach the app',
    'Internal services require Basic Auth by default. Enterprise can use Playground single sign-on. Restrict network access to keep the address off the public internet.',
  ],
];

export const KEY_POINTS = [
  [
    'Per-record, created-resource, and GitHub grants',
    'Grant only the scopes an Agent’s job needs—pinning individual Playgrounds or Hosts, opting in to resources the key creates later, and scoping GitHub App repository tokens per key.',
  ],
  [
    'Locked to one workspace',
    'Every API key belongs to a single Personal or Enterprise Team workspace, cannot widen its access or create new keys, and works with both the REST API and hosted /mcp.',
  ],
  [
    'Expiry, rotation, and revocation',
    'Set an automatic expiration date for short-lived tasks, rotate secrets immediately, or revoke an Agent’s key in one click.',
  ],
];

export const LOCAL_POINTS = [
  [
    'Run local models on your own GPUs',
    'Use Pi (pi.dev) or OpenCode with local model servers such as Ollama or vLLM alongside—or instead of—Claude Code, OpenAI Codex, Gemini, and Antigravity.',
  ],
  [
    'Choose a dedicated Host',
    'Agents have full access to their Host. With This server, that includes the machine running Fibe. Choose a separate Host for workloads that need isolation.',
  ],
  [
    'End-to-end offline operation',
    'Mirror Git repositories, container images and dependencies locally. Point tools at internal services and block outbound internet access on your network.',
  ],
];

export const LAYERS = [
  {
    title: 'Isolated Host runtimes',
    blurb: 'Workloads and coding Agents execute on designated Docker Hosts rather than developer workstations.',
    href: '/concepts/hosts/',
  },
  {
    title: 'Granular Fibe API keys',
    blurb: 'Per-resource scopes, opt-in created-resource grants, per-key GitHub App repository access, expiry, rotation, and workspace boundaries.',
    href: '/advanced/api-keys/',
  },
  {
    title: 'OIDC SSO, 2FA & passkeys',
    blurb: 'OpenID Connect sign-in, custom provider icons, and account linking (plus Enterprise claim and verified email domain Team mappings), TOTP, hardware passkeys, and recent-auth checks.',
    href: '/advanced/security/',
  },
  {
    title: 'Signed inbound webhooks',
    blurb: 'Check the sender’s signature, timestamp and delivery ID before an Agent acts. Use a scoped key to start a Task in Enterprise.',
    href: '/advanced/webhooks/#incoming-webhooks',
  },
  {
    title: 'Playground single sign-on',
    blurb: 'Open internal previews to members and approved work accounts. Preview-only reviewers receive no workspace access.',
    href: '/concepts/playgrounds/#single-sign-on-in-enterprise',
    enterprise: true,
  },
  {
    title: 'Secret Vault & Job ENV',
    blurb: 'Keep runtime credentials out of Compose files and inject them only into authorized Playgrounds and Tasks.',
    href: '/advanced/secrets/',
    enterprise: true,
  },
  {
    title: 'Audit Logs & provider traces',
    blurb: 'Track sign-ins and security events in Audit Logs, and inspect captured raw provider traces in Library.',
    href: '/advanced/audit-log/',
    enterprise: true,
  },
  {
    title: 'Teams & resource quotas',
    blurb: 'Separate infrastructure ownership by Team with role-based access and configurable caps on Hosts, Agents, and keys.',
    href: '/concepts/teams/',
    enterprise: true,
  },
  {
    title: 'Open-source Agent runtime',
    blurb: 'Inspect every line of fibe-agent-go, the fibe CLI, the Go SDK, and fibe-oauth directly on GitHub.',
    href: '/ecosystem/',
  },
];

export const MORE = [
  {
    title: 'Use cases',
    blurb: 'See how solo builders, engineering teams, and security-conscious organizations ship with Fibe.',
    href: '/use-cases/',
    cta: 'See the use cases',
  },
  {
    title: 'Questions',
    blurb: 'Quick answers on self-hosting, offline operation, privacy, and how to get started.',
    href: '/questions/',
    cta: 'Read the answers',
  },
];

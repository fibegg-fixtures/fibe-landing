// Copy and structured data for /security/. Product facts match the live guide.

export const MODES = [
  {
    id: 'offline',
    label: 'Offline',
    host: 'gpu-host-01',
    model: 'OpenCode via local Ollama',
    sources: 'Internal Git and registry',
    network: 'No internet access',
    provider: 'Local model only',
  },
  {
    id: 'vpc',
    label: 'Private VPC',
    host: 'build-host-02',
    model: 'Claude Code',
    sources: 'Private Git and registry',
    network: 'Allowlisted provider endpoints',
    provider: 'Provider allowed',
  },
  {
    id: 'cloud',
    label: 'Public cloud',
    host: 'dev-host-03',
    model: 'OpenAI Codex',
    sources: 'GitHub and Docker Hub',
    network: 'Outbound internet access',
    provider: 'Provider allowed',
  },
];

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
    'Set visibility to internal to require Basic Auth. To keep the address off the public internet, restrict access to the Host on your network.',
  ],
];

export const KEY_POINTS = [
  [
    'Resource-level permissions',
    'Grant only what an Agent’s job requires—such as playgrounds:read and specs:write—while blocking hosts:delete, secrets:manage, and admin wildcards.',
  ],
  [
    'Locked to one workspace',
    'Every API key belongs to a single Personal or Enterprise Team workspace and cannot widen its access or bypass owner checks.',
  ],
  [
    'Expiry, rotation, and revocation',
    'Set an automatic expiration date for short-lived tasks, rotate secrets immediately, or revoke an Agent’s key in one click.',
  ],
];

export const LOCAL_POINTS = [
  [
    'Run local models on your own GPUs',
    'Use OpenCode with local model servers such as Ollama or vLLM alongside—or instead of—Claude Code, OpenAI Codex, Gemini, and Antigravity.',
  ],
  [
    'Choose a dedicated Host',
    'Agents have full access to the Host they run on. Use a dedicated machine and review its files, credentials and network access.',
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
    blurb: 'Per-resource read, write, delete, and manage scopes with expiry, rotation, and workspace boundaries.',
    href: '/advanced/api-keys/',
  },
  {
    title: '2FA, passkeys & session trust',
    blurb: 'Authenticator codes (TOTP), hardware security keys, recovery codes, and recent-auth checks for sensitive actions.',
    href: '/advanced/security/',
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
    blurb: 'Inspect every line of fibe-agent, the fibe CLI, the Go SDK, and fibe-oauth directly on GitHub.',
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

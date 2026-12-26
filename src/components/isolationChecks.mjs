export function isolationChecks({listPg, qaRestart, prodRestart, qaDelete, prodHost, secretsRead}) {
  return [
    {
      id: 'list-pg',
      action: 'List Playgrounds',
      endpoint: 'GET /api/playgrounds',
      status: listPg.label,
      kind: listPg.kind,
      reason: listPg.reason,
    },
    {
      id: 'restart-qa',
      action: 'Restart checkout-qa (#12)',
      endpoint: 'POST /api/playgrounds/12/operations (hard_restart)',
      status: qaRestart.allowed ? '202 Accepted' : '403 Blocked',
      kind: qaRestart.kind,
      reason: qaRestart.reason,
    },
    {
      id: 'restart-prod',
      action: 'Restart checkout-prod (#14)',
      endpoint: 'POST /api/playgrounds/14/operations (hard_restart)',
      status: prodRestart.allowed ? '202 Accepted' : '403 Blocked',
      kind: prodRestart.kind,
      reason: prodRestart.reason,
    },
    {
      id: 'delete-qa',
      action: 'Delete checkout-qa (#12)',
      endpoint: 'DELETE /api/playgrounds/12',
      status: qaDelete.allowed ? '202 Accepted' : '403 Blocked',
      kind: qaDelete.kind,
      reason: qaDelete.reason,
    },
    {
      id: 'host-prod',
      action: 'Inspect prod-host-01 (#9)',
      endpoint: 'GET /api/hosts/9',
      status: prodHost.allowed ? '200 Allowed' : '403 Blocked',
      kind: prodHost.kind,
      reason: prodHost.reason,
    },
    {
      id: 'secrets',
      action: 'Read Secret Vault',
      endpoint: 'GET /api/secrets',
      status: secretsRead.allowed ? '200 Allowed' : '403 Blocked',
      kind: secretsRead.kind,
      reason: secretsRead.reason,
    },
  ];
}

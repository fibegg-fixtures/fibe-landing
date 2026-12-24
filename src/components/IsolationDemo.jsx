import React, {useMemo, useState} from 'react';
import FibeIcon from './FibeIcons';
import MoreLink from './site/MoreLink';
import {
  MODEL_CHOICES,
  NETWORK_CHOICES,
  SECURITY_PRESETS,
  SECURITY_RECORDS,
  SOURCE_CHOICES,
} from '../data/security';
import styles from './IsolationDemo.module.css';

const PLAYGROUND_SCOPES = ['playgrounds:read', 'playgrounds:write', 'playgrounds:delete', 'playgrounds:manage'];
const INFRA_SCOPES = ['hosts:read', 'specs:read', 'secrets:read'];
const ALL_SCOPES = [...PLAYGROUND_SCOPES, ...INFRA_SCOPES];
const GRANULAR_SCOPES = ['playgrounds:write', 'playgrounds:read', 'playgrounds:delete', 'hosts:read'];

const GLYPHS = {
  bridge: 'M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20M2 12h20M12 2c-6 6-6 14 0 20 6-6 6-14 0-20ZM4 6q8 6 16 0M4 18q8-6 16 0',
  key: 'M21 2l-2 2m-7.6 7.6a5.5 5.5 0 1 1-7.8 7.8 5.5 5.5 0 0 1 7.8-7.8Zm0 0L15.5 7.5m0 0 3 3L22 7l-3-3m-3.5 3.5L19 4',
  audit: 'M3 5h14v4M3 11h6M3 17h4M16 11a5 5 0 1 0 0 10 5 5 0 0 0 0-10M16 14v2l2 1',
  chevron: 'M6 9l6 6 6-6',
};

function Glyph({name, className}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d={GLYPHS[name]} />
    </svg>
  );
}

function formatGranularJson(granular) {
  const entries = Object.entries(granular);
  if (entries.length === 0) return '{}';
  const lines = entries.map(([scope, ids]) => `  ${JSON.stringify(scope)}: [${ids.join(', ')}]`);
  return `{\n${lines.join(',\n')}\n}`;
}

function sameStringSet(a, b) {
  if (a.length !== b.length) return false;
  const set = new Set(a);
  return b.every((item) => set.has(item));
}

function sameGranular(a, b) {
  const keysA = Object.keys(a).sort();
  const keysB = Object.keys(b).sort();
  if (!sameStringSet(keysA, keysB)) return false;
  return keysA.every((k) => {
    const arrA = [...(a[k] || [])].sort((x, y) => x - y);
    const arrB = [...(b[k] || [])].sort((x, y) => x - y);
    return arrA.length === arrB.length && arrA.every((v, i) => v === arrB[i]);
  });
}

function AppNavRail() {
  return (
    <div className={styles.appRail} aria-hidden="true">
      <div className={styles.brand}>
        <img src="/img/fibe-enterprise.svg" alt="Fibe" width="26" height="26" className={styles.brandMark} />
        <span className={styles.brandText}>
          <span className={styles.brandWord}>fibe.</span>
          <span className={styles.brandEdition}>Enterprise</span>
        </span>
      </div>

      <div className={styles.railList}>
        <span className={styles.railItem}>
          <Glyph name="bridge" />
          <span>Bridge</span>
        </span>

        <span className={styles.railGroup}>Infrastructure</span>
        <span className={styles.railItem}>
          <FibeIcon name="host" />
          <span>Hosts</span>
        </span>
        <span className={styles.railItem}>
          <FibeIcon name="repositories" />
          <span>Repositories</span>
        </span>
        <span className={styles.railItem}>
          <FibeIcon name="specs" />
          <span>Specs</span>
        </span>
        <span className={styles.railItem}>
          <FibeIcon name="playgrounds" />
          <span>Playgrounds</span>
        </span>

        <span className={styles.railGroup}>Security</span>
        <span className={`${styles.railItem} ${styles.railItemActive}`}>
          <Glyph name="key" />
          <span>API Keys</span>
        </span>
        <span className={styles.railItem}>
          <Glyph name="audit" />
          <span>Audit Logs</span>
        </span>
      </div>

      <div className={styles.railFooter}>
        <div className={styles.railOwner}>
          <span className={styles.railOwnerBadge}>MC</span>
          <span className={styles.railOwnerText}>
            <span className={styles.railOwnerName}>maya</span>
            <span className={styles.railOwnerScope}>Storefront Team</span>
          </span>
        </div>
      </div>
    </div>
  );
}

const DEFAULT_PRESET = SECURITY_PRESETS[1]; // Protected staging (showcases per-record scoping immediately)

export default function IsolationDemo() {
  const [networkId, setNetworkId] = useState(DEFAULT_PRESET.network);
  const [sourceId, setSourceId] = useState(DEFAULT_PRESET.sources);
  const [modelId, setModelId] = useState(DEFAULT_PRESET.model);
  const [scopes, setScopes] = useState(DEFAULT_PRESET.scopes);
  const [granular, setGranular] = useState(DEFAULT_PRESET.granular);
  const [agentAccessible, setAgentAccessible] = useState(true);
  const [activeGranularScope, setActiveGranularScope] = useState('playgrounds:write');

  const network = NETWORK_CHOICES.find((c) => c.id === networkId) || NETWORK_CHOICES[0];
  const source = SOURCE_CHOICES.find((c) => c.id === sourceId) || SOURCE_CHOICES[0];
  const model = MODEL_CHOICES.find((c) => c.id === modelId) || MODEL_CHOICES[0];

  const matchedPreset = useMemo(
    () =>
      SECURITY_PRESETS.find(
        (p) =>
          p.network === networkId &&
          p.sources === sourceId &&
          p.model === modelId &&
          sameStringSet(p.scopes, scopes) &&
          sameGranular(p.granular, granular) &&
          agentAccessible,
      ) || null,
    [networkId, sourceId, modelId, scopes, granular, agentAccessible],
  );

  const applyPreset = (preset) => {
    setNetworkId(preset.network);
    setSourceId(preset.sources);
    setModelId(preset.model);
    setScopes(preset.scopes);
    setGranular(preset.granular);
    setAgentAccessible(true);
    if (preset.scopes.includes('playgrounds:write')) setActiveGranularScope('playgrounds:write');
    else if (preset.scopes.includes('playgrounds:read')) setActiveGranularScope('playgrounds:read');
    else if (preset.scopes.includes('hosts:read')) setActiveGranularScope('hosts:read');
  };

  const toggleScope = (scope) => {
    setScopes((prev) => {
      const has = prev.includes(scope);
      const next = has ? prev.filter((item) => item !== scope) : [...prev, scope];
      if (has) {
        setGranular((g) => {
          if (!Object.hasOwn(g, scope)) return g;
          const copy = {...g};
          delete copy[scope];
          return copy;
        });
      } else if (GRANULAR_SCOPES.includes(scope)) {
        setActiveGranularScope(scope);
      }
      return next;
    });
  };

  const availableGranularScopes = useMemo(() => {
    const active = GRANULAR_SCOPES.filter((s) => {
      if (scopes.includes(s)) return true;
      if (s.startsWith('playgrounds:') && scopes.includes('playgrounds:manage')) return true;
      return false;
    });
    return active;
  }, [scopes]);

  const effectiveGranularTab = availableGranularScopes.includes(activeGranularScope)
    ? activeGranularScope
    : availableGranularScopes[0] || null;

  const recordsForScope = (scope) =>
    scope?.startsWith('hosts:') ? SECURITY_RECORDS.hosts : SECURITY_RECORDS.playgrounds;

  const toggleRecordForScope = (scope, recordId) => {
    const records = recordsForScope(scope);
    setGranular((prev) => {
      // Unrestricted (key absent) means all records are allowed; unchecking one pins the rest.
      const current = Object.hasOwn(prev, scope) ? prev[scope] : records.map((r) => r.id);
      const exists = current.includes(recordId);
      const next = exists ? current.filter((id) => id !== recordId) : [...current, recordId];
      return {...prev, [scope]: next.sort((a, b) => a - b)};
    });
  };

  const resetScopeToAll = (scope) => {
    setGranular((prev) => {
      if (!Object.hasOwn(prev, scope)) return prev;
      const copy = {...prev};
      delete copy[scope];
      return copy;
    });
  };

  const hasScopeAction = (scope) => {
    if (scopes.includes(scope)) return true;
    if (scope.startsWith('playgrounds:') && scopes.includes('playgrounds:manage')) return true;
    return false;
  };

  const checkRecordAccess = (scope, recordId) => {
    if (!agentAccessible) {
      return {allowed: false, kind: 'blocked', reason: 'Key is not marked Available to Agents'};
    }
    if (!hasScopeAction(scope)) {
      return {allowed: false, kind: 'blocked', reason: `Missing ${scope}`};
    }
    if (!Object.hasOwn(granular, scope)) {
      return {allowed: true, kind: 'allowed', reason: `${scope} (all workspace records)`};
    }
    const allowedIds = granular[scope];
    if (allowedIds.includes(recordId)) {
      return {allowed: true, kind: 'allowed', reason: `Pinned in granular_scopes (${scope}: [${allowedIds.join(', ')}])`};
    }
    return {
      allowed: false,
      kind: 'denied-record',
      reason:
        allowedIds.length === 0
          ? `Explicit deny-all (${scope}: [])`
          : `Record #${recordId} not in granular_scopes (${scope}: [${allowedIds.join(', ')}])`,
    };
  };

  const listPlaygroundsCheck = () => {
    if (!agentAccessible) {
      return {allowed: false, kind: 'blocked', label: 'Blocked', reason: 'Key not Available to Agents'};
    }
    if (!hasScopeAction('playgrounds:read')) {
      return {allowed: false, kind: 'blocked', label: '403 Blocked', reason: 'Missing playgrounds:read'};
    }
    if (!Object.hasOwn(granular, 'playgrounds:read')) {
      return {allowed: true, kind: 'allowed', label: '200 (3 records)', reason: 'Sees checkout-qa, checkout-main, checkout-prod'};
    }
    const ids = granular['playgrounds:read'];
    if (ids.length === 0) {
      return {allowed: false, kind: 'denied-record', label: '200 (0 records)', reason: 'Empty list (playgrounds:read: [])'};
    }
    const names = SECURITY_RECORDS.playgrounds.filter((r) => ids.includes(r.id)).map((r) => r.name);
    return {
      allowed: true,
      kind: 'allowed',
      label: `200 (${names.length} ${names.length === 1 ? 'record' : 'records'})`,
      reason: `Filtered strictly to ${names.join(', ')}`,
    };
  };

  const modelBlockedByFirewall = !network.allowsOutbound && model.needsInternet;
  const sourceBlockedByFirewall = !network.allowsOutbound && source.needsInternet;
  const hasFirewallConflict = modelBlockedByFirewall || sourceBlockedByFirewall;
  const zeroExternalEgress = !network.allowsOutbound && !model.needsInternet && !source.needsInternet;

  const listPg = listPlaygroundsCheck();
  const qaRestart = checkRecordAccess('playgrounds:write', 12);
  const prodRestart = checkRecordAccess('playgrounds:write', 14);
  const qaDelete = checkRecordAccess('playgrounds:delete', 12);
  const prodHost = checkRecordAccess('hosts:read', 9);
  const secretsRead = !agentAccessible
    ? {allowed: false, kind: 'blocked', reason: 'Key not Available to Agents'}
    : scopes.includes('secrets:read')
      ? {allowed: true, kind: 'allowed', reason: 'Workspace Secret Vault readable'}
      : {allowed: false, kind: 'blocked', reason: 'Missing secrets:read'};

  const checks = [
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
      status: qaRestart.allowed ? '200 Allowed' : '403 Blocked',
      kind: qaRestart.kind,
      reason: qaRestart.reason,
    },
    {
      id: 'restart-prod',
      action: 'Restart checkout-prod (#14)',
      endpoint: 'POST /api/playgrounds/14/operations (hard_restart)',
      status: prodRestart.allowed ? '200 Allowed' : '403 Blocked',
      kind: prodRestart.kind,
      reason: prodRestart.reason,
    },
    {
      id: 'delete-qa',
      action: 'Delete checkout-qa (#12)',
      endpoint: 'DELETE /api/playgrounds/12',
      status: qaDelete.allowed ? '200 Allowed' : '403 Blocked',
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

  const allowedCount = checks.filter((c) => c.kind === 'allowed').length;
  const granularCount = Object.keys(granular).length;
  const granularJson = formatGranularJson(granular);
  const keyLabel = matchedPreset ? matchedPreset.keyLabel : 'Custom Agent API key';

  const customSummary = matchedPreset
    ? matchedPreset.summary
    : `Custom trade-off: ${network.label} ingress on ${network.host}, ${source.label.toLowerCase()} for builds, ${model.label.toLowerCase()} for inference, and ${
        granularCount > 0 ? `${granularCount} per-record granular ${granularCount === 1 ? 'lock' : 'locks'}` : 'workspace-wide checked scopes'
      }.`;

  return (
    <section className={styles.section} aria-label="Interactive Fibe security workbench">
      <div className={styles.intro}>
        <h2 className={styles.introTitle}>Choose your own security trade-offs</h2>
        <p className={styles.introHint}>
          Slide anywhere from public cloud speed to air-gapped offline—or mix layers independently and pin API keys to individual Playgrounds and Hosts.
        </p>
      </div>

      <div className={styles.shell}>
        <AppNavRail />

        <div className={styles.workspace}>
          {/* Top Spectrum & Independent Mix-and-Match Bar */}
          <div className={styles.spectrumBar}>
            <div className={styles.spectrumTop}>
              <div className={styles.spectrumLegend}>
                <span className={styles.spectrumHeading}>Security spectrum</span>
                <span className={styles.spectrumRange}>Public convenience → Air-gapped offline</span>
              </div>
              <div className={styles.spectrumRight}>
                {!matchedPreset && (
                  <>
                    <span className={styles.customBadge}>Custom mix</span>
                    <button
                      type="button"
                      className={styles.resetBtn}
                      onClick={() => applyPreset(DEFAULT_PRESET)}
                    >
                      Reset
                    </button>
                  </>
                )}
              </div>
            </div>

            <div className={styles.presetRow} role="group" aria-label="Security spectrum presets">
              {SECURITY_PRESETS.map((preset) => {
                const active = matchedPreset?.id === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    data-preset={preset.id}
                    aria-pressed={active}
                    className={`${styles.presetBtn} ${active ? styles.presetBtnActive : ''}`}
                    onClick={() => applyPreset(preset)}
                  >
                    <span className={styles.presetHeader}>
                      <span className={styles.presetLabel}>{preset.label}</span>
                      <span className={styles.presetStep}>{preset.step}/4</span>
                    </span>
                    <span className={styles.presetKicker}>{preset.kicker}</span>
                  </button>
                );
              })}
            </div>

            <div className={styles.mixRow} aria-label="Mix and match security layers">
              <div className={styles.mixGroup}>
                <span className={styles.mixLabel}>Network & ingress</span>
                <div className={styles.mixPills}>
                  {NETWORK_CHOICES.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      data-network={opt.id}
                      aria-pressed={networkId === opt.id}
                      className={`${styles.mixPill} ${networkId === opt.id ? styles.mixPillActive : ''}`}
                      onClick={() => setNetworkId(opt.id)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className={styles.mixGroup}>
                <span className={styles.mixLabel}>Code & images</span>
                <div className={styles.mixPills}>
                  {SOURCE_CHOICES.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      data-source={opt.id}
                      aria-pressed={sourceId === opt.id}
                      className={`${styles.mixPill} ${sourceId === opt.id ? styles.mixPillActive : ''}`}
                      onClick={() => setSourceId(opt.id)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className={styles.mixGroup}>
                <span className={styles.mixLabel}>AI model runtime</span>
                <div className={styles.mixPills}>
                  {MODEL_CHOICES.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      data-model={opt.id}
                      aria-pressed={modelId === opt.id}
                      className={`${styles.mixPill} ${modelId === opt.id ? styles.mixPillActive : ''}`}
                      onClick={() => setModelId(opt.id)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 2-Column Main Workbench */}
          <div className={styles.columns}>
            {/* Left Pane: Real fibe-ui Create API Key + Granular permissions */}
            <div className={styles.keyPane}>
              <div className={styles.paneHead}>
                <div>
                  <h3 className={styles.paneTitle}>Create API Key</h3>
                  <p className={styles.paneSub}>Grant only the access this Agent needs.</p>
                </div>
                <span className={styles.workspacePill}>Storefront Team</span>
              </div>

              <div className={styles.keyMetaRow}>
                <div className={styles.keyLabelWrap}>
                  <span className={styles.keyFieldCaption}>Label</span>
                  <span className={styles.keyLabelVal}>{keyLabel}</span>
                </div>
                <div className={styles.agentSwitchWrap}>
                  <button
                    type="button"
                    id="sec-available-agents"
                    role="switch"
                    aria-checked={agentAccessible}
                    className={`${styles.switchBtn} ${agentAccessible ? styles.switchBtnOn : ''}`}
                    onClick={() => setAgentAccessible((v) => !v)}
                  >
                    <span className={styles.switchThumb} aria-hidden="true" />
                  </button>
                  <label htmlFor="sec-available-agents" className={styles.switchText}>
                    Available to Agents
                  </label>
                </div>
              </div>

              <div className={styles.scopesHead}>
                <p className={styles.scopesTitle}>Scopes</p>
                <div className={styles.scopeQuickBtns}>
                  <button
                    type="button"
                    className={styles.microBtn}
                    onClick={() => {
                      setScopes(ALL_SCOPES);
                      setGranular({});
                    }}
                  >
                    Select all
                  </button>
                  <button
                    type="button"
                    className={styles.microBtn}
                    onClick={() => {
                      setScopes([]);
                      setGranular({});
                    }}
                  >
                    Clear
                  </button>
                </div>
              </div>

              <div className={styles.scopeGroups}>
                <div className={styles.scopeCard}>
                  <p className={styles.scopeGroupName}>Playgrounds</p>
                  <div className={styles.scopeGrid}>
                    {PLAYGROUND_SCOPES.map((scope) => {
                      const checked = scopes.includes(scope);
                      return (
                        <label
                          key={scope}
                          className={`${styles.scopeOption} ${checked ? styles.scopeOptionChecked : ''}`}
                        >
                          <input
                            type="checkbox"
                            className={styles.scopeCheckbox}
                            checked={checked}
                            onChange={() => toggleScope(scope)}
                          />
                          <span>{scope}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div className={styles.scopeCard}>
                  <p className={styles.scopeGroupName}>Hosts, Specs &amp; Secrets</p>
                  <div className={styles.scopeGrid}>
                    {INFRA_SCOPES.map((scope) => {
                      const checked = scopes.includes(scope);
                      return (
                        <label
                          key={scope}
                          className={`${styles.scopeOption} ${checked ? styles.scopeOptionChecked : ''}`}
                        >
                          <input
                            type="checkbox"
                            className={styles.scopeCheckbox}
                            checked={checked}
                            onChange={() => toggleScope(scope)}
                          />
                          <span>{scope}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Real fibe-ui Granular permissions panel */}
              <details className={styles.granularBox} open>
                <summary className={styles.granularSummary}>
                  <span className={styles.granularSummaryLeft}>
                    <Glyph name="chevron" className={styles.granularChevron} />
                    <span>Granular permissions</span>
                  </span>
                  <span className={styles.granularTag}>
                    {granularCount === 0
                      ? 'All records'
                      : `${granularCount} ${granularCount === 1 ? 'scope' : 'scopes'} pinned`}
                  </span>
                </summary>

                <div className={styles.granularBody}>
                  {availableGranularScopes.length === 0 ? (
                    <p className={styles.emptyGranular}>
                      Check a Playground or Host scope above to restrict it to individual records.
                    </p>
                  ) : (
                    <>
                      <div className={styles.granularTabs} role="tablist" aria-label="Restrict scope by record">
                        {availableGranularScopes.map((scope) => {
                          const total = recordsForScope(scope).length;
                          const pinned = Object.hasOwn(granular, scope);
                          const countLabel = pinned ? `${granular[scope].length}/${total}` : 'All';
                          const selected = effectiveGranularTab === scope;
                          return (
                            <button
                              key={scope}
                              type="button"
                              role="tab"
                              aria-selected={selected}
                              data-granular-tab={scope}
                              className={`${styles.granularTab} ${selected ? styles.granularTabActive : ''}`}
                              onClick={() => setActiveGranularScope(scope)}
                            >
                              <span>{scope}</span>
                              <span className={styles.granularTabCount}>({countLabel})</span>
                            </button>
                          );
                        })}
                      </div>

                      {effectiveGranularTab && (
                        <fieldset className={styles.recordFieldset}>
                          <div className={styles.recordHead}>
                            <span className={styles.recordScopeName}>{effectiveGranularTab}</span>
                            {Object.hasOwn(granular, effectiveGranularTab) ? (
                              <button
                                type="button"
                                className={styles.microBtn}
                                onClick={() => resetScopeToAll(effectiveGranularTab)}
                              >
                                Use all resources
                              </button>
                            ) : (
                              <span className={styles.recordStatusNote}>All records allowed — uncheck to restrict</span>
                            )}
                          </div>

                          <div className={styles.recordList}>
                            {recordsForScope(effectiveGranularTab).map((rec) => {
                              const pinnedList = Object.hasOwn(granular, effectiveGranularTab)
                                ? granular[effectiveGranularTab]
                                : null;
                              const checked = pinnedList === null ? true : pinnedList.includes(rec.id);
                              return (
                                <label
                                  key={rec.id}
                                  data-record={`${effectiveGranularTab}:${rec.id}`}
                                  className={`${styles.recordRow} ${pinnedList !== null && checked ? styles.recordRowPinned : ''}`}
                                >
                                  <input
                                    type="checkbox"
                                    className={styles.scopeCheckbox}
                                    checked={checked}
                                    onChange={() => toggleRecordForScope(effectiveGranularTab, rec.id)}
                                  />
                                  <span className={styles.recordName}>{rec.name}</span>
                                  <span className={styles.recordId}>#{rec.id}</span>
                                  <span
                                    className={`${styles.recordEnv} ${rec.env === 'production' ? styles.recordEnvProd : ''}`}
                                  >
                                    {rec.env}
                                  </span>
                                </label>
                              );
                            })}
                          </div>
                        </fieldset>
                      )}

                      <div className={styles.jsonBlock}>
                        <span className={styles.jsonLabel}>Granular scopes JSON</span>
                        <pre className={styles.jsonCode} data-testid="granular-json">
                          <code>{granularJson}</code>
                        </pre>
                      </div>
                    </>
                  )}
                </div>
              </details>
            </div>

            {/* Right Pane: Live Network Path & Per-Record Enforcement Tester */}
            <div className={styles.resultPane}>
              <div className={styles.boundaryCard}>
                <div className={styles.cardTitleRow}>
                  <h3 className={styles.cardTitle}>Live boundary on {network.host}</h3>
                  <span
                    className={`${styles.egressBadge} ${
                      hasFirewallConflict
                        ? styles.egressWarn
                        : zeroExternalEgress
                          ? styles.egressZero
                          : styles.egressAllow
                    }`}
                  >
                    {hasFirewallConflict
                      ? 'Blocked by firewall'
                      : zeroExternalEgress
                        ? '0 external bytes'
                        : model.needsInternet
                          ? 'Cloud model egress'
                          : 'Local model only'}
                  </span>
                </div>

                <div className={styles.pathGrid}>
                  <div className={`${styles.pathNode} ${zeroExternalEgress ? styles.pathNodeLocal : ''}`}>
                    <span className={styles.pathStep}>1. Ingress</span>
                    <span className={styles.pathVal}>{network.label}</span>
                    <span className={styles.pathSub}>{network.short}</span>
                  </div>
                  <div className={`${styles.pathNode} ${sourceBlockedByFirewall ? styles.pathNodeBlocked : ''}`}>
                    <span className={styles.pathStep}>2. Sources</span>
                    <span className={styles.pathVal}>{source.label}</span>
                    <span className={styles.pathSub}>
                      {sourceBlockedByFirewall ? 'Blocked: no internet egress' : source.detail}
                    </span>
                  </div>
                  <div
                    className={`${styles.pathNode} ${
                      modelBlockedByFirewall
                        ? styles.pathNodeBlocked
                        : !model.needsInternet
                          ? styles.pathNodeLocal
                          : ''
                    }`}
                  >
                    <span className={styles.pathStep}>3. Inference</span>
                    <span className={styles.pathVal}>{model.label}</span>
                    <span className={styles.pathSub}>
                      {modelBlockedByFirewall ? 'Blocked by Host firewall' : model.detail}
                    </span>
                  </div>
                </div>

                {hasFirewallConflict ? (
                  <div className={styles.conflictBar} role="status">
                    <span>
                      Your Host firewall blocks outbound internet — Fibe never bypasses it. Switch to local sources &amp; local GPU to run offline.
                    </span>
                    <button
                      type="button"
                      className={styles.conflictFixBtn}
                      onClick={() => {
                        setSourceId('mirror');
                        setModelId('local');
                      }}
                    >
                      Use local stack
                    </button>
                  </div>
                ) : (
                  <p className={styles.summaryText}>{customSummary}</p>
                )}
              </div>

              <div className={styles.checksCard}>
                <div className={styles.cardTitleRow}>
                  <h3 className={styles.cardTitle}>Live API enforcement</h3>
                  <span className={styles.checkCount}>
                    {allowedCount} of {checks.length} allowed
                  </span>
                </div>

                <ul className={styles.checkList}>
                  {checks.map((check) => (
                    <li key={check.id} className={styles.checkRow} data-check={check.id}>
                      <div className={styles.checkMeta}>
                        <span className={styles.checkAction}>{check.action}</span>
                        <code className={styles.checkEndpoint}>{check.endpoint}</code>
                        <span className={styles.checkReason}>{check.reason}</span>
                      </div>
                      <span
                        className={`${styles.checkPill} ${
                          check.kind === 'allowed'
                            ? styles.checkAllowed
                            : check.kind === 'denied-record'
                              ? styles.checkDeniedRecord
                              : styles.checkBlocked
                        }`}
                      >
                        <span className={styles.checkDot} aria-hidden="true" />
                        <span>{check.status}</span>
                      </span>
                    </li>
                  ))}
                </ul>

                <p className={styles.hostWarning}>
                  <strong>Host boundary:</strong> Agents have full access to the Host they run on. Put untrusted or high-security work on a dedicated Host, and scope the Fibe API key to only the records it needs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.foot}>
        <p className={styles.footNote}>
          Scopes and granular record IDs apply within one workspace; owner checks and Host firewalls always apply. Sample workbench — no live keys or Hosts are changed.
        </p>
        <MoreLink to="/advanced/api-keys/">See all API key scopes</MoreLink>
      </div>
    </section>
  );
}

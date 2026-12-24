import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import FibeIcon from './FibeIcons';
import MoreLink from './site/MoreLink';
import {
  BRIDGE_AGENTS,
  CREATE_AGENT_KEYS,
  CREATE_AGENT_PRESETS,
  CREATE_AGENT_PROVIDERS,
} from '../data/cloudAgents';
import styles from './CloudWorkforceDemo.module.css';

const HUE_CLASS = {
  rose: styles.hueRose,
  amber: styles.hueAmber,
  indigo: styles.hueIndigo,
  teal: styles.hueTeal,
  blue: styles.hueBlue,
  orange: styles.hueOrange,
  violet: styles.hueViolet,
};

const GLYPH_PATHS = {
  bridge: 'M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20M2 12h20M12 2c-6 6-6 14 0 20 6-6 6-14 0-20ZM4 6q8 6 16 0M4 18q8-6 16 0',
  library: 'M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20',
  audit: 'M3 5h14v4M3 11h6M3 17h4M16 11a5 5 0 1 0 0 10 5 5 0 0 0 0-10M16 14v2l2 1',
  admin: 'M12 2 4 5v6q0 7 8 11 8-4 8-11V5Z',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm5.2 12.2L20 20',
  close: 'M6 6l12 12M18 6 6 18',
  plus: 'M12 5v14M5 12h14',
  chevron: 'M6 9l6 6 6-6',
  replay: 'M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5',
  copy: 'M9 9h11v11H9zM5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1',
  check: 'M5 13l4 4L19 7',
  brain: 'M9.5 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5.2A3 3 0 0 0 7 17.5V19a1.5 1.5 0 0 0 3 0V4.5c0-.3-.2-.5-.5-.5Zm5 0a3 3 0 0 1 3 3 3 3 0 0 1 2 5.2A3 3 0 0 1 17 17.5V19a1.5 1.5 0 0 1-3 0V4.5c0-.3.2-.5.5-.5Z',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0',
  paperclip: 'M21.4 11.1 12.2 20.3a6 6 0 0 1-8.5-8.5l9.2-9.2a4 4 0 1 1 5.7 5.7l-9.2 9.2a2 2 0 1 1-2.8-2.8l8.5-8.5',
  send: 'M21 3 3 10l8 3 3 8zM11 13 21 3',
  stop: 'M6 6h12v12H6z',
  chat: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
  arrowDown: 'M12 5v14M6 13l6 6 6-6',
  arrowRight: 'M5 12h14M13 5l7 7-7 7',
};

function Glyph({name, className, filled = false}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill={filled ? 'currentColor' : 'none'}
      stroke={filled ? 'none' : 'currentColor'}
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d={GLYPH_PATHS[name]} />
    </svg>
  );
}

function nowTimeLabel() {
  try {
    return new Intl.DateTimeFormat(undefined, {hour: 'numeric', minute: '2-digit'}).format(new Date());
  } catch {
    return 'Just now';
  }
}

function createInitialState(agentList, settled = false) {
  const map = {};
  for (const agent of agentList) {
    const messages = [{kind: 'intro', ...agent.intro}];
    let lastTools = [];
    if (settled) {
      for (const turn of agent.script) {
        messages.push({kind: 'user', id: `${turn.id}-u`, time: turn.user.time, body: turn.user.body});
        messages.push({kind: 'assistant', id: `${turn.id}-a`, ...turn.reply});
        lastTools = turn.tools;
      }
    }
    map[agent.id] = {
      messages,
      completedAuto: settled || agent.script.length === 0,
      thinking: null,
      lastTools,
    };
  }
  return map;
}

function buildCreatedAgent({provider, subscription, keyChoice, preset, existingAgents}) {
  const baseName = preset
    ? preset.name
    : provider.id === 'pi'
      ? 'Pi agent (pi.dev)'
      : `${provider.label} agent`;
  const existingCount = existingAgents.filter((a) => a.name.startsWith(baseName)).length;
  const name = existingCount > 0 ? `${baseName} ${existingCount + 1}` : baseName;
  const id = `created-${provider.id}-${Date.now()}`;
  const authSummary =
    provider.id === 'pi'
      ? 'Provider API key or local endpoint (pi.dev)'
      : provider.id === 'antigravity'
        ? 'Google OAuth'
        : subscription
          ? `${provider.label} subscription (OAuth)`
          : `${provider.label} provider API key`;

  const chips = preset
    ? preset.mcps
    : [
        keyChoice.id === 'none' ? 'custom-mcp (ready to attach)' : 'fibe-mcp',
        `runtime: ${provider.id === 'pi' ? 'pi.dev' : provider.id}`,
        `auth: ${provider.id === 'antigravity' ? 'google-oauth' : provider.id === 'pi' || !subscription ? 'api-key' : 'subscription'}`,
      ];

  const tasks = preset
    ? preset.tasks
    : [
        provider.id === 'pi'
          ? 'Run coding or operations workflows on OpenRouter, Anthropic, OpenAI, or local models via pi.dev'
          : `Run always-on workflows powered by ${provider.label} (${authSummary})`,
        keyChoice.id === 'none'
          ? 'Stay isolated from Fibe infrastructure while calling only the MCP tools you attach'
          : `Inspect Playgrounds and Specs using ${keyChoice.label}`,
      ];

  const time = nowTimeLabel();
  return {
    id,
    label: name,
    name,
    slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    host: 'dev-host',
    provider: provider.id === 'pi' ? 'Pi (pi.dev)' : provider.label,
    model: provider.defaultModel,
    usage: provider.usage,
    hue: provider.hue,
    note: `Created with ${provider.id === 'pi' ? 'Pi (pi.dev)' : provider.label} and ${keyChoice.label}. Sample workspace — no accounts are connected.`,
    intro: {
      id: `${id}-intro`,
      time,
      tokens: '620 in / 195 out',
      lead: `Ready on dev-host — I’m your newly created ${name}, powered by ${provider.id === 'pi' ? 'Pi (pi.dev)' : provider.label} (${authSummary}).`,
      sections: [
        {
          heading: 'Connected MCPs & runtime',
          chips,
        },
        {
          heading: 'Permissions & guardrails',
          facts: [
            ['Granted', keyChoice.granted],
            ['GitHub access', keyChoice.githubAccess],
            ['Blocked', keyChoice.blocked],
          ],
        },
        {
          heading: 'Tasks I can help with',
          bullets: tasks,
        },
        {
          heading: `Last completed task · ${time} (2 s)`,
          summary: `Provisioned isolated workspace on dev-host with ${provider.id === 'pi' ? 'pi.dev' : provider.label} runtime and verified ${keyChoice.label}. Ready for instructions, skills, or additional MCP servers.`,
        },
      ],
    },
    script: [],
    followUps: [
      {
        label: 'Check runtime setup',
        prompt: 'Confirm your provider, model runtime, and active Fibe key scope.',
        thinkingLabel: `Reading ${provider.label} runtime configuration…`,
        tools: [
          {
            name: 'fibe_agents_runtime_status',
            args: `id_or_name="${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}"`,
            durationMs: 62,
            result: `${provider.defaultModel} · ${authSummary}`,
          },
        ],
        reply: {
          tokens: '540 in / 135 out',
          lead: `Running on dev-host with provider ${provider.id === 'pi' ? 'Pi (pi.dev)' : provider.label} (${authSummary}) and key “${keyChoice.label}”.`,
          closing: 'You can attach extra MCP servers, mounted files, or scheduled tasks at any time in Agent settings.',
        },
      },
      {
        label: 'List Playgrounds',
        prompt: 'Which Playgrounds can you see on dev-host?',
        thinkingLabel: 'Checking Fibe API key scope on dev-host…',
        tools: [
          {
            name: 'fibe_resource_list',
            args: 'resource="playground" search="dev-host"',
            durationMs: 78,
            result: keyChoice.id === 'none' ? 'Denied — no Fibe API key attached' : 'checkout-qa, checkout-main running',
            failed: keyChoice.id === 'none',
          },
        ],
        reply: {
          tokens: '490 in / 120 out',
          lead:
            keyChoice.id === 'none'
              ? 'No Fibe API key is attached to this Agent, so Fibe infrastructure stays completely hidden.'
              : 'I can see checkout-qa (feat/checkout) and checkout-main (main) running on dev-host under your selected Fibe API key.',
        },
      },
    ],
  };
}

function plainTextForMessage(msg) {
  if (msg.kind === 'user') return msg.body;
  if (msg.kind === 'intro') {
    const parts = [msg.lead];
    for (const sec of msg.sections) {
      parts.push(sec.heading);
      if (sec.chips) parts.push(sec.chips.join(', '));
      if (sec.facts) parts.push(sec.facts.map(([k, v]) => `${k}: ${v}`).join('\n'));
      if (sec.bullets) parts.push(sec.bullets.map((b) => `- ${b}`).join('\n'));
      if (sec.summary) parts.push(sec.summary);
    }
    return parts.join('\n\n');
  }
  const parts = [msg.lead];
  if (msg.bullets) parts.push(msg.bullets.map((b) => `- ${b}`).join('\n'));
  if (msg.callout) parts.push(`${msg.callout.label}\n${msg.callout.text}`);
  if (msg.code) parts.push(msg.code.snippet);
  if (msg.table) {
    parts.push([msg.table.headers.join(' | '), ...msg.table.rows.map((r) => r.join(' | '))].join('\n'));
  }
  if (msg.closing) parts.push(msg.closing);
  return parts.filter(Boolean).join('\n\n');
}

function CopyButton({text}) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return undefined;
    const t = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(t);
  }, [copied]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      className={styles.copyBtn}
      onClick={handleCopy}
      aria-label={copied ? 'Copied message' : 'Copy message'}
      title={copied ? 'Copied' : 'Copy'}
    >
      <Glyph name={copied ? 'check' : 'copy'} />
      {copied && <span>Copied</span>}
    </button>
  );
}

function UsageMicroPill({usage}) {
  return (
    <span className={styles.usagePill} title={usage.detail}>
      <span className={styles.usageLabel}>{usage.label}</span>
      <span className={styles.usageTrack} aria-hidden="true">
        <span className={styles.usageFill} style={{width: `${usage.percent}%`}} />
      </span>
    </span>
  );
}

function CreateAgentModal({onClose, onCreate}) {
  const [tab, setTab] = useState('create');
  const [providerId, setProviderId] = useState('pi');
  const [subscription, setSubscription] = useState(true);
  const [keyId, setKeyId] = useState(CREATE_AGENT_KEYS[1].id);
  const [refreshed, setRefreshed] = useState(false);

  const selectedProvider =
    CREATE_AGENT_PROVIDERS.find((p) => p.id === providerId) || CREATE_AGENT_PROVIDERS[0];
  const selectedKey = CREATE_AGENT_KEYS.find((k) => k.id === keyId) || CREATE_AGENT_KEYS[0];

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onClose]);

  useEffect(() => {
    if (!refreshed) return undefined;
    const t = setTimeout(() => setRefreshed(false), 1200);
    return () => clearTimeout(t);
  }, [refreshed]);

  const handleChooseProvider = (nextId) => {
    setProviderId(nextId);
    const next = CREATE_AGENT_PROVIDERS.find((p) => p.id === nextId);
    if (next && !next.supportsSubscription) {
      setSubscription(false);
    } else if (next?.supportsSubscription) {
      setSubscription(true);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onCreate({
      provider: selectedProvider,
      subscription: selectedProvider.supportsSubscription ? subscription : false,
      keyChoice: selectedKey,
      preset: null,
    });
  };

  const handleChoosePreset = (preset) => {
    const provider =
      CREATE_AGENT_PROVIDERS.find((p) => p.id === preset.providerId) || CREATE_AGENT_PROVIDERS[0];
    const keyChoice =
      CREATE_AGENT_KEYS.find((k) => k.id === preset.keyId) || CREATE_AGENT_KEYS[0];
    onCreate({
      provider,
      subscription: provider.supportsSubscription,
      keyChoice,
      preset,
    });
  };

  return (
    <div
      className={styles.modalBackdrop}
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={styles.modalCard}
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-agent-modal-title"
      >
        <div className={styles.modalHead}>
          <div>
            <h3 id="create-agent-modal-title" className={styles.modalTitle}>
              Configure Your AI Agent
            </h3>
            <p className={styles.modalDesc}>
              Choose a provider and runtime key, or start from an Agent preset.
            </p>
          </div>
          <button
            type="button"
            className={styles.modalClose}
            onClick={onClose}
            aria-label="Close Create Agent dialog"
          >
            <Glyph name="close" />
          </button>
        </div>

        <div className={styles.segmented} role="tablist" aria-label="Agent creation mode">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'create'}
            className={`${styles.segBtn} ${tab === 'create' ? styles.segBtnActive : ''}`}
            onClick={() => setTab('create')}
          >
            Create Agent
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'presets'}
            className={`${styles.segBtn} ${tab === 'presets' ? styles.segBtnActive : ''}`}
            onClick={() => setTab('presets')}
          >
            Choose an Agent Preset
          </button>
        </div>

        {tab === 'create' ? (
          <form className={styles.modalForm} onSubmit={handleSubmit}>
            <div className={styles.fieldGroup}>
              <p className={styles.fieldLabel}>Provider</p>
              <div className={styles.providerGrid} role="radiogroup" aria-label="Provider">
                {CREATE_AGENT_PROVIDERS.map((p) => {
                  const selected = p.id === providerId;
                  return (
                    <label
                      key={p.id}
                      data-provider={p.id}
                      className={`${styles.providerCard} ${selected ? styles.providerCardSelected : ''}`}
                    >
                      <input
                        type="radio"
                        name="demo-agent-provider"
                        value={p.id}
                        checked={selected}
                        onChange={() => handleChooseProvider(p.id)}
                        className={styles.srRadio}
                      />
                      {p.badge && <span className={styles.providerBadge}>{p.badge}</span>}
                      <span className={styles.providerRadioDot} aria-hidden="true">
                        {selected && <span className={styles.providerRadioInner} />}
                      </span>
                      <span className={`${styles.providerTile} ${HUE_CLASS[p.hue]}`} aria-hidden="true">
                        {p.initial}
                      </span>
                      <span className={styles.providerMeta}>
                        <span className={styles.providerName}>{p.label}</span>
                        <span className={styles.providerDesc}>{p.description}</span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {selectedProvider.supportsSubscription ? (
              <div className={styles.switchRow}>
                <button
                  type="button"
                  id="demo-agent-subscription"
                  role="switch"
                  aria-checked={subscription}
                  className={`${styles.switchBtn} ${subscription ? styles.switchBtnOn : ''}`}
                  onClick={() => setSubscription((prev) => !prev)}
                >
                  <span className={styles.switchThumb} aria-hidden="true" />
                </button>
                <label htmlFor="demo-agent-subscription" className={styles.switchLabel}>
                  Subscription
                </label>
                <span className={styles.switchSub}>
                  {subscription
                    ? 'Uses your existing OAuth subscription'
                    : 'Uses a provider API key instead'}
                </span>
              </div>
            ) : (
              <p className={styles.authNote}>{selectedProvider.authNote}</p>
            )}

            <div className={styles.fieldGroup}>
              <label htmlFor="demo-fibe-api-key" className={styles.fieldLabel}>
                Fibe API key
              </label>
              <div className={styles.keyRow}>
                <select
                  id="demo-fibe-api-key"
                  className={styles.keySelect}
                  value={keyId}
                  onChange={(e) => setKeyId(e.target.value)}
                >
                  {CREATE_AGENT_KEYS.map((key) => (
                    <option key={key.id} value={key.id}>
                      {key.label}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  className={styles.keyRefreshBtn}
                  onClick={() => setRefreshed(true)}
                  aria-label="Refresh Fibe API keys"
                  title={refreshed ? 'Keys refreshed' : 'Refresh API keys'}
                >
                  <Glyph name={refreshed ? 'check' : 'replay'} />
                </button>
              </div>
              <p className={styles.keyScopeHint}>
                Scope: {selectedKey.granted} · GitHub: {selectedKey.githubAccess}
              </p>
            </div>

            <p className={styles.modalHint}>
              You can finish configuring the Agent after creation.
            </p>

            <button type="submit" className={styles.modalSubmit}>
              Create Agent
            </button>
          </form>
        ) : (
          <div className={styles.presetList}>
            {CREATE_AGENT_PRESETS.map((preset) => {
              const prov = CREATE_AGENT_PROVIDERS.find((p) => p.id === preset.providerId);
              return (
                <button
                  key={preset.id}
                  type="button"
                  className={styles.presetCard}
                  onClick={() => handleChoosePreset(preset)}
                >
                  <span className={`${styles.agentAvatar} ${HUE_CLASS[prov?.hue || 'indigo']}`} aria-hidden="true">
                    <FibeIcon name="agents" />
                  </span>
                  <span className={styles.presetBody}>
                    <span className={styles.presetTitleRow}>
                      <span className={styles.presetName}>{preset.name}</span>
                      <span className={styles.presetTag}>
                        {prov?.id === 'pi' ? 'Pi · pi.dev' : prov?.label}
                      </span>
                    </span>
                    <span className={styles.presetDesc}>{preset.description}</span>
                  </span>
                  <Glyph name="arrowRight" className={styles.presetArrow} />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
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

      <div className={styles.railSearch}>
        <Glyph name="search" />
        <span>Search…</span>
        <span className={styles.railKbd}>⌘K</span>
      </div>

      <div className={styles.railList}>
        <span className={`${styles.railItem} ${styles.railItemActive}`}>
          <Glyph name="bridge" />
          <span>Bridge</span>
        </span>
        <span className={styles.railItem}>
          <Glyph name="library" />
          <span>Library</span>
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
        <span className={styles.railItem}>
          <FibeIcon name="tasks" />
          <span>Tasks</span>
        </span>

        <span className={styles.railGroup}>Manage</span>
        <span className={styles.railItem}>
          <Glyph name="audit" />
          <span>Audit Logs</span>
        </span>
        <span className={styles.railItem}>
          <FibeIcon name="teams" />
          <span>Teams</span>
        </span>
        <span className={styles.railItem}>
          <Glyph name="admin" />
          <span>Admin</span>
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

function IntroMessage({msg, model}) {
  return (
    <article className={styles.assistantMsg}>
      <p className={styles.msgLead}>{msg.lead}</p>
      <div className={styles.introSections}>
        {msg.sections.map((section) => (
          <div key={section.heading} className={styles.introBlock}>
            <h4 className={styles.introHeading}>{section.heading}</h4>
            {section.chips && (
              <div className={styles.chipRow}>
                {section.chips.map((chip) => (
                  <code key={chip} className={styles.monoChip}>
                    {chip}
                  </code>
                ))}
              </div>
            )}
            {section.facts && (
              <dl className={styles.factGrid}>
                {section.facts.map(([label, value]) => (
                  <React.Fragment key={label}>
                    <dt className={label === 'Blocked' ? styles.permBlocked : styles.permGranted}>{label}</dt>
                    <dd>{value}</dd>
                  </React.Fragment>
                ))}
              </dl>
            )}
            {section.bullets && (
              <ul className={styles.msgBullets}>
                {section.bullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            {section.summary && <p className={styles.lastTaskBox}>{section.summary}</p>}
          </div>
        ))}
      </div>
      <div className={styles.msgFooter}>
        <div className={styles.msgFooterLeft}>
          <time>{msg.time}</time>
          <span className={styles.msgTokens}>{msg.tokens}</span>
          <CopyButton text={plainTextForMessage(msg)} />
        </div>
        <span className={styles.modelTag}>
          <Glyph name="brain" />
          {model}
        </span>
      </div>
    </article>
  );
}

function AssistantReply({msg, model}) {
  return (
    <article className={`${styles.assistantMsg} ${styles.msgEnter}`}>
      <p className={styles.msgLead}>{msg.lead}</p>
      {msg.bullets && (
        <ul className={styles.msgBullets}>
          {msg.bullets.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
      {msg.table && (
        <div className={styles.tableWrap}>
          <table className={styles.dataTable}>
            <thead>
              <tr>
                {msg.table.headers.map((head) => (
                  <th key={head} scope="col">
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {msg.table.rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, idx) => (
                    <td key={`${row[0]}-${idx}`}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {msg.callout && (
        <div className={styles.draftCallout}>
          <p className={styles.draftLabel}>{msg.callout.label}</p>
          <p className={styles.draftText}>{msg.callout.text}</p>
        </div>
      )}
      {msg.code && (
        <pre className={styles.codeBlock}>
          <code>{msg.code.snippet}</code>
        </pre>
      )}
      {msg.closing && <p className={styles.msgClosing}>{msg.closing}</p>}
      <div className={styles.msgFooter}>
        <div className={styles.msgFooterLeft}>
          <time>{msg.time}</time>
          {msg.tokens && <span className={styles.msgTokens}>{msg.tokens}</span>}
          <CopyButton text={plainTextForMessage(msg)} />
        </div>
        <span className={styles.modelTag}>
          <Glyph name="brain" />
          {model}
        </span>
      </div>
    </article>
  );
}

function UserMessage({msg}) {
  return (
    <div className={`${styles.userRow} ${styles.msgEnter}`}>
      <div className={styles.userBubble}>
        <p className={styles.userBubbleBody}>{msg.body}</p>
        <div className={styles.userFooter}>
          <time>{msg.time}</time>
          <CopyButton text={msg.body} />
        </div>
      </div>
      <span className={styles.userAvatar} aria-hidden="true">
        <Glyph name="user" />
      </span>
    </div>
  );
}

function buildCustomReply(agent, question) {
  const lower = question.toLowerCase();
  const matchedFollowUp = agent.followUps.find(
    (item) =>
      lower.includes(item.label.toLowerCase().split(' ')[0]) ||
      item.prompt.toLowerCase().includes(lower.slice(0, 16)),
  );
  if (matchedFollowUp) {
    return {
      thinkingLabel: matchedFollowUp.thinkingLabel,
      tools: matchedFollowUp.tools,
      reply: {
        ...matchedFollowUp.reply,
        time: nowTimeLabel(),
      },
    };
  }
  const mcps = agent.intro.sections[0].chips.slice(0, 3);
  const blocked =
    agent.intro.sections[1].facts.find(([k]) => k === 'Blocked')?.[1] ||
    'write operations remain gated';
  return {
    thinkingLabel: `Checking ${mcps[0]} and workspace context…`,
    tools: [
      {
        name: mcps[0].replace(/-mcp.*/, '.query').replace(/^[^:]+:\s*/, ''),
        args: `prompt="${question.slice(0, 42)}${question.length > 42 ? '…' : ''}"`,
        durationMs: 118,
        result: 'Sample workspace context loaded',
      },
    ],
    reply: {
      time: nowTimeLabel(),
      tokens: '840 in / 140 out',
      lead: `On your self-hosted ${agent.host}, I’d answer “${question}” using ${mcps.join(', ')} while respecting your scope guardrail (${blocked}).`,
      closing:
        'This preview runs on sample data with no external accounts connected — try one of the quick actions below or click another Agent on the left.',
    },
  };
}

export default function CloudWorkforceDemo({mode = 'inline', onClose}) {
  const isDialog = mode === 'dialog';
  const [agents, setAgents] = useState(BRIDGE_AGENTS);
  const [activeId, setActiveId] = useState(BRIDGE_AGENTS[0].id);
  const [searchQuery, setSearchQuery] = useState('');
  const [draft, setDraft] = useState('');
  const [conversations, setConversations] = useState(() => createInitialState(BRIDGE_AGENTS, false));
  const [createOpen, setCreateOpen] = useState(false);
  const [inView, setInView] = useState(isDialog);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [workingSec, setWorkingSec] = useState(0);
  const [showJumpBtn, setShowJumpBtn] = useState(false);

  const rootRef = useRef(null);
  const scrollRef = useRef(null);
  const userScrolledUpRef = useRef(false);
  const timersRef = useRef([]);
  const runGenRef = useRef(0);
  const activeIdRef = useRef(activeId);
  activeIdRef.current = activeId;

  const activeAgent = useMemo(
    () => agents.find((a) => a.id === activeId) || agents[0],
    [agents, activeId],
  );
  const activeConv = conversations[activeAgent.id] || {
    messages: [{kind: 'intro', ...activeAgent.intro}],
    completedAuto: true,
    thinking: null,
    lastTools: [],
  };
  const isWorking = Boolean(activeConv.thinking);

  const filteredAgents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return agents;
    return agents.filter((a) => {
      const hay = [
        a.name,
        a.label,
        a.provider,
        a.host,
        ...(a.intro.sections[0]?.chips || []),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [agents, searchQuery]);

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) clearTimeout(id);
    timersRef.current = [];
  }, []);

  const schedule = useCallback((fn, ms) => {
    const id = setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  // Keep Escape closing only the inner Create Agent modal when rendered inside DemoDialog.
  useEffect(() => {
    if (!createOpen) return undefined;
    const dialog = rootRef.current?.closest('dialog');
    if (!dialog) return undefined;
    const cancel = (e) => {
      e.preventDefault();
      setCreateOpen(false);
    };
    dialog.addEventListener('cancel', cancel);
    return () => dialog.removeEventListener('cancel', cancel);
  }, [createOpen]);

  // Detect reduced motion preference and observe viewport entry when inline.
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setReducedMotion(true);
      setConversations(createInitialState(BRIDGE_AGENTS, true));
      setInView(true);
      return undefined;
    }

    if (isDialog) {
      setInView(true);
      return undefined;
    }

    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return undefined;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          obs.disconnect();
        }
      },
      {threshold: 0.15},
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [isDialog]);

  // Live elapsed timer for the fibe-agent-go "Agent is working · 0:0X" composer strip.
  useEffect(() => {
    if (!isWorking) {
      setWorkingSec(0);
      return undefined;
    }
    setWorkingSec(1);
    const id = setInterval(() => setWorkingSec((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [isWorking]);

  // Run scripted live-history playback for an agent.
  const startLiveHistory = useCallback(
    (agent, fromScratch = false) => {
      clearTimers();
      const gen = ++runGenRef.current;
      userScrolledUpRef.current = false;
      setShowJumpBtn(false);

      if (fromScratch) {
        setConversations((prev) => ({
          ...prev,
          [agent.id]: {
            messages: [{kind: 'intro', ...agent.intro}],
            completedAuto: agent.script.length === 0,
            thinking: null,
            lastTools: [],
          },
        }));
      }

      const [turn1, turn2] = agent.script;
      if (!turn1) return;

      schedule(() => {
        if (runGenRef.current !== gen) return;
        setConversations((prev) => {
          const curr = prev[agent.id];
          if (!curr || curr.completedAuto) return prev;
          return {
            ...prev,
            [agent.id]: {
              ...curr,
              messages: [...curr.messages, {kind: 'user', id: `${turn1.id}-u`, time: turn1.user.time, body: turn1.user.body}],
            },
          };
        });
      }, 950);

      schedule(() => {
        if (runGenRef.current !== gen) return;
        setConversations((prev) => {
          const curr = prev[agent.id];
          if (!curr || curr.completedAuto) return prev;
          return {
            ...prev,
            [agent.id]: {
              ...curr,
              thinking: {label: turn1.thinkingLabel, tools: turn1.tools},
            },
          };
        });
      }, 1250);

      schedule(() => {
        if (runGenRef.current !== gen) return;
        setConversations((prev) => {
          const curr = prev[agent.id];
          if (!curr || curr.completedAuto) return prev;
          return {
            ...prev,
            [agent.id]: {
              ...curr,
              messages: [...curr.messages, {kind: 'assistant', id: `${turn1.id}-a`, ...turn1.reply}],
              thinking: null,
              lastTools: turn1.tools,
              completedAuto: !turn2,
            },
          };
        });
      }, 2950);

      if (!turn2) return;

      schedule(() => {
        if (runGenRef.current !== gen) return;
        setConversations((prev) => {
          const curr = prev[agent.id];
          if (!curr || curr.completedAuto) return prev;
          return {
            ...prev,
            [agent.id]: {
              ...curr,
              messages: [...curr.messages, {kind: 'user', id: `${turn2.id}-u`, time: turn2.user.time, body: turn2.user.body}],
            },
          };
        });
      }, 4200);

      schedule(() => {
        if (runGenRef.current !== gen) return;
        setConversations((prev) => {
          const curr = prev[agent.id];
          if (!curr || curr.completedAuto) return prev;
          return {
            ...prev,
            [agent.id]: {
              ...curr,
              thinking: {label: turn2.thinkingLabel, tools: turn2.tools},
            },
          };
        });
      }, 4500);

      schedule(() => {
        if (runGenRef.current !== gen) return;
        setConversations((prev) => {
          const curr = prev[agent.id];
          if (!curr || curr.completedAuto) return prev;
          return {
            ...prev,
            [agent.id]: {
              ...curr,
              messages: [...curr.messages, {kind: 'assistant', id: `${turn2.id}-a`, ...turn2.reply}],
              thinking: null,
              lastTools: turn2.tools,
              completedAuto: true,
            },
          };
        });
      }, 6100);
    },
    [clearTimers, schedule],
  );

  // Trigger live playback once visible or when switching to an unplayed Agent.
  useEffect(() => {
    if (!inView || reducedMotion) return undefined;
    const conv = conversations[activeAgent.id];
    if (conv && !conv.completedAuto && !conv.thinking && conv.messages.length === 1 && activeAgent.script.length > 0) {
      startLiveHistory(activeAgent, false);
    }
    return undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, activeAgent.id, reducedMotion]);

  useEffect(() => () => clearTimers(), [clearTimers]);

  // Smooth internal scroll inside message list without touching outer window scroll.
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    if (activeConv.messages.length <= 1 && !activeConv.thinking) {
      el.scrollTop = 0;
      return;
    }
    if (!userScrolledUpRef.current) {
      el.scrollTo({top: el.scrollHeight, behavior: reducedMotion ? 'auto' : 'smooth'});
      setShowJumpBtn(false);
    } else {
      setShowJumpBtn(true);
    }
  }, [activeConv.messages.length, activeConv.thinking, activeAgent.id, reducedMotion]);

  const handleMessagesScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const distance = el.scrollHeight - el.scrollTop - el.clientHeight;
    const nearBottom = distance < 56;
    userScrolledUpRef.current = !nearBottom;
    if (nearBottom) setShowJumpBtn(false);
  };

  const jumpToLatest = () => {
    const el = scrollRef.current;
    if (!el) return;
    userScrolledUpRef.current = false;
    setShowJumpBtn(false);
    el.scrollTo({top: el.scrollHeight, behavior: reducedMotion ? 'auto' : 'smooth'});
  };

  const selectAgent = (nextId) => {
    if (nextId === activeId) return;
    clearTimers();
    runGenRef.current += 1;
    setConversations((prev) => {
      const leaving = prev[activeId];
      if (!leaving?.thinking) return prev;
      return {
        ...prev,
        [activeId]: {...leaving, thinking: null},
      };
    });
    userScrolledUpRef.current = false;
    setShowJumpBtn(false);
    setDraft('');
    setActiveId(nextId);
    setInView(true);
  };

  const handleResetDemo = () => {
    clearTimers();
    runGenRef.current += 1;
    setCreateOpen(false);
    setSearchQuery('');
    setDraft('');
    setAgents(BRIDGE_AGENTS);
    setActiveId(BRIDGE_AGENTS[0].id);
    setConversations(createInitialState(BRIDGE_AGENTS, reducedMotion));
    userScrolledUpRef.current = false;
    setShowJumpBtn(false);
    if (!reducedMotion) {
      startLiveHistory(BRIDGE_AGENTS[0], true);
    }
  };

  const handleReplay = () => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
    startLiveHistory(activeAgent, true);
  };

  const handleStopWorking = () => {
    clearTimers();
    runGenRef.current += 1;
    setConversations((prev) => ({
      ...prev,
      [activeAgent.id]: {
        ...prev[activeAgent.id],
        thinking: null,
        completedAuto: true,
      },
    }));
  };

  const handleCreateAgent = (config) => {
    clearTimers();
    runGenRef.current += 1;
    const nextAgent = buildCreatedAgent({...config, existingAgents: agents});
    setAgents((prev) => [...prev, nextAgent]);
    setConversations((prev) => ({
      ...prev,
      [activeId]: prev[activeId]?.thinking ? {...prev[activeId], thinking: null} : prev[activeId],
      [nextAgent.id]: {
        messages: [{kind: 'intro', ...nextAgent.intro}],
        completedAuto: true,
        thinking: null,
        lastTools: [],
      },
    }));
    setSearchQuery('');
    setDraft('');
    setCreateOpen(false);
    setActiveId(nextAgent.id);
    userScrolledUpRef.current = false;
    setShowJumpBtn(false);
  };

  const sendInteractiveTurn = (promptText, preset) => {
    const trimmed = promptText.trim();
    if (!trimmed) return;
    clearTimers();
    const gen = ++runGenRef.current;
    const agent = activeAgent;
    const custom = preset
      ? {thinkingLabel: preset.thinkingLabel, tools: preset.tools, reply: {...preset.reply, time: nowTimeLabel()}}
      : buildCustomReply(agent, trimmed);

    userScrolledUpRef.current = false;
    setShowJumpBtn(false);
    const userMsgId = `u-${Date.now()}`;
    const replyMsgId = `a-${Date.now()}`;

    setConversations((prev) => {
      const curr = prev[agent.id];
      return {
        ...prev,
        [agent.id]: {
          ...curr,
          completedAuto: true,
          messages: reducedMotion
            ? [
                ...curr.messages,
                {kind: 'user', id: userMsgId, time: nowTimeLabel(), body: trimmed},
                {kind: 'assistant', id: replyMsgId, ...custom.reply},
              ]
            : [...curr.messages, {kind: 'user', id: userMsgId, time: nowTimeLabel(), body: trimmed}],
          thinking: reducedMotion ? null : {label: custom.thinkingLabel, tools: custom.tools},
          ...(reducedMotion ? {lastTools: custom.tools} : {}),
        },
      };
    });

    if (reducedMotion) return;

    schedule(() => {
      if (runGenRef.current !== gen || activeIdRef.current !== agent.id) return;
      setConversations((prev) => {
        const curr = prev[agent.id];
        return {
          ...prev,
          [agent.id]: {
            ...curr,
            messages: [...curr.messages, {kind: 'assistant', id: replyMsgId, ...custom.reply}],
            thinking: null,
            lastTools: custom.tools,
          },
        };
      });
    }, 1350);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!draft.trim() || isWorking) return;
    const text = draft;
    setDraft('');
    sendInteractiveTurn(text, null);
  };

  const handleComposerKeyDown = (e) => {
    if (e.nativeEvent.isComposing || e.keyCode === 229) return;
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (!draft.trim() || isWorking) return;
      const text = draft;
      setDraft('');
      sendInteractiveTurn(text, null);
    }
  };

  const handleSidebarKeyDown = (e, idx) => {
    if (!filteredAgents.length) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const delta = e.key === 'ArrowDown' ? 1 : -1;
      const next = (idx + delta + filteredAgents.length) % filteredAgents.length;
      selectAgent(filteredAgents[next].id);
      const list = e.currentTarget.parentElement;
      list?.querySelectorAll('button[data-agent-tab]')?.[next]?.focus();
    }
  };

  const progressTools = activeConv.thinking?.tools || activeConv.lastTools || [];
  const failedTools = progressTools.filter((t) => t.failed).length;
  const elapsedFormatted = `0:${String(workingSec).padStart(2, '0')}`;

  const bridgeShell = (
    <div className={`${styles.shell} ${isDialog ? styles.shellDialog : ''}`}>
      <AppNavRail />

      <div className={styles.workspace}>
        {/* Desktop Bridge Agents Sidebar */}
        <aside className={styles.sidebar} aria-label="Bridge Agents">
          <div className={styles.sidebarHead}>
            <h3 className={styles.sidebarTitle}>Agents</h3>
            <span className={styles.sidebarCount} aria-label={`${filteredAgents.length} Agents`}>
              {filteredAgents.length}
            </span>
          </div>

          <div className={styles.searchWrap}>
            <Glyph name="search" className={styles.searchIcon} />
            <input
              type="search"
              className={styles.searchInput}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Agents"
              aria-label="Search Agents"
            />
            {searchQuery && (
              <button
                type="button"
                className={styles.searchClear}
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                <Glyph name="close" />
              </button>
            )}
          </div>

          <div className={styles.agentList} role="tablist" aria-label="Cloud Agents" aria-orientation="vertical">
            {filteredAgents.length === 0 ? (
              <p className={styles.noMatch}>No Agents match “{searchQuery}”.</p>
            ) : (
              filteredAgents.map((agent, idx) => {
                const selected = agent.id === activeAgent.id;
                const agentWorking = Boolean(conversations[agent.id]?.thinking);
                return (
                  <button
                    key={agent.id}
                    type="button"
                    role="tab"
                    id={`bridge-tab-${agent.id}`}
                    aria-selected={selected}
                    aria-controls={`bridge-panel-${agent.id}`}
                    data-agent-tab={agent.id}
                    className={`${styles.agentTab} ${selected ? styles.agentTabActive : ''}`}
                    onClick={() => selectAgent(agent.id)}
                    onKeyDown={(e) => handleSidebarKeyDown(e, idx)}
                  >
                    <span
                      className={`${styles.agentAvatar} ${HUE_CLASS[agent.hue] || styles.hueIndigo} ${agentWorking ? styles.avatarWorking : ''}`}
                      aria-hidden="true"
                    >
                      <FibeIcon name="agents" />
                    </span>
                    <span className={styles.agentInfo}>
                      <span className={styles.agentName}>{agent.name}</span>
                      <span className={styles.agentStatusRow}>
                        <span
                          className={`${styles.statusDot} ${agentWorking ? styles.statusDotWorking : ''}`}
                          aria-hidden="true"
                        />
                        <span className={agentWorking ? styles.statusTextWorking : undefined}>
                          {agentWorking ? 'Working…' : 'Running'}
                        </span>
                      </span>
                    </span>
                    <UsageMicroPill usage={agent.usage} />
                  </button>
                );
              })
            )}
          </div>

          <div className={styles.sidebarFoot}>
            <button
              type="button"
              className={styles.createBtn}
              onClick={() => setCreateOpen(true)}
            >
              <Glyph name="plus" />
              <span>Create Agent</span>
            </button>
          </div>
        </aside>

        {/* Mobile Agent Switcher Strip */}
        <div className={styles.mobileStrip} role="tablist" aria-label="Switch Cloud Agent">
          {agents.map((agent) => {
            const selected = agent.id === activeAgent.id;
            return (
              <button
                key={agent.id}
                type="button"
                role="tab"
                aria-selected={selected}
                className={`${styles.mobileChip} ${selected ? styles.mobileChipActive : ''}`}
                onClick={() => selectAgent(agent.id)}
              >
                <span className={`${styles.mobileAvatar} ${HUE_CLASS[agent.hue] || styles.hueIndigo}`} aria-hidden="true">
                  <FibeIcon name="agents" />
                </span>
                <span>{agent.name}</span>
              </button>
            );
          })}
          <button
            type="button"
            className={`${styles.mobileChip} ${styles.mobileChipCreate}`}
            onClick={() => setCreateOpen(true)}
          >
            <Glyph name="plus" />
            <span>Create Agent</span>
          </button>
        </div>

        {/* Right Bridge Chat Pane */}
        <div
          className={styles.chatPane}
          role="tabpanel"
          id={`bridge-panel-${activeAgent.id}`}
          aria-labelledby={`bridge-tab-${activeAgent.id}`}
        >
          <header className={styles.chatHeader}>
            <div className={styles.chatHeaderLeft}>
              <span className={`${styles.chatHeaderIcon} ${HUE_CLASS[activeAgent.hue] || styles.hueIndigo}`} aria-hidden="true">
                <Glyph name="chat" />
              </span>
              <div className={styles.chatHeaderMeta}>
                <div className={styles.chatTitleRow}>
                  <span className={styles.chatAgentName}>{activeAgent.name}</span>
                  <span className={styles.chatModelSep} aria-hidden="true">·</span>
                  <span className={styles.chatModel}>{activeAgent.model}</span>
                </div>
                <div className={`${styles.chatSubline} ${isWorking ? styles.chatSublineWorking : ''}`}>
                  <span>{isWorking ? 'Thinking…' : `Connected · ${activeAgent.host}`}</span>
                </div>
              </div>
            </div>

            <div className={styles.chatHeaderRight}>
              <span className={styles.headerProviderPill} title={activeAgent.usage.detail}>
                <span>{activeAgent.provider}</span>
                <span className={styles.headerProviderPct}>{activeAgent.usage.label}</span>
              </span>
              {activeAgent.script.length > 0 && (
                <button
                  type="button"
                  className={styles.replayBtn}
                  onClick={handleReplay}
                  aria-label={`Replay ${activeAgent.name} conversation`}
                  title="Replay live history"
                >
                  <Glyph name="replay" />
                  <span>Replay</span>
                </button>
              )}
            </div>
          </header>

          {progressTools.length > 0 && (
            <details className={styles.progressBar}>
              <summary className={styles.progressSummary}>
                <Glyph name="chevron" className={styles.progressChevron} />
                <span className={styles.progressTitle}>
                  {isWorking ? 'Running tools' : 'Tools'}
                </span>
                <span className={styles.progressLiveText}>
                  {progressTools.map((t) => t.name).join(' · ')}
                </span>
                {failedTools > 0 && (
                  <span className={styles.progressFailBadge}>1 blocked</span>
                )}
                <span className={styles.progressCount}>
                  {progressTools.length} {progressTools.length === 1 ? 'call' : 'calls'}
                </span>
              </summary>
              <div className={styles.progressBody}>
                <ul className={styles.toolTraceList}>
                  {progressTools.map((tool) => (
                    <li key={`${tool.name}-${tool.args}`} className={styles.toolTraceItem}>
                      <span className={styles.toolName}>
                        {tool.subAgent ? `sub-agent · ${tool.name}` : tool.name}
                      </span>
                      <span className={styles.toolArgs}>{tool.args}</span>
                      <span className={tool.failed ? styles.toolResultFailed : styles.toolResult}>
                        → {tool.result}
                      </span>
                      <span className={styles.toolDuration}>{tool.durationMs} ms</span>
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          )}

          <div className={styles.messagesWrap}>
            <div
              ref={scrollRef}
              className={styles.messages}
              role="log"
              aria-label={`${activeAgent.name} conversation history`}
              aria-live="polite"
              aria-relevant="additions"
              tabIndex={0}
              onScroll={handleMessagesScroll}
            >
              {activeConv.messages.map((msg) => {
                if (msg.kind === 'intro') {
                  return <IntroMessage key={msg.id} msg={msg} model={activeAgent.model} />;
                }
                if (msg.kind === 'user') {
                  return <UserMessage key={msg.id} msg={msg} />;
                }
                return <AssistantReply key={msg.id} msg={msg} model={activeAgent.model} />;
              })}

              {activeConv.thinking && (
                <div className={`${styles.thinkingRow} ${styles.msgEnter}`} role="status">
                  <div className={styles.thinkingTop}>
                    <span className={styles.thinkingDots} aria-hidden="true">
                      <span className={styles.thinkingDot} />
                      <span className={`${styles.thinkingDot} ${styles.thinkingDot2}`} />
                      <span className={`${styles.thinkingDot} ${styles.thinkingDot3}`} />
                    </span>
                    <span className={styles.thinkingText}>
                      Thinking… {activeConv.thinking.label}
                    </span>
                  </div>
                  <div className={styles.thinkingTools}>
                    {activeConv.thinking.tools.map((tool) => (
                      <code key={tool.name} className={styles.thinkingToolChip}>
                        {tool.subAgent ? `sub-agent: ${tool.name}` : tool.name}
                      </code>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {showJumpBtn && (
              <button type="button" className={styles.jumpLatest} onClick={jumpToLatest}>
                <Glyph name="arrowDown" />
                <span>Latest message</span>
              </button>
            )}
          </div>

          <div className={styles.composerArea}>
            <div className={styles.followUps} role="group" aria-label={`Ask ${activeAgent.name}`}>
              <span className={styles.followUpLabel}>Try asking:</span>
              {activeAgent.followUps.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  className={styles.followUpBtn}
                  onClick={() => sendInteractiveTurn(item.prompt, item)}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className={`${styles.composerCard} ${isWorking ? styles.composerCardWorking : ''}`}>
              {isWorking && (
                <div className={styles.workingBar}>
                  <span className={styles.workingDotWrap} aria-hidden="true">
                    <span className={styles.workingDotPing} />
                    <span className={styles.workingDotCore} />
                  </span>
                  <span>Agent is working</span>
                  <span className={styles.workingElapsed}>{elapsedFormatted}</span>
                  <span className={styles.workingHint}>Using {activeAgent.provider} on {activeAgent.host}</span>
                </div>
              )}
              <form className={styles.composerForm} onSubmit={handleSubmit}>
                <span className={styles.attachIcon} aria-hidden="true">
                  <Glyph name="paperclip" />
                </span>
                <input
                  type="text"
                  className={styles.composerInput}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={handleComposerKeyDown}
                  placeholder={`Talk to ${activeAgent.name}…`}
                  aria-label={`Message ${activeAgent.name}`}
                  autoComplete="off"
                  maxLength={240}
                />
                {isWorking ? (
                  <button
                    type="button"
                    className={styles.stopBtn}
                    onClick={handleStopWorking}
                    aria-label="Stop response"
                    title="Stop"
                  >
                    <Glyph name="stop" filled />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className={styles.sendBtn}
                    disabled={!draft.trim()}
                    aria-label="Send message"
                    title="Send"
                  >
                    <Glyph name="send" />
                  </button>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>

      {createOpen && (
        <CreateAgentModal
          onClose={() => setCreateOpen(false)}
          onCreate={handleCreateAgent}
        />
      )}
    </div>
  );

  if (isDialog) {
    return (
      <div ref={rootRef} className={styles.dialogRoot} aria-label="Interactive Fibe Bridge preview">
        <div className={styles.dialogBar}>
          <span className={styles.dialogBarBrand}>Cloud Agents · Bridge demo</span>
          <span className={styles.dialogBarHint}>Sample workspace · No external accounts connected</span>
          <div className={styles.dialogBarActions}>
            <button
              type="button"
              className={styles.dialogBarBtn}
              onClick={handleResetDemo}
              aria-label="Reset demo"
              title="Reset demo"
            >
              <Glyph name="replay" />
              <span>Reset</span>
            </button>
            <button
              type="button"
              className={`${styles.dialogBarBtn} ${styles.dialogCloseBtn}`}
              onClick={onClose}
              aria-label="Close demo"
              title="Close demo"
            >
              <Glyph name="close" />
            </button>
          </div>
        </div>
        {bridgeShell}
      </div>
    );
  }

  return (
    <section ref={rootRef} className={styles.section} aria-label="Interactive Fibe Bridge preview">
      <div className={styles.intro}>
        <h2 className={styles.introTitle}>Inside Bridge: five always-on Cloud Agents</h2>
        <p className={styles.introHint}>
          Click any Agent to inspect its MCP tools, permission boundaries, last completed task, and live conversation history.
        </p>
      </div>

      {bridgeShell}

      <div className={styles.foot}>
        <p className={styles.footNote}>
          {activeAgent.note} Sample workspace — no external accounts are connected.
        </p>
        <MoreLink to="/getting-started/cloud-agents/">Set up a cloud Agent</MoreLink>
      </div>
    </section>
  );
}

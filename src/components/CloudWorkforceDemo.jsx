import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import Link from '@docusaurus/Link';
import FibeIcon from './FibeIcons';
import MoreLink from './site/MoreLink';
import {BRIDGE_AGENTS} from '../data/cloudAgents';
import styles from './CloudWorkforceDemo.module.css';

const HUE_CLASS = {
  rose: styles.hueRose,
  amber: styles.hueAmber,
  indigo: styles.hueIndigo,
  teal: styles.hueTeal,
  blue: styles.hueBlue,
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

function createInitialState(settled = false) {
  const map = {};
  for (const agent of BRIDGE_AGENTS) {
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
      completedAuto: settled,
      thinking: null,
      lastTools,
    };
  }
  return map;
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
  const blocked = agent.intro.sections[1].facts.find(([k]) => k === 'Blocked')?.[1] || 'write operations remain gated';
  return {
    thinkingLabel: `Checking ${mcps[0]} and workspace context…`,
    tools: [
      {
        name: mcps[0].replace(/-mcp.*/, '.query'),
        args: `prompt="${question.slice(0, 42)}${question.length > 42 ? '…' : ''}"`,
        durationMs: 118,
        result: 'Sample workspace context loaded',
      },
    ],
    reply: {
      time: nowTimeLabel(),
      tokens: '840 in / 140 out',
      lead: `On your self-hosted ${agent.host}, I’d answer “${question}” using ${mcps.join(', ')} while respecting your scope guardrail (${blocked}).`,
      closing: 'This preview runs on sample data with no external accounts connected — try one of the quick actions below or click another Agent on the left.',
    },
  };
}

export default function CloudWorkforceDemo() {
  const [activeId, setActiveId] = useState(BRIDGE_AGENTS[0].id);
  const [searchQuery, setSearchQuery] = useState('');
  const [draft, setDraft] = useState('');
  const [conversations, setConversations] = useState(() => createInitialState(false));
  const [inView, setInView] = useState(false);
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
    () => BRIDGE_AGENTS.find((a) => a.id === activeId) || BRIDGE_AGENTS[0],
    [activeId],
  );
  const activeConv = conversations[activeAgent.id];
  const isWorking = Boolean(activeConv.thinking);

  const filteredAgents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return BRIDGE_AGENTS;
    return BRIDGE_AGENTS.filter((a) => {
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
  }, [searchQuery]);

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) clearTimeout(id);
    timersRef.current = [];
  }, []);

  const schedule = useCallback((fn, ms) => {
    const id = setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  // Detect reduced motion preference and observe viewport entry before auto-playing live history.
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setReducedMotion(true);
      setConversations(createInitialState(true));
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
  }, []);

  // Live elapsed timer for the real fibe-agent "Agent is working · 0:0X" composer strip.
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
            completedAuto: false,
            thinking: null,
            lastTools: [],
          },
        }));
      }

      const [turn1, turn2] = agent.script;
      if (!turn1) return;

      // Turn 1: user message -> Thinking... + MCP tools -> detailed Agent reply
      schedule(() => {
        if (runGenRef.current !== gen) return;
        setConversations((prev) => {
          const curr = prev[agent.id];
          if (curr.completedAuto) return prev;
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
          if (curr.completedAuto) return prev;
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
          if (curr.completedAuto) return prev;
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

      // Turn 2: follow-up user message -> Thinking... -> reply
      schedule(() => {
        if (runGenRef.current !== gen) return;
        setConversations((prev) => {
          const curr = prev[agent.id];
          if (curr.completedAuto) return prev;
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
          if (curr.completedAuto) return prev;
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
          if (curr.completedAuto) return prev;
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

  // Trigger initial live playback once visible in viewport.
  useEffect(() => {
    if (!inView || reducedMotion) return undefined;
    const conv = conversations[activeAgent.id];
    if (!conv.completedAuto && !conv.thinking && conv.messages.length === 1) {
      startLiveHistory(activeAgent, false);
    }
    return undefined;
    // Intentionally triggers when visibility or selected agent changes.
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
    // Clear any in-flight thinking state on the agent we are leaving so it returns to clean Running state.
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
          messages: [...curr.messages, {kind: 'user', id: userMsgId, time: nowTimeLabel(), body: trimmed}],
          thinking: reducedMotion ? null : {label: custom.thinkingLabel, tools: custom.tools},
          ...(reducedMotion
            ? {
                messages: [
                  ...curr.messages,
                  {kind: 'user', id: userMsgId, time: nowTimeLabel(), body: trimmed},
                  {kind: 'assistant', id: replyMsgId, ...custom.reply},
                ],
                lastTools: custom.tools,
              }
            : {}),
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

  return (
    <section ref={rootRef} className={styles.section} aria-label="Interactive Fibe Bridge preview">
      <div className={styles.intro}>
        <h2 className={styles.introTitle}>Inside Bridge: five always-on Cloud Agents</h2>
        <p className={styles.introHint}>
          Click any Agent to inspect its MCP tools, permission boundaries, last completed task, and live conversation history.
        </p>
      </div>

      <div className={styles.shell}>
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
                        className={`${styles.agentAvatar} ${HUE_CLASS[agent.hue]} ${agentWorking ? styles.avatarWorking : ''}`}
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
              <Link to="/getting-started/cloud-agents/" className={styles.createBtn}>
                <Glyph name="plus" />
                <span>Create Agent</span>
              </Link>
            </div>
          </aside>

          {/* Mobile Agent Switcher Strip */}
          <div className={styles.mobileStrip} role="tablist" aria-label="Switch Cloud Agent">
            {BRIDGE_AGENTS.map((agent) => {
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
                  <span className={`${styles.mobileAvatar} ${HUE_CLASS[agent.hue]}`} aria-hidden="true">
                    <FibeIcon name="agents" />
                  </span>
                  <span>{agent.name}</span>
                </button>
              );
            })}
          </div>

          {/* Right Bridge Chat Pane */}
          <div
            className={styles.chatPane}
            role="tabpanel"
            id={`bridge-panel-${activeAgent.id}`}
            aria-labelledby={`bridge-tab-${activeAgent.id}`}
          >
            {/* ChatHeader */}
            <header className={styles.chatHeader}>
              <div className={styles.chatHeaderLeft}>
                <span className={`${styles.chatHeaderIcon} ${HUE_CLASS[activeAgent.hue]}`} aria-hidden="true">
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
              </div>
            </header>

            {/* Collapsible TurnProgressRow (MCP tool calls trace) */}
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

            {/* Scrollable Message History */}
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

            {/* Composer Area (mirrors fibe-agent ChatInputArea) */}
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
      </div>

      <div className={styles.foot}>
        <p className={styles.footNote}>
          {activeAgent.note} Sample workspace — no external accounts are connected.
        </p>
        <MoreLink to="/getting-started/cloud-agents/">Set up a cloud Agent</MoreLink>
      </div>
    </section>
  );
}

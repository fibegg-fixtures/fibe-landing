import React, {useEffect, useId, useRef, useState} from 'react';
import MoreLink from './site/MoreLink';
import styles from './ComposeDemo.module.css';

const HOST_ROOT = 'preview.example.com';

const DEFAULT_DRAFT = {
  appTitle: 'Storefront Preview',
  frontendRepo: 'https://github.com/acme/react-frontend',
  frontendBranch: 'main',
  frontendSubdomain: 'store',
  frontendZerodowntime: 'true',
  backendRepo: 'https://github.com/acme/fastapi-backend',
  backendBranch: 'feat/checkout',
  backendSubdomain: 'api',
  backendZerodowntime: 'false',
  backendHealthcheck: '/health',
};

const FIELD_ORDER = [
  'appTitle',
  'frontendRepo',
  'frontendBranch',
  'frontendSubdomain',
  'frontendZerodowntime',
  'backendRepo',
  'backendBranch',
  'backendSubdomain',
  'backendZerodowntime',
  'backendHealthcheck',
];

const CATALOG_ITEMS = [
  {id: 'dock', name: 'Studio Dock', meta: 'USB-C hub'},
  {id: 'keys', name: 'Keycap Set', meta: 'PBT matte'},
  {id: 'lamp', name: 'Desk Light', meta: 'Warm LED'},
];

const SUBDOMAIN_RE = /^(?:@|[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)$/;
const HTTPS_URL_RE = /^https:\/\/[^\s/$.?#].[^\s]*$/i;

function normalizeDraft(draft) {
  return Object.fromEntries(Object.entries(draft).map(([key, val]) => [key, val.trim()]));
}

function validateDraft(draft) {
  const clean = normalizeDraft(draft);
  const errors = {};
  if (!clean.appTitle) {
    errors.appTitle = 'APP_TITLE cannot be empty.';
  }
  if (!HTTPS_URL_RE.test(clean.frontendRepo)) {
    errors.frontendRepo = 'frontend fibe.gg/repo_url must be an HTTPS repository URL.';
  }
  if (!clean.frontendBranch) {
    errors.frontendBranch = 'frontend fibe.gg/branch cannot be empty.';
  }
  if (!SUBDOMAIN_RE.test(clean.frontendSubdomain)) {
    errors.frontendSubdomain = 'frontend fibe.gg/subdomain must use lowercase letters, digits, hyphens, or @.';
  }
  if (clean.frontendZerodowntime !== 'true' && clean.frontendZerodowntime !== 'false') {
    errors.frontendZerodowntime = 'frontend fibe.gg/zerodowntime must be "true" or "false".';
  }
  if (!HTTPS_URL_RE.test(clean.backendRepo)) {
    errors.backendRepo = 'backend fibe.gg/repo_url must be an HTTPS repository URL.';
  }
  if (!clean.backendBranch) {
    errors.backendBranch = 'backend fibe.gg/branch cannot be empty.';
  }
  if (!SUBDOMAIN_RE.test(clean.backendSubdomain)) {
    errors.backendSubdomain = 'backend fibe.gg/subdomain must use lowercase letters, digits, hyphens, or @.';
  }
  if (clean.backendZerodowntime !== 'true' && clean.backendZerodowntime !== 'false') {
    errors.backendZerodowntime = 'backend fibe.gg/zerodowntime must be "true" or "false".';
  }
  if (!/^\/\S*$/.test(clean.backendHealthcheck)) {
    errors.backendHealthcheck = 'fibe.gg/healthcheck_path must start with "/".';
  }
  return errors;
}

function formatHost(subdomain) {
  return subdomain === '@' ? HOST_ROOT : `${subdomain}.${HOST_ROOT}`;
}

function formatRepoSlug(url) {
  try {
    const parsed = new URL(url);
    const cleaned = parsed.pathname.replace(/^\/+|\/+$/g, '').replace(/\.git$/, '');
    return cleaned || parsed.hostname;
  } catch {
    return url.replace(/^https?:\/\//i, '');
  }
}

function formatRepoName(url, fallback) {
  const slug = formatRepoSlug(url);
  const parts = slug.split('/').filter(Boolean);
  return parts[parts.length - 1] || fallback;
}

function ReplayIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false">
      <path d="M13.2 8a5.2 5.2 0 1 1-1.6-3.75" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M12.2 1.6v3.1H9.1" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function RocketIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 4.5c2.6-1 4.6-1 5.5-.9.1.9.1 2.9-.9 5.5-1 2.5-3.2 4.9-5.9 6.6L9.3 12.3C11 9.6 11.5 5.5 14 4.5Z" />
        <path d="M9.3 12.3 6 12l2.3-3.4 3.3-.4M12.7 15.7 13 19l3.4-2.3.4-3.3" />
        <path d="M6.6 15.4c-1.4.4-2.1 2-2.1 4.1 2.1 0 3.7-.7 4.1-2.1" />
      </g>
    </svg>
  );
}

function LockIcon({size = 13}) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} aria-hidden="true" focusable="false">
      <rect x="3.2" y="7.2" width="9.6" height="6.8" rx="1.8" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M5.4 7.2V5.3a2.6 2.6 0 0 1 5.2 0v1.9" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function ChevronIcon({direction = 'right'}) {
  const d = direction === 'left' ? 'M9.5 4.2 5.7 8l3.8 3.8' : 'M6.5 4.2 10.3 8l-3.8 3.8';
  return (
    <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true" focusable="false">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" focusable="false">
      <circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" strokeWidth="1.35" />
      <ellipse cx="8" cy="8" rx="2.7" ry="6" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <line x1="2.2" y1="8" x2="13.8" y2="8" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

function ProductGlyph({id}) {
  if (id === 'dock') {
    return (
      <svg viewBox="0 0 32 24" width="28" height="21" aria-hidden="true" focusable="false">
        <rect x="2.5" y="7" width="27" height="10" rx="3" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <line x1="7" y1="12" x2="11" y2="12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="15" y1="12" x2="19" y2="12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="24" cy="12" r="1.4" fill="currentColor" />
      </svg>
    );
  }
  if (id === 'keys') {
    return (
      <svg viewBox="0 0 32 24" width="28" height="21" aria-hidden="true" focusable="false">
        <rect x="3" y="4" width="11" height="7" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <rect x="18" y="4" width="11" height="7" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <rect x="3" y="13.5" width="7" height="6.5" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <rect x="12.5" y="13.5" width="16.5" height="6.5" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 32 24" width="28" height="21" aria-hidden="true" focusable="false">
      <path d="M10 19.5h12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M16 19.5v-8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M8.5 11.5h15a7.5 7.5 0 0 0-15 0Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

function InlineField({
  id,
  name,
  indent,
  labelKey,
  serviceName,
  value,
  launchedValue,
  isFibeLabel = false,
  labelIndex = 0,
  hint,
  error,
  errorId,
  isProse = false,
  maxLength = 64,
  inputRef,
  onChange,
  onBlur,
}) {
  const dirty = value.trim() !== launchedValue;
  const charCount = Math.max(2, value.length);

  return (
    <span
      className={`${styles.line} ${isFibeLabel ? styles.label : ''}`}
      style={isFibeLabel ? {'--i': labelIndex} : undefined}
    >
      {indent}
      <label htmlFor={id} className={isFibeLabel ? styles.labelKey : styles.envKey}>
        {serviceName && <span className="fx-sr-only">{serviceName} </span>}
        {labelKey}
      </label>
      <span className={styles.punct}>: &quot;</span>
      <input
        ref={inputRef}
        id={id}
        name={name}
        type="text"
        value={value}
        autoCorrect={isProse ? undefined : 'off'}
        autoCapitalize={isProse ? undefined : 'none'}
        spellCheck={isProse ? undefined : false}
        autoComplete="off"
        enterKeyHint="done"
        maxLength={maxLength}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? errorId : undefined}
        className={`${styles.valueInput} ${dirty ? styles.valueDirty : ''} ${error ? styles.valueError : ''}`}
        style={{'--chars': charCount}}
        onChange={(event) => onChange(name, event.target.value)}
        onBlur={() => onBlur(name)}
      />
      <span className={styles.punct}>&quot;</span>
      {hint && <span className={styles.comment}>{'  '}# {hint}</span>}
    </span>
  );
}

export default function ComposeDemo() {
  const baseId = useId();
  const stage = useRef(null);
  const inputRefs = useRef({});
  const tabRefs = useRef({});
  const timers = useRef([]);
  const [run, setRun] = useState(0);
  const [browserReload, setBrowserReload] = useState(0);
  const [draft, setDraft] = useState(DEFAULT_DRAFT);
  const [launched, setLaunched] = useState(DEFAULT_DRAFT);
  const [deploying, setDeploying] = useState(null); // null | {phase: 'pending'|'deploying', target}
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [activeTab, setActiveTab] = useState('frontend');
  const [cart, setCart] = useState(['keys']);
  const [cartOpen, setCartOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [announcement, setAnnouncement] = useState('');

  const errors = validateDraft(draft);
  const visibleErrorKey = FIELD_ORDER.find((key) => errors[key] && (submitted || touched[key]));
  const visibleError = visibleErrorKey ? errors[visibleErrorKey] : '';
  const errorBarId = `${baseId}-error`;

  const targetConfig = deploying ? deploying.target : launched;
  const normalizedDraft = normalizeDraft(draft);
  const changed = FIELD_ORDER.some((key) => normalizedDraft[key] !== targetConfig[key]);
  const isDefault = FIELD_ORDER.every((key) => normalizedDraft[key] === DEFAULT_DRAFT[key]);

  const frontendHost = formatHost(launched.frontendSubdomain);
  const backendHost = formatHost(launched.backendSubdomain);
  const backendSlug = formatRepoSlug(launched.backendRepo);
  const backendShort = formatRepoName(launched.backendRepo, 'backend');
  const backendZero = launched.backendZerodowntime === 'true';

  const activeServiceZero =
    deploying !== null
      ? activeTab === 'frontend'
        ? deploying.target.frontendZerodowntime === 'true'
        : deploying.target.backendZerodowntime === 'true'
      : activeTab === 'frontend'
        ? launched.frontendZerodowntime === 'true'
        : launched.backendZerodowntime === 'true';

  const showFrontend503 =
    deploying?.phase === 'deploying' && deploying.target.frontendZerodowntime !== 'true';
  const showBackend503 =
    deploying?.phase === 'deploying' && deploying.target.backendZerodowntime !== 'true';
  const showActive503 = activeTab === 'frontend' ? showFrontend503 : showBackend503;

  function clearTimers() {
    for (const id of timers.current) {
      clearTimeout(id);
    }
    timers.current = [];
  }

  useEffect(() => clearTimers, []);

  function updateField(name, value) {
    setDraft((prev) => ({...prev, [name]: value}));
  }

  function markTouched(name) {
    setTouched((prev) => (prev[name] ? prev : {...prev, [name]: true}));
  }

  function toggleCartItem(id) {
    setOrderPlaced(false);
    setCart((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  }

  function startDeploy(cleanConfig, message) {
    clearTimers();
    setBrowserReload(0);
    setCartOpen(false);
    setOrderPlaced(false);

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setRun((n) => n + 1);
    }
    setDeploying({phase: 'pending', target: cleanConfig});

    const t1 = setTimeout(() => {
      setDeploying({phase: 'deploying', target: cleanConfig});
    }, 650);

    const t2 = setTimeout(() => {
      setLaunched(cleanConfig);
      setDeploying(null);
      setAnnouncement(message);
    }, 2250);

    timers.current = [t1, t2];
  }

  function applyLaunch(nextDraft = draft) {
    const validationErrors = validateDraft(nextDraft);
    const firstInvalid = FIELD_ORDER.find((key) => validationErrors[key]);
    if (firstInvalid) {
      setSubmitted(true);
      inputRefs.current[firstInvalid]?.focus();
      return;
    }
    const clean = normalizeDraft(nextDraft);
    setDraft(clean);
    setSubmitted(false);
    startDeploy(
      clean,
      `Playground running at https://${formatHost(clean.frontendSubdomain)} with title ${clean.appTitle}.`,
    );
  }

  function handleSubmit(event) {
    event.preventDefault();
    applyLaunch(draft);
  }

  function handleBrowserReload() {
    setCartOpen(false);
    setOrderPlaced(false);
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setBrowserReload((n) => n + 1);
    }
    setAnnouncement(`Reloaded ${activeTab === 'frontend' ? frontendHost : backendHost}.`);
  }

  function handleReset() {
    clearTimers();
    setDraft(DEFAULT_DRAFT);
    setTouched({});
    setSubmitted(false);
    setActiveTab('frontend');
    setCart(['keys']);
    setCartOpen(false);
    setOrderPlaced(false);
    startDeploy(DEFAULT_DRAFT, 'Compose file reset to defaults and relaunched.');
  }

  function handleTabKeyDown(event, current) {
    const order = ['frontend', 'backend'];
    const index = order.indexOf(current);
    let targetIndex;
    if (event.key === 'ArrowRight') targetIndex = (index + 1) % order.length;
    else if (event.key === 'ArrowLeft') targetIndex = (index - 1 + order.length) % order.length;
    else if (event.key === 'Home') targetIndex = 0;
    else if (event.key === 'End') targetIndex = order.length - 1;
    else return;
    event.preventDefault();
    const nextTab = order[targetIndex];
    setActiveTab(nextTab);
    tabRefs.current[nextTab]?.focus();
  }

  useEffect(() => {
    if (!window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.35) return;
        observer.disconnect();
        setRun((current) => current || 1);
      },
      {threshold: 0.35},
    );
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, []);

  const currentUrlPath = activeTab === 'frontend' ? '' : launched.backendHealthcheck;
  const currentHost = activeTab === 'frontend' ? frontendHost : backendHost;
  const backendHealthJson = JSON.stringify(
    {
      status: 'ok',
      service: 'backend',
      repository: backendSlug,
      branch: launched.backendBranch,
      endpoint: launched.backendHealthcheck,
      zerodowntime: backendZero,
    },
    null,
    2,
  );

  const launchLabel = deploying ? 'Launching' : changed ? 'Launch' : 'Launched';
  const statusTone =
    deploying?.phase === 'pending'
      ? 'pending'
      : deploying?.phase === 'deploying'
        ? 'busy'
        : 'live';
  const statusText =
    deploying?.phase === 'pending'
      ? 'Pending'
      : deploying?.phase === 'deploying'
        ? activeServiceZero
          ? 'Rolling'
          : 'Restarting'
        : 'Running';

  function fieldProps(name) {
    const fieldError = submitted || touched[name] ? errors[name] : '';
    return {
      id: `${baseId}-${name}`,
      name,
      value: draft[name],
      launchedValue: targetConfig[name],
      error: fieldError,
      errorId: errorBarId,
      inputRef: (node) => {
        inputRefs.current[name] = node;
      },
      onChange: updateField,
      onBlur: markTouched,
    };
  }

  return (
    <figure ref={stage} className={styles.demo} aria-labelledby="compose-demo-caption">
      <form onSubmit={handleSubmit} noValidate aria-label="Interactive Docker Compose Playground demo">
        <div className={`${styles.stage} ${run ? styles.play : ''}`}>
          <div className={styles.file}>
            <div className={styles.fileBar}>
              <span className={styles.fileName}>docker-compose.yml</span>
              <span className={styles.fileMeta}>
                <span className={styles.editHint}>{changed ? 'Unsaved edits' : 'Edit values inline'}</span>
                {!isDefault && (
                  <button type="button" className={styles.resetBtn} onClick={handleReset}>
                    Reset
                  </button>
                )}
              </span>
            </div>

            <div className={styles.code} role="group" aria-label="docker-compose.yml editable values">
              <div className={styles.codeInner}>
                <span className={styles.line}>services:</span>
                <span className={styles.line}>{'  '}frontend:</span>
                <span className={styles.line}>
                  {'    '}build: <span className={styles.staticVal}>.</span>
                </span>
                <span className={styles.line}>{'    '}environment:</span>
                <InlineField
                  {...fieldProps('appTitle')}
                  indent={'      '}
                  labelKey="APP_TITLE"
                  serviceName="frontend"
                  isProse
                  maxLength={40}
                />
                <span className={styles.line}>{'    '}labels:</span>
                <InlineField
                  {...fieldProps('frontendRepo')}
                  indent={'      '}
                  labelKey="fibe.gg/repo_url"
                  serviceName="frontend"
                  isFibeLabel
                  labelIndex={0}
                  maxLength={56}
                />
                <InlineField
                  {...fieldProps('frontendBranch')}
                  indent={'      '}
                  labelKey="fibe.gg/branch"
                  serviceName="frontend"
                  isFibeLabel
                  labelIndex={1}
                  maxLength={32}
                />
                <InlineField
                  {...fieldProps('frontendSubdomain')}
                  indent={'      '}
                  labelKey="fibe.gg/subdomain"
                  serviceName="frontend"
                  isFibeLabel
                  labelIndex={2}
                  maxLength={32}
                />
                <InlineField
                  {...fieldProps('frontendZerodowntime')}
                  indent={'      '}
                  labelKey="fibe.gg/zerodowntime"
                  serviceName="frontend"
                  isFibeLabel
                  labelIndex={3}
                  hint="true | false"
                  maxLength={8}
                />

                <span className={styles.line} aria-hidden="true">
                  {' '}
                </span>
                <span className={styles.line}>{'  '}backend:</span>
                <span className={styles.line}>
                  {'    '}build: <span className={styles.staticVal}>.</span>
                </span>
                <span className={styles.line}>{'    '}labels:</span>
                <InlineField
                  {...fieldProps('backendRepo')}
                  indent={'      '}
                  labelKey="fibe.gg/repo_url"
                  serviceName="backend"
                  isFibeLabel
                  labelIndex={4}
                  maxLength={56}
                />
                <InlineField
                  {...fieldProps('backendBranch')}
                  indent={'      '}
                  labelKey="fibe.gg/branch"
                  serviceName="backend"
                  isFibeLabel
                  labelIndex={5}
                  maxLength={32}
                />
                <InlineField
                  {...fieldProps('backendSubdomain')}
                  indent={'      '}
                  labelKey="fibe.gg/subdomain"
                  serviceName="backend"
                  isFibeLabel
                  labelIndex={6}
                  maxLength={32}
                />
                <InlineField
                  {...fieldProps('backendZerodowntime')}
                  indent={'      '}
                  labelKey="fibe.gg/zerodowntime"
                  serviceName="backend"
                  isFibeLabel
                  labelIndex={7}
                  hint="true | false"
                  maxLength={8}
                />
                <InlineField
                  {...fieldProps('backendHealthcheck')}
                  indent={'      '}
                  labelKey="fibe.gg/healthcheck_path"
                  serviceName="backend"
                  isFibeLabel
                  labelIndex={8}
                  maxLength={28}
                />
              </div>
            </div>

            {visibleError && (
              <div id={errorBarId} role="alert" className={styles.errorBar}>
                {visibleError}
              </div>
            )}
          </div>

          <div className={styles.launch}>
            <span key={`wire-in-${run}`} className={styles.wire} />
            <button
              key={`pill-${run}`}
              type="submit"
              className={`${styles.launchPill} ${changed ? styles.launchDirty : ''}`}
            >
              <RocketIcon />
              {launchLabel}
            </button>
            <span key={`wire-out-${run}`} className={`${styles.wire} ${styles.wireAfter}`} />
          </div>

          <div className={styles.browser}>
            <div className={styles.browserTabBar}>
              <span className={styles.windowDots} aria-hidden="true">
                <i />
                <i />
                <i />
              </span>

              <div className={styles.tabList} role="tablist" aria-label="Playground browser tabs">
                <button
                  ref={(node) => {
                    tabRefs.current.frontend = node;
                  }}
                  type="button"
                  role="tab"
                  id={`${baseId}-tab-frontend`}
                  aria-selected={activeTab === 'frontend'}
                  aria-controls={`${baseId}-panel-frontend`}
                  tabIndex={activeTab === 'frontend' ? 0 : -1}
                  className={`${styles.tabBtn} ${activeTab === 'frontend' ? styles.tabActive : ''}`}
                  onClick={() => setActiveTab('frontend')}
                  onKeyDown={(event) => handleTabKeyDown(event, 'frontend')}
                >
                  <span className={styles.tabFavicon} aria-hidden="true">
                    <GlobeIcon />
                  </span>
                  <span className={styles.tabTitle}>
                    {showFrontend503 ? '503 Service Unavailable' : launched.appTitle}
                  </span>
                </button>
                <button
                  ref={(node) => {
                    tabRefs.current.backend = node;
                  }}
                  type="button"
                  role="tab"
                  id={`${baseId}-tab-backend`}
                  aria-selected={activeTab === 'backend'}
                  aria-controls={`${baseId}-panel-backend`}
                  tabIndex={activeTab === 'backend' ? 0 : -1}
                  className={`${styles.tabBtn} ${activeTab === 'backend' ? styles.tabActive : ''}`}
                  onClick={() => setActiveTab('backend')}
                  onKeyDown={(event) => handleTabKeyDown(event, 'backend')}
                >
                  <span className={styles.tabTitle}>
                    {showBackend503 ? '503 Service Unavailable' : backendShort}
                  </span>
                </button>
              </div>

              <span className={`${styles.state} ${styles[statusTone]}`}>
                <i className={statusTone === 'busy' ? styles.dotPulse : undefined} />
                {statusText}
              </span>
            </div>

            <div className={styles.browserToolbar}>
              <span className={styles.navControls} aria-hidden="true">
                <ChevronIcon direction="left" />
                <ChevronIcon direction="right" />
              </span>
              <button
                type="button"
                className={styles.reloadBtn}
                onClick={handleBrowserReload}
                aria-label="Reload page"
              >
                <ReplayIcon />
              </button>
              <div className={styles.addressBar}>
                <span
                  className={`${styles.lockIcon} ${showActive503 ? styles.lockError : ''}`}
                  aria-hidden="true"
                >
                  <LockIcon />
                </span>
                <span className={styles.urlLive}>
                  <span className={styles.urlScheme}>https://</span>
                  <span className={styles.urlHost}>{currentHost}</span>
                  {currentUrlPath && <span className={styles.urlPath}>{currentUrlPath}</span>}
                </span>
              </div>
              <span
                key={`progress-${run}-${browserReload}`}
                className={`${styles.progressBar} ${
                  browserReload > 0
                    ? styles.progressReload
                    : deploying
                      ? styles.progressDeploy
                      : ''
                }`}
                aria-hidden="true"
              />
            </div>

            <div
              key={`viewport-${browserReload}`}
              className={`${styles.browserViewport} ${browserReload > 0 ? styles.viewportReload : ''}`}
            >
              <div
                id={`${baseId}-panel-frontend`}
                role="tabpanel"
                aria-labelledby={`${baseId}-tab-frontend`}
                hidden={activeTab !== 'frontend'}
                className={styles.viewportBody}
              >
                {showFrontend503 ? (
                  <div className={styles.errorPage} role="status">
                    <span className={styles.errorCode}>503</span>
                    <h3 className={styles.errorTitle}>Service Unavailable</h3>
                    <p className={styles.errorText}>
                      <code>{frontendHost}</code> is offline while <code>frontend</code> restarts because{' '}
                      <code>fibe.gg/zerodowntime</code> is <code>&quot;false&quot;</code>.
                    </p>
                    <p className={styles.errorHint}>
                      Set <code>fibe.gg/zerodowntime: &quot;true&quot;</code> to update without downtime.
                    </p>
                  </div>
                ) : (
                  <>
                    <div className={styles.siteNav}>
                      <span className={styles.siteBrand}>
                        <span className={styles.appDot} aria-hidden="true" />
                        <span>Acme Gear</span>
                      </span>
                      <button
                        type="button"
                        className={styles.cartBtn}
                        aria-expanded={cartOpen}
                        onClick={() => {
                          setOrderPlaced(false);
                          setCartOpen((open) => !open);
                        }}
                      >
                        Cart ({cart.length})
                      </button>
                    </div>

                    <div className={styles.siteHero}>
                      <h3 className={styles.appTitle}>{launched.appTitle}</h3>
                      <p className={styles.siteLead}>
                        Minimal desk essentials designed for clean, quiet workspaces.
                      </p>
                    </div>

                    {cartOpen && (
                      <div className={styles.cartBanner} role="status">
                        <span>
                          {orderPlaced
                            ? 'Order confirmed.'
                            : cart.length
                              ? `${cart.length} ${cart.length === 1 ? 'item' : 'items'} in your cart`
                              : 'Your cart is empty.'}
                        </span>
                        {cart.length > 0 && !orderPlaced && (
                          <button
                            type="button"
                            className={styles.checkoutBtn}
                            onClick={() => setOrderPlaced(true)}
                          >
                            Checkout
                          </button>
                        )}
                      </div>
                    )}

                    <ul className={styles.productGrid} role="list" aria-label="Sample storefront catalog">
                      {CATALOG_ITEMS.map((item) => {
                        const inCart = cart.includes(item.id);
                        return (
                          <li key={item.id} className={styles.productTile}>
                            <span className={styles.productThumb} aria-hidden="true">
                              <ProductGlyph id={item.id} />
                            </span>
                            <span className={styles.productName}>{item.name}</span>
                            <span className={styles.productMeta}>{item.meta}</span>
                            <button
                              type="button"
                              aria-pressed={inCart}
                              className={`${styles.productBtn} ${inCart ? styles.productBtnAdded : ''}`}
                              onClick={() => toggleCartItem(item.id)}
                            >
                              {inCart ? 'In cart' : 'Add to cart'}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </>
                )}
              </div>

              <div
                id={`${baseId}-panel-backend`}
                role="tabpanel"
                aria-labelledby={`${baseId}-tab-backend`}
                hidden={activeTab !== 'backend'}
                className={styles.viewportBody}
              >
                {showBackend503 ? (
                  <div className={styles.errorPage} role="status">
                    <span className={styles.errorCode}>503</span>
                    <h3 className={styles.errorTitle}>Service Unavailable</h3>
                    <p className={styles.errorText}>
                      <code>{backendHost}{launched.backendHealthcheck}</code> is offline while{' '}
                      <code>backend</code> restarts because <code>fibe.gg/zerodowntime</code> is{' '}
                      <code>&quot;false&quot;</code>.
                    </p>
                    <p className={styles.errorHint}>
                      Set <code>fibe.gg/zerodowntime: &quot;true&quot;</code> to update without downtime.
                    </p>
                  </div>
                ) : (
                  <pre className={styles.apiJson}>
                    <code>{backendHealthJson}</code>
                  </pre>
                )}
              </div>
            </div>
          </div>
        </div>
      </form>

      <div className="fx-sr-only" role="status" aria-live="polite">
        {announcement}
      </div>

      <figcaption id="compose-demo-caption" className={styles.caption}>
        <span>
          {changed
            ? 'Press Enter or click Launch to apply your changes to the Playground.'
            : 'Click any quoted value in docker-compose.yml to edit it, then launch.'}
        </span>
        <span className={styles.captionActions}>
          <MoreLink to="/authoring/service-labels/">How labels work</MoreLink>
          <button
            type="button"
            hidden={changed || Boolean(deploying)}
            className={styles.replay}
            onClick={() => applyLaunch(draft)}
          >
            <ReplayIcon />
            Replay
          </button>
        </span>
      </figcaption>
    </figure>
  );
}

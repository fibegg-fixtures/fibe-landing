import React, {useEffect, useRef, useState} from 'react';
import Link from '@docusaurus/Link';
import FibeIcon from './FibeIcons';
import MoreLink from './site/MoreLink';
import styles from './ComposeDemo.module.css';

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

export default function ComposeDemo() {
  const stage = useRef(null);
  const [run, setRun] = useState(0);
  const [visibility, setVisibility] = useState('external');
  const [domain, setDomain] = useState('hello');
  const [launched, setLaunched] = useState({domain, visibility});
  const changed = domain !== launched.domain || visibility !== launched.visibility;
  const labels = [
    {key: 'fibe.gg/port', value: '80'},
    {key: 'fibe.gg/visibility', value: visibility},
    {key: 'fibe.gg/subdomain', value: domain},
  ];

  function launch() {
    setLaunched({domain, visibility});
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setRun((n) => n + 1);
    }
  }

  useEffect(() => {
    if (!window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.4) return;
      observer.disconnect();
      setRun((current) => current || 1);
    }, {threshold: 0.4});
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, []);

  return (
    <figure ref={stage} className={styles.demo} aria-labelledby="compose-demo-caption">
      <div className={styles.controls}>
        <strong>Try a sample launch</strong>
        <label>
          Subdomain
          <select value={domain} onChange={(event) => setDomain(event.target.value)}>
            <option>hello</option>
            <option>checkout</option>
            <option>qa</option>
          </select>
        </label>
        <label>
          Access
          <select value={visibility} onChange={(event) => setVisibility(event.target.value)}>
            <option value="external">Public</option>
            <option value="internal">Basic Auth</option>
          </select>
        </label>
      </div>
      <div className={`${styles.stage} ${run ? styles.play : ''}`}>
        <div key={`file-${run}`} className={styles.file}>
          <div className={styles.fileBar}>
            <span className={styles.fileName}>docker-compose.yml</span>
          </div>
          <pre className={styles.code}>
            <code>
              <span className={styles.line}>services:</span>
              <span className={styles.line}>{'  '}web:</span>
              <span className={styles.line}>
                {'    '}image: <span className={styles.value}>nginx:alpine</span>
              </span>
              <span className={styles.line}>{'    '}labels:</span>
              {labels.map((label, index) => (
                <Link
                  key={label.key}
                  to="/authoring/service-labels/"
                  className={`${styles.line} ${styles.label}`}
                  style={{'--i': index}}
                  title={`${label.key} in the Service labels reference`}
                >
                  {'      '}
                  <span className={styles.labelKey}>{label.key}</span>: <span className={styles.value}>&quot;{label.value}&quot;</span>
                </Link>
              ))}
            </code>
          </pre>
        </div>

        <div className={styles.launch}>
          <span className={styles.wire} />
          <button type="button" className={styles.launchPill} onClick={changed ? launch : undefined} aria-disabled={!changed}>
            <RocketIcon />
            {changed ? 'Launch' : 'Launched'}
          </button>
          <span className={`${styles.wire} ${styles.wireAfter}`} />
        </div>

        <div key={`result-${run}`} className={styles.playground}>
          <div className={styles.pgHead}>
            <span className={styles.pgIcon} aria-hidden="true">
              <FibeIcon name="playgrounds" width={18} height={18} />
            </span>
            <Link to="/concepts/playgrounds/" className={styles.pgName}>
              hello-web
            </Link>
            <span className={styles.status}>
              <span className={`${styles.state} ${styles.pending}`} aria-hidden="true">
                <i />
                Pending
              </span>
              <span className={`${styles.state} ${styles.busy}`} aria-hidden="true">
                <i />
                In progress
              </span>
              <span className={`${styles.state} ${styles.live}`}>
                <i />
                Running
              </span>
            </span>
          </div>
          <dl className={styles.facts} aria-live="polite">
            <div>
              <dt>Host</dt>
              <dd>
                <Link to="/concepts/hosts/">dev-host</Link>
              </dd>
            </div>
            <div>
              <dt>Spec</dt>
              <dd>
                <Link to="/concepts/specs/">hello-web</Link>
              </dd>
            </div>
            <div>
              <dt>Access</dt>
              <dd>{launched.visibility === 'external' ? 'Public' : 'Basic Auth required'}</dd>
            </div>
            <div>
              <dt>URL</dt>
              <dd className={styles.url}>
                <span className={styles.urlWait} aria-hidden="true">
                  Waiting for the service
                </span>
                <Link to="/concepts/playgrounds/" className={styles.urlLive}>
                  https://{launched.domain}.<wbr />preview.example.com
                </Link>
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <figcaption id="compose-demo-caption" className={styles.caption}>
        <span>
          {changed
            ? 'Launch to apply your new labels. The Playground still shows the previous settings.'
            : 'These three labels give the web service an HTTPS address under the Host’s domain.'}
        </span>
        <span className={styles.captionActions}>
          <MoreLink to="/authoring/service-labels/">How labels work</MoreLink>
          <button type="button" hidden={changed} className={styles.replay} onClick={launch}>
            <ReplayIcon />
            Replay
          </button>
        </span>
      </figcaption>
    </figure>
  );
}

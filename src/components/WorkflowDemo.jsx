import React, {useEffect, useId, useRef, useState} from 'react';
import FibeIcon from './FibeIcons';
import MoreLink from './site/MoreLink';
import styles from './WorkflowDemo.module.css';

// Keep each example's choices when switching tabs and support Find in Page.
function Panel({id, active, onMatch, children}) {
  const panel = useRef(null);
  useEffect(() => {
    const node = panel.current;
    if (active) node.removeAttribute('hidden');
    else node.setAttribute('hidden', 'until-found');
    node.addEventListener('beforematch', onMatch);
    return () => node.removeEventListener('beforematch', onMatch);
  }, [active, onMatch]);

  return (
    <div ref={panel} id={id} role="tabpanel" aria-labelledby={`${id}-tab`} hidden={!active}>
      {children}
    </div>
  );
}

export default function WorkflowDemo({title, hint, tabs, children}) {
  const [selected, setSelected] = useState(0);
  const base = useId();
  function navigate(event, index) {
    const next = {ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: tabs.length - 1}[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const target = (next + tabs.length) % tabs.length;
    setSelected(target);
    event.currentTarget.parentElement.children[target].focus();
  }
  return (
    <section className={styles.demo} aria-labelledby={base}>
      <h2 className="fx-title" id={base}>{title}</h2>
      <p className={styles.hint}>{hint}</p>
      <div role="tablist" aria-labelledby={base} className={styles.tabs}>
        {tabs.map(({id, label}, index) => (
          <button
            key={id}
            type="button"
            role="tab"
            id={`${base}-${id}-tab`}
            aria-controls={`${base}-${id}`}
            aria-selected={selected === index}
            tabIndex={selected === index ? 0 : -1}
            onClick={() => setSelected(index)}
            onKeyDown={(event) => navigate(event, index)}
          >
            {label}
          </button>
        ))}
      </div>
      {tabs.map((tab, index) => (
        <Panel key={tab.id} id={`${base}-${tab.id}`} active={selected === index} onMatch={() => setSelected(index)}>
          {children(tab)}
        </Panel>
      ))}
    </section>
  );
}

export function Flow({setup, children, note, to, guide}) {
  return (
    <div className={styles.flow}>
      <div className={styles.setup}>{setup}</div>
      <svg className={styles.arrow} aria-hidden="true" viewBox="0 0 64 16">
        <path d="M1 8h61m-7-7 7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
      <div className={styles.result} aria-live="polite" aria-atomic="true">{children}</div>
      <div className={styles.note}>
        <span>{note}</span>
        <MoreLink to={to}>{guide}</MoreLink>
      </div>
    </div>
  );
}

export function Heading({icon, children, status, tone = 'live'}) {
  return (
    <div className={styles.heading}>
      <FibeIcon name={icon} />
      <h3>{children}</h3>
      {status && <span className={styles.state} data-tone={tone}>{status}</span>}
    </div>
  );
}

export function Facts({rows}) {
  return (
    <dl className={styles.facts}>
      {rows.map(([term, value]) => (
        <div key={term}><dt>{term}</dt><dd>{value}</dd></div>
      ))}
    </dl>
  );
}

export function Choices({label, options, value, onChange}) {
  return (
    <div className={styles.choices} role="group" aria-label={label}>
      {options.map((option) => (
        <button key={option} type="button" aria-pressed={option === value} onClick={() => onChange(option)}>
          {option}
        </button>
      ))}
    </div>
  );
}

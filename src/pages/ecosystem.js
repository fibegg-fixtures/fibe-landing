import React, {useState} from 'react';
import ProductScreens from '@site/src/components/site/ProductScreens';
import ProductHero from '@site/src/components/site/ProductHero';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import FibeIcon from '@site/src/components/FibeIcons';
import MoreLink from '@site/src/components/site/MoreLink';
import ProductBadge from '@site/src/components/site/ProductBadge';
import EarlyAccessBand from '@site/src/components/site/EarlyAccessBand';
import PageSeo from '@site/src/components/site/PageSeo';
import styles from './ecosystem.module.css';
import {STRENGTHS, APPS, TOOLS, COMING} from '@site/src/data/ecosystem';

const stroke = {fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round'};
const EXTRA_ICONS = {
  key: (
    <g {...stroke}>
      <circle cx="8" cy="15" r="4" />
      <path d="M11 12l9-9M17 6l3 3M15 8l2 2" />
    </g>
  ),
  phone: (
    <g {...stroke}>
      <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
      <path d="M10.5 18.5h3" />
    </g>
  ),
  watch: (
    <g {...stroke}>
      <rect x="6.5" y="5.5" width="11" height="13" rx="3" />
      <path d="M9 5.5V2.5h6v3M9 18.5v3h6v-3M17.5 10v4" />
    </g>
  ),
  desktop: (
    <g {...stroke}>
      <rect x="2.5" y="4" width="19" height="12.5" rx="1.5" />
      <path d="M8 20.5h8M12 16.5v4" />
    </g>
  ),
  cloud: (
    <g {...stroke}>
      <path d="M7 18.5h10.5a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.6 9.1 4.75 4.75 0 0 0 7 18.5z" />
    </g>
  ),
};

const EDITIONS = [
  {
    name: 'Community',
    blurb: 'Free and self-hosted for solo builders—Playgrounds, Specs, and Agents on your own server.',
    to: '/community/',
    cta: 'Read the Community guide',
  },
  {
    name: 'Enterprise',
    blurb: 'For teams that share infrastructure, automate jobs, and need full governance. Pay only per Host and per Team, never per team member or CPU core.',
    to: '/enterprise/',
    cta: 'Read the Enterprise guide',
  },
];

function Icon({name, size = 26}) {
  return (
    <span className={styles.icon} aria-hidden="true">
      {EXTRA_ICONS[name] ? (
        <svg viewBox="0 0 24 24" width={size} height={size}>
          {EXTRA_ICONS[name]}
        </svg>
      ) : (
        <FibeIcon name={name} width={size} height={size} />
      )}
    </span>
  );
}

// A small drawn arrow for links that leave the site.
function ArrowOut() {
  return (
    <svg viewBox="0 0 12 12" aria-hidden="true" focusable="false">
      <path d="M3.25 8.75 8.75 3.25M4.25 3.25h4.5v4.5" {...stroke} />
    </svg>
  );
}

function TextLink({link}) {
  if (link.href) {
    return (
      <a className={`fx-more ${styles.out}`} href={link.href} target="_blank" rel="noopener noreferrer">
        {link.label}
        <ArrowOut />
        <span className="fx-sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  return <MoreLink to={link.to}>{link.label}</MoreLink>;
}

function CopyIcon() {
  return (
    <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true" focusable="false">
      <rect x="5.25" y="5.25" width="8" height="8" rx="2" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M10.5 3.2A1.9 1.9 0 0 0 8.8 2.2H4.2a2 2 0 0 0-2 2v4.6c0 .7.4 1.4 1 1.7" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true" focusable="false">
      <path d="M3.5 8.4 6.6 11.3 12.5 4.8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Command({text}) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };
  return (
    <div className={styles.command}>
      <code>
        <span className={styles.prompt} aria-hidden="true">
          $
        </span>
        {text}
      </code>
      <button type="button" onClick={copy} className={styles.copy} title="Copy the install command">
        {copied ? <CheckIcon /> : <CopyIcon />}
        <span className="fx-sr-only" aria-live="polite">
          {copied ? 'Copied' : 'Copy the install command'}
        </span>
      </button>
    </div>
  );
}

function DesktopFrame({view}) {
  const screen = view.screens[0];
  const isWin = view.chrome === 'windows';
  return (
    <div className={`${styles.desktopWindow} ${isWin ? styles.desktopWindows : styles.desktopLinux}`}>
      <div className={styles.windowBar} aria-hidden="true">
        <span className={styles.windowTitle}>{view.windowTitle}</span>
        {isWin ? (
          <span className={styles.winControls}>
            <span className={styles.winGlyph}>&#x2013;</span>
            <span className={styles.winGlyph}>&#x25A1;</span>
            <span className={styles.winGlyph}>&#x00D7;</span>
          </span>
        ) : (
          <span className={styles.gnomeControls}>
            <span className={styles.gnomeBtn}>&#x2013;</span>
            <span className={styles.gnomeBtn}>&#x25A1;</span>
            <span className={`${styles.gnomeBtn} ${styles.gnomeClose}`}>&#x00D7;</span>
          </span>
        )}
      </div>
      <img
        key={screen.src}
        className={styles.desktopShot}
        src={screen.src}
        alt={screen.alt}
        data-caption={screen.caption || view.caption}
        width={screen.width}
        height={screen.height}
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}

function AppBand({app, dark, reverse}) {
  const headingId = `${app.id}-heading`;
  const [primary, ...rest] = app.links;
  const [platformId, setPlatformId] = useState(app.defaultPlatform || app.views[0].id);
  const activeView = app.views.find((v) => v.id === platformId) || app.views[0];
  return (
    <article
      id={app.id}
      className={`fx-band ${dark ? 'fx-band--dark' : 'fx-band--alt'} ${styles.appBand}`}
      aria-labelledby={headingId}
    >
      <div className={`fx-wrap ${styles.app} ${reverse ? styles.appReverse : ''}`}>
        <div className={styles.appText}>
          <ProductBadge product={app.id} />
          <h3 id={headingId} className={styles.appName}>
            {app.name}.<span className="fx-quiet"> {app.tagline}</span>
          </h3>
          <p className={styles.meta}>
            <span>{app.platforms.join(' · ')}</span>
            <span className={styles.status}>
              <span className={styles.statusDot} aria-hidden="true" />
              {app.status}
            </span>
          </p>
          <p className={`fx-lede ${styles.appDesc}`}>{app.desc}</p>
          <ul className={styles.points}>
            {app.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <div className={`fx-actions ${styles.appActions}`}>
            <Link className="button button--primary" to={primary.to}>
              {primary.label}
            </Link>
            {rest.map((link) => (
              <TextLink key={link.label} link={link} />
            ))}
          </div>
        </div>
        <div className={styles.showcase}>
          <div className={styles.platformTabs} role="tablist" aria-label={`${app.name} screenshots by platform`}>
            {app.views.map((view) => {
              const selected = view.id === activeView.id;
              return (
                <button
                  key={view.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  data-app={app.id}
                  data-platform={view.id}
                  className={`${styles.platformTab} ${selected ? styles.platformTabActive : ''}`}
                  onClick={() => setPlatformId(view.id)}
                >
                  {view.label}
                </button>
              );
            })}
          </div>
          <div className={styles.stage} role="tabpanel">
            {activeView.kind === 'desktop' ? (
              <DesktopFrame view={activeView} />
            ) : (
              <div className={styles.phones}>
                {activeView.screens.map((screen) => (
                  <img
                    key={screen.src}
                    className={`${styles.phone} ${activeView.chrome === 'android' ? styles.phoneAndroid : ''}`}
                    src={screen.src}
                    alt={screen.alt}
                    data-caption={screen.caption || activeView.caption}
                    width={screen.width}
                    height={screen.height}
                    loading="lazy"
                    decoding="async"
                  />
                ))}
              </div>
            )}
          </div>
          <p className={styles.stageCaption}>{activeView.caption}</p>
        </div>
      </div>
    </article>
  );
}

export default function Ecosystem() {
  return (
    <Layout
      title="Ecosystem"
      description="Control Fibe from iPhone, iPad, Mac, Android, Windows, Linux, your terminal, or any AI assistant. Explore Fibe Hosts, Fibe Agents, the fibe CLI, Go SDK, and open-source tools."
    >
      <PageSeo
        path="/ecosystem/"
        title="Ecosystem"
        description="Control Fibe from iPhone, iPad, Mac, Android, Windows, Linux, your terminal, or any AI assistant. Explore Fibe Hosts, Fibe Agents, the fibe CLI, Go SDK, and open-source tools."
        breadcrumbs={[
          {name: 'Home', path: '/'},
          {name: 'Ecosystem', path: '/ecosystem/'},
        ]}
      />
      <main>
        <header className="fx-band fx-hero">
          <ProductHero
            title="Start on your desktop."
            subtitle="Check in by phone."
            image="ecosystem"
            alt="Fibe Hosts desktop showing virtual machines alongside Fibe Agents reporting on Playgrounds on a phone."
            artwork={<ProductScreens back="hostsDesktop" front="report" />}
          >
            <p className="fx-lede">
              Launch a server with Fibe Hosts. Follow an Agent’s work on iPhone, iPad, Mac, Android, Windows or Linux
              with Fibe Agents. Connect the CLI, Go SDK or an AI assistant over MCP to the same self-hosted installation.
            </p>
            <div className="fx-actions">
              <Link className="button button--primary button--lg" to="/early-access/">
                Get early access
              </Link>
              <MoreLink href="#tools">See the developer tools</MoreLink>
            </div>
          </ProductHero>
          <ul className={`fx-wrap ${styles.strengths}`}>
            {STRENGTHS.map((item) => (
              <li key={item.title}>
                <p className={styles.strengthTitle}>{item.title}</p>
                <p className={styles.strengthDesc}>{item.desc}</p>
              </li>
            ))}
          </ul>
        </header>

        <section id="apps" className={styles.apps} aria-labelledby="apps-heading">
          <div className={`fx-band fx-band--alt ${styles.appsIntro}`}>
            <div className="fx-wrap fx-center">
              <h2 id="apps-heading" className="fx-headline">
                Fibe on every device.
                <span className="fx-quiet"> Servers and Agents, always in reach.</span>
              </h2>
              <p className="fx-lede">
                Spin up servers and virtual machines with Fibe Hosts, then steer coding Agents and manage installations
                from Fibe Agents—on iPhone, iPad, Mac, Android, Windows, and Linux.
              </p>
            </div>
          </div>
          {APPS.map((app, index) => (
            <AppBand key={app.id} app={app} dark={index === 1} reverse={index === 1} />
          ))}
        </section>

        <section id="tools" className={`fx-band ${styles.tools}`} aria-labelledby="tools-heading">
          <div className="fx-wrap">
            <div className="fx-center">
              <h2 id="tools-heading" className="fx-headline">
                CLI, SDK, and open-source tools.
                <span className="fx-quiet"> Automate and extend everything.</span>
              </h2>
              <p className="fx-lede">
                Drive every workflow from the terminal or Go, connect Claude, Codex, or any MCP client, and inspect or
                extend the open-source Agent runtime.
              </p>
            </div>
            <ul className={styles.toolList}>
              {TOOLS.map((tool) => (
                <li key={tool.id} id={tool.id} className={styles.tool}>
                  <Icon name={tool.icon} />
                  <h3 className={styles.toolName}>{tool.name}</h3>
                  <p className={styles.kind}>{tool.kind}</p>
                  <p className={styles.toolDesc}>{tool.desc}</p>
                  {tool.install && <Command text={tool.install} />}
                  <div className={styles.toolLinks}>
                    {tool.links.map((link) => (
                      <TextLink key={link.label} link={link} />
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="coming-soon" className={`fx-band fx-band--alt ${styles.soon}`} aria-labelledby="coming-soon-heading">
          <div className={`fx-wrap ${styles.soonRow}`}>
            <div className={styles.soonLead}>
              <h2 id="coming-soon-heading" className={styles.soonTitle}>
                Coming soon
              </h2>
              <p>Fibe on every platform and every cloud.</p>
              <MoreLink to="/early-access/">Subscribe to hear first</MoreLink>
            </div>
            <ul className={styles.soonList}>
              {COMING.map((item) => (
                <li key={item.id} id={item.id} className={styles.soonItem}>
                  <Icon name={item.icon} size={22} />
                  <div>
                    <h3>{item.name}</h3>
                    <p>{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="fx-band" aria-labelledby="close-heading">
          <div className="fx-wrap">
            <EarlyAccessBand
              id="close-heading"
              title="Start with Fibe."
              lede="Every app and tool connects to your self-hosted Fibe server. Request a personal Fibe Community environment and early access to Fibe Hosts and Fibe Agents across Apple, Android, Windows, and Linux."
              links={[
                {label: 'Get started', to: '/getting-started/'},
                {label: 'Read the Community guide', to: '/community/'},
                {label: 'Read the Enterprise guide', to: '/enterprise/'},
              ]}
            />
          </div>
        </section>
      </main>
    </Layout>
  );
}

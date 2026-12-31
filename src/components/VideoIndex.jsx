import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import ShowcaseReel from './ShowcaseReel';
import MoreLink, {Chevron} from './site/MoreLink';
import EarlyAccessBand from './site/EarlyAccessBand';
import PageSeo from './site/PageSeo';
import styles from './Videos.module.css';

const PAGE_TITLE = 'See Fibe in action';
const PAGE_DESCRIPTION =
  'Watch how Fibe runs Docker Compose Playgrounds and 24/7 AI Agents on your own servers, from first deployment to team automation and mobile control.';

const OVERVIEW_ORDER = ['intro', 'community', 'enterprise'];

const SECTIONS = [
  {
    topic: 'concepts',
    navLabel: 'Playgrounds, Agents & Teams',
    headline: 'Live previews and Agents.',
    quiet: 'Working side by side.',
    lede:
      'Give reviewers a real link to click instead of screenshots, and let an Agent verify its own fixes against running services on your Host. When your team grows, Enterprise adds shared Teams, automated pull-request Tasks, and reusable Templates in your Library.',
    cta: {label: 'Explore use cases', to: '/use-cases/'},
  },
  {
    topic: 'authoring',
    navLabel: 'Docker Compose',
    headline: 'Keep the Compose files',
    quiet: 'you already trust.',
    lede:
      'Your app can span five services across multiple GitHub repositories without rewriting your setup for a proprietary cloud. Add a few service labels, expose the inputs teammates actually change, and turn one file into repeatable Playgrounds or finite test runs.',
    cta: {label: 'Adapt a Compose file', to: '/authoring/compose-to-fibe/'},
  },
  {
    topic: 'operate',
    navLabel: 'Operations',
    headline: 'Built for real servers.',
    quiet: 'Ready when things break.',
    lede:
      'Running on your own hardware should not mean babysitting containers all weekend. See how Fibe recovers from missed health checks, pauses idle previews overnight without losing data, and lets a test suite decide when a job is done.',
    cta: {label: 'Read operations guide', to: '/operate/common-problems/'},
  },
  {
    topic: 'advanced',
    navLabel: 'Security & control',
    headline: 'You set the boundaries.',
    quiet: 'Every key, login, and secret.',
    lede:
      'Dial from quick cloud convenience to tight team governance on your own terms. Scope API keys to specific Playgrounds and repositories, connect OpenID Connect sign-in, store long-lived tokens in Secret Vault, and trace every workspace change in Audit Logs.',
    cta: {label: 'Explore Security & Isolation', to: '/security/'},
  },
  {
    topic: 'sdk',
    navLabel: 'CLI, SDK & MCP',
    headline: 'Drive Fibe from your terminal.',
    quiet: 'Or let your assistant do it.',
    lede:
      'Check running previews from the shell, script your own release flow with the Go SDK, or connect Claude Code, Codex, Cursor, and Antigravity over MCP using the same scoped keys you already manage.',
    cta: {label: 'Explore SDK, CLI & MCP', to: '/sdk/intro/'},
  },
  {
    topic: 'api',
    navLabel: 'HTTP API',
    headline: 'Wire Fibe into your tools.',
    quiet: 'Everything is an API.',
    lede:
      'Build a live preview picker for QA, pull an Agent’s findings and saved Artefacts into your internal dashboard, or verify webhook deliveries straight from the documented HTTP API.',
    cta: {label: 'Browse the API reference', to: '/api/'},
  },
];

function splitTitle(fullTitle) {
  const divider = fullTitle.indexOf(' — ');
  if (divider === -1) return {label: '', hook: fullTitle};
  return {label: fullTitle.slice(0, divider), hook: fullTitle.slice(divider + 3)};
}

export default function VideoIndex({catalog}) {
  const overviewItems = catalog
    .filter(item => item.topic === 'overview' || item.topic === 'getting-started')
    .sort((a, b) => {
      const ai = OVERVIEW_ORDER.indexOf(a.id);
      const bi = OVERVIEW_ORDER.indexOf(b.id);
      return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
    });

  return (
    <Layout title={PAGE_TITLE} description={PAGE_DESCRIPTION}>
      <PageSeo
        path="/videos/"
        title={PAGE_TITLE}
        description={PAGE_DESCRIPTION}
        ogTitle="See Fibe in action | Fibe"
        breadcrumbs={[
          {name: 'Home', path: '/'},
          {name: 'Videos', path: '/videos/'},
        ]}
      />

      <header className={`fx-band ${styles.hero}`}>
        <div className="fx-wrap">
          <h1 className={`fx-headline ${styles.twoLine}`}>
            See Fibe in action.
            <span className="fx-quiet">Real apps, running on your own servers.</span>
          </h1>
          <p className="fx-lede">
            Launch multi-service apps from your Docker Compose files, pair them with 24/7 Cloud Agents on your own
            hardware, and steer the work from your browser or phone.
          </p>
          <nav className={styles.topics} aria-label="Browse videos by topic">
            <a href="#product-films">How Fibe works</a>
            <a href="#overview">Community &amp; Enterprise</a>
            {SECTIONS.map(({topic, navLabel}) => (
              <a key={topic} href={`#${topic}`}>
                {navLabel}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        <section id="product-films" className={`fx-band fx-band--alt ${styles.showcaseBand}`} aria-labelledby="workflow-heading">
          <div className="fx-wrap fx-center">
            <h2 id="workflow-heading" className="fx-headline">
              From your Compose file to your phone.
            </h2>
            <p className={`fx-lede ${styles.showcaseLede}`}>
              Start by handing your AI assistant <code>fibe.gg/llms.txt</code>, turn your{' '}
              <code>docker-compose.yml</code> into reusable Playgrounds, and keep an Agent working on your Host after
              you close your laptop.
            </p>
            <ShowcaseReel showCredits />
          </div>
        </section>

        <section id="overview" className="fx-band" aria-labelledby="overview-heading">
          <div className="fx-wrap">
            <div className={styles.sectionHeader}>
              <h2 id="overview-heading" className={`fx-headline ${styles.twoLine}`}>
                Choose how you run Fibe.
                <span className="fx-quiet">Solo or across your whole team.</span>
              </h2>
              <p className="fx-lede">
                Self-host Fibe Community for free in a single container. Move to Fibe Enterprise for shared Teams,
                automated Tasks, and Audit Logs, licensed only per Host and per Team with no per-seat or CPU-core
                fees.
              </p>
            </div>
            <ul className={styles.featured}>
              {overviewItems.map(({watchPath, file, title, description}) => {
                const {label, hook} = splitTitle(title);
                return (
                  <li key={watchPath}>
                    <Link to={watchPath} className={styles.featuredCard}>
                      <span className={styles.featuredMedia}>
                        <img
                          src={`/video/${file}.jpg`}
                          width="1440"
                          height="810"
                          alt={title}
                          loading="lazy"
                          decoding="async"
                        />
                      </span>
                      {label && <span className={styles.featuredLabel}>{label}</span>}
                      <strong className={styles.featuredTitle}>{hook}</strong>
                      <span className={styles.featuredDesc}>{description}</span>
                      <span className={styles.watchHint}>
                        Watch walkthrough
                        <Chevron className={styles.inlineChevron} />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {SECTIONS.map(({topic, headline, quiet, lede, cta}, index) => {
          const items = catalog.filter(item => item.topic === topic);
          const isAlt = index % 2 === 0;
          return (
            <section
              key={topic}
              id={topic}
              className={`fx-band ${isAlt ? 'fx-band--alt' : ''}`}
              aria-labelledby={`${topic}-heading`}
            >
              <div className={`fx-wrap ${styles.topicLayout}`}>
                <div className={styles.topicHead}>
                  <h2 id={`${topic}-heading`} className={`fx-title ${styles.twoLine} ${styles.topicTitle}`}>
                    {headline}
                    <span className="fx-quiet">{quiet}</span>
                  </h2>
                  <p className="fx-lede">{lede}</p>
                  {cta && (
                    <div className="fx-actions">
                      <MoreLink to={cta.to}>{cta.label}</MoreLink>
                    </div>
                  )}
                </div>
                <ul className={styles.rows}>
                  {items.map(({watchPath, title, description, enterprise}) => {
                    const {label, hook} = splitTitle(title);
                    return (
                      <li key={watchPath}>
                        <Link to={watchPath} className={styles.row}>
                          <span className={styles.rowFeature}>
                            <span className={styles.rowLabel}>{label || hook}</span>
                            {enterprise && <span className={styles.rowTag}>Enterprise</span>}
                          </span>
                          <span className={styles.rowBody}>
                            <strong className={styles.rowHook}>{hook}</strong>
                            <span className={styles.rowDesc}>{description}</span>
                          </span>
                          <Chevron className={styles.rowChevron} />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </section>
          );
        })}

        <section className="fx-band fx-band--alt" aria-labelledby="videos-close-heading">
          <div className="fx-wrap">
            <EarlyAccessBand
              id="videos-close-heading"
              title="Try it on your own server."
              lede="Self-host Fibe Community for free today, or request a personal beta environment and Early Access invites for Fibe Agents across iPhone, iPad, Mac, Android, Windows, and Linux. Apple Watch and Wear OS are coming soon."
              links={[
                {label: 'Self-host Community for free', to: '/getting-started/'},
                {label: 'Compare Community & Enterprise', to: '/enterprise/'},
              ]}
            />
          </div>
        </section>
      </main>
    </Layout>
  );
}

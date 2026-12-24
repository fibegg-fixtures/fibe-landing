import React, {useState} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import Hero from '@site/src/components/Hero';
import FeatureGrid from '@site/src/components/FeatureGrid';
import MoreLink from '@site/src/components/site/MoreLink';
import EarlyAccessForm from '@site/src/components/site/EarlyAccessForm';
import ComposeDemo from '@site/src/components/ComposeDemo';
import ShowcaseReel from '@site/src/components/ShowcaseReel';
import PageSeo from '@site/src/components/site/PageSeo';
import styles from './index.module.css';

const title = 'Self-hosted Docker Compose Playgrounds and AI Agents';
const description = 'Run Docker Compose previews and AI Agents on your own servers. Self-host Fibe Community for free or share Playgrounds and automate tests with Fibe Enterprise.';

const HOME_APP_SCHEMA = {
  '@type': 'SoftwareApplication',
  '@id': 'https://fibe.gg/#software',
  name: 'Fibe',
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'Linux, macOS, iOS, iPadOS, Android, Windows',
  url: 'https://fibe.gg/',
  description:
    'Self-hosted platform for launching multi-repository Docker Compose Playgrounds and steering always-on 24/7 Cloud Agents on your own Linux servers and AI subscriptions.',
  publisher: {'@id': 'https://fibe.gg/#organization'},
  offers: [
    {
      '@type': 'Offer',
      name: 'Fibe Community',
      price: '0',
      priceCurrency: 'USD',
      description: 'Free self-hosted single-container edition for solo builders with SQLite and local storage.',
      url: 'https://fibe.gg/community/',
    },
    {
      '@type': 'Offer',
      name: 'Fibe Enterprise',
      description:
        'Licensed self-hosted edition for teams. Pay only per Host and per Team, with no per-seat or per-CPU-core fees.',
      url: 'https://fibe.gg/enterprise/',
    },
  ],
  featureList: [
    'Docker Compose Playgrounds with automatic HTTPS',
    'Multi-repository and arbitrarily complex service stacks',
    '24/7 Cloud Agents backed by your own AI subscriptions, API keys, or local models',
    'Private VPC, resource-scoped API keys, OpenID Connect sign-in, and air-gapped offline operation',
    'Companion iPhone, iPad, Mac, Android, Windows, and Linux apps plus fibe CLI, Go SDK, and MCP server',
  ],
};

const INSTALL = 'brew install --cask fibegg/sdk/fibe';

const EDITIONS = [
  {
    id: 'community',
    name: 'Community',
    pitch: 'A Personal workspace for running your own Playgrounds and Agents.',
    pricing: 'Free to self-host',
    stack: 'Single container · SQLite · Local storage',
    rows: [
      'Personal workspace & OpenID Connect',
      'Hosts and Playgrounds',
      'Repositories and Specs',
      'Fibe Templates',
      'Agents & opt-in mobile push alerts',
      'SDK, CLI and MCP',
    ],
    href: '/community/',
    cta: 'Read the Community guide',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    pitch: 'Shared infrastructure, scheduled jobs and a record of what changed across your Teams.',
    pricing: 'Per Host and per Team',
    stack: 'PostgreSQL · Redis · S3-compatible storage',
    lead: 'Everything in Community',
    rows: [
      'Everything in Community',
      'Teams, shared Agents & OIDC Team mappings',
      'Agent Presets and Defaults',
      'Library and Bazaar',
      'Tasks with schedules and triggers',
      'ENV packs, Secret Vault, Webhooks and Audit Logs',
    ],
    href: '/enterprise/',
    cta: 'Read the Enterprise guide',
  },
];

const MORE = [
  {
    title: 'Use cases',
    blurb: 'See how solo builders, small businesses, engineering teams, and researchers ship with Fibe.',
    href: '/use-cases/',
    cta: 'See the use cases',
  },
  {
    title: 'Questions',
    blurb: 'Quick answers on pricing, self-hosting, privacy, and how to get started.',
    href: '/questions/',
    cta: 'Read the answers',
  },
  {
    title: 'Roadmap 2027',
    blurb: 'See what’s planned for Playground access, Fibe Agents, Templates and Teams.',
    href: '/roadmap/',
    cta: 'View the roadmap',
  },
];

function CopyIcon() {
  return (
    <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true" focusable="false">
      <rect x="5.25" y="5.25" width="8" height="8" rx="2" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M10.5 3.2A1.9 1.9 0 0 0 8.8 2.2H4.2a2 2 0 0 0-2 2v4.6c0 .7.4 1.4 1 1.7" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function InstallCommand() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(INSTALL);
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
        {INSTALL}
      </code>
      <button type="button" onClick={copy} className={styles.copy} aria-label="Copy the install command">
        <CopyIcon />
        <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
      </button>
    </div>
  );
}

export default function Home() {
  return (
    <Layout title={title} description={description}>
      <PageSeo
        path="/"
        title={title}
        description={description}
        ogTitle={`Fibe | ${title}`}
        jsonLd={HOME_APP_SCHEMA}
      />
      <Hero />
      <main>
        <section id="workflow-films" className="fx-band fx-band--alt" aria-labelledby="films-heading">
          <div className="fx-wrap fx-center">
            <h2 id="films-heading" className="fx-headline">
              See how it works.
              <br />
              <span className="fx-quiet">From Docker Compose to your phone.</span>
            </h2>
            <p className="fx-lede">
              Share <code>fibe.gg/llms.txt</code> with your AI assistant, launch isolated Playgrounds from your Docker
              Compose files, and guide 24/7 Cloud Agents on your own servers from a browser or phone.
            </p>
            <ShowcaseReel />
          </div>
        </section>

        <section id="playgrounds" className="fx-band" aria-labelledby="specs-heading">
          <div className="fx-wrap fx-center">
            <h2 id="specs-heading" className="fx-headline">
              Compose in. <span className="fx-quiet">Playground out.</span>
            </h2>
            <p className="fx-lede">
              Save your Docker Compose setup as a Spec, even when your services span several GitHub repositories.
              Launch an isolated Playground for each branch, with its own HTTPS address, live logs and terminals.
            </p>
            <ComposeDemo />
            <div className="fx-actions">
              <MoreLink to="/authoring/compose-to-fibe/">Use your Compose file</MoreLink>
              <MoreLink to="/concepts/specs/">Specs</MoreLink>
              <MoreLink to="/concepts/playgrounds/">Playgrounds</MoreLink>
            </div>
          </div>
        </section>

        <section className="fx-band fx-band--alt" aria-labelledby="hosts-heading">
          <div className={`fx-wrap ${styles.split}`}>
            <div className={styles.splitText}>
              <h2 id="hosts-heading" className="fx-headline">
                Use the server you already have.
              </h2>
              <p className="fx-lede">
                Use the Linux machine running Fibe as your Host, or connect another Linux server with Docker over
                SSH. A cloud VM or a machine on your private network works too.
              </p>
              <div className="fx-actions">
                <MoreLink to="/concepts/hosts/">Connect a Host</MoreLink>
                <MoreLink to="/security/">Private VPCs</MoreLink>
              </div>
            </div>
            <figure className={`fx-media ${styles.splitMedia}`}>
              <img
                src="/img/screens/community/host-autoconnect.jpg"
                alt="Automatic connection for preview.example.com with a certificate email and an example Host address"
                width="1830"
                height="1230"
                loading="lazy"
                decoding="async"
              />
              <figcaption>Hosts → Autoconnect: connect any Linux server with a one-time SSH command.</figcaption>
            </figure>
          </div>
        </section>

        <section id="cloud-agents" className="fx-band fx-band--dark" aria-labelledby="agents-heading">
          <div className={`fx-wrap ${styles.split} ${styles.splitReverse}`}>
            <div className={styles.splitText}>
              <h2 id="agents-heading" className="fx-headline">
                Give your Agent a running app to test.
              </h2>
              <p className="fx-lede">
                Ask an Agent to reproduce a Sentry error, make a fix and check it in a live Playground. Follow
                along in your browser or in Fibe Agents on iPhone, iPad, Mac, Android, Windows and Linux.
              </p>
              <p className="fx-lede">
                Agents can also review pull requests, update dependencies, analyze campaigns and answer team requests
                around the clock. Use your own AI subscription, API key or local model.
              </p>
              <div className="fx-actions">
                <Link className="button button--primary" to="/early-access/">
                  Join early access
                </Link>
                <MoreLink to="/cloud-agents/">Explore Cloud Agents</MoreLink>
                <MoreLink to="/getting-started/cloud-agents/">Set up a Cloud Agent</MoreLink>
              </div>
            </div>
            <figure className={`fx-media ${styles.splitMedia}`}>
              <img
                src="/img/screens/community/configure-agent.jpg"
                alt="Codex selected with a Fibe API key for reading Playgrounds and Specs"
                width="1800"
                height="1025"
                loading="lazy"
                decoding="async"
              />
              <figcaption>Bridge → Create Agent: pick a provider, credentials, and a scoped Fibe API key.</figcaption>
            </figure>
          </div>
        </section>

        <section id="isolation" className="fx-band" aria-labelledby="isolation-heading">
          <div className={`fx-wrap ${styles.split}`}>
            <div className={styles.splitText}>
              <h2 id="isolation-heading" className="fx-headline">
                Decide what each Agent can reach.
              </h2>
              <p className="fx-lede">
                Give each Agent a Fibe API key scoped to the resources it needs. Use automatic HTTPS on a public
                Host or keep your Hosts in a private VPC. For offline work, bring your models, repositories,
                images and dependencies inside your network.
              </p>
              <div className="fx-actions">
                <MoreLink to="/security/">Explore Security &amp; Isolation</MoreLink>
                <MoreLink to="/advanced/api-keys/">API key scopes</MoreLink>
              </div>
            </div>
            <figure className={`fx-media ${styles.splitMedia} ${styles.portrait}`}>
              <img
                src="/img/screens/community/api-key.jpg"
                alt="Checkout Agent key with only specs:read and playgrounds:read selected"
                width="768"
                height="1929"
                loading="lazy"
                decoding="async"
              />
              <figcaption>Create API Key: grant only the scopes and records an Agent needs.</figcaption>
            </figure>
          </div>
        </section>

        <section className="fx-band fx-band--alt" aria-labelledby="sdk-heading">
          <div className="fx-wrap fx-wrap--narrow fx-center">
            <h2 id="sdk-heading" className="fx-headline">
              Launch from your terminal.
            </h2>
            <p className="fx-lede">
              Install the Fibe CLI with Homebrew. Script deployments with the Go SDK, or connect your AI assistant
              to Fibe through the built-in MCP server.
            </p>
            <InstallCommand />
            <div className="fx-actions">
              <MoreLink to="/sdk/intro/">SDK, CLI and MCP</MoreLink>
              <MoreLink to="/sdk/install/">Other ways to install</MoreLink>
            </div>
          </div>
        </section>

        <section id="editions" className="fx-band" aria-labelledby="editions-heading">
          <div className="fx-wrap">
            <div className="fx-center">
              <h2 id="editions-heading" className="fx-headline">
                Which edition fits?
              </h2>
              <p className="fx-lede">
                Both editions run on your infrastructure. With Enterprise, you pay only for Hosts and Teams.
                There are no per-seat or CPU core fees.
              </p>
            </div>
            <div className={styles.editions}>
              {EDITIONS.map((edition) => (
                <article key={edition.id} className={styles.edition} aria-labelledby={`${edition.id}-name`}>
                  <h3 id={`${edition.id}-name`} className={`fx-title ${styles.editionHeader}`}>
                    <img src={`/img/fibe-${edition.id}.svg`} alt={`Fibe ${edition.name} logo`} aria-hidden="true" width="34" height="34" />
                    {edition.name}
                  </h3>
                  <p className={styles.price}>{edition.pricing}</p>
                  <p className={styles.pitch}>{edition.pitch}</p>
                  <p className={styles.stack}>{edition.stack}</p>
                  <ul className={styles.rows}>
                    {edition.rows.map((row) => (
                      <li key={row} className={row === edition.lead ? styles.rowLead : undefined}>
                        {row}
                      </li>
                    ))}
                  </ul>
                  <div className={styles.editionLinks}>
                    <MoreLink to={edition.href}>{edition.cta}</MoreLink>
                    <MoreLink to={`/videos/${edition.id}/`}>Watch Fibe {edition.name}</MoreLink>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <FeatureGrid />

        <section className="fx-band" aria-labelledby="ecosystem-heading">
          <div className="fx-wrap">
            <div className={styles.ecosystem}>
              <div className={styles.ecosystemText}>
                <h2 id="ecosystem-heading" className="fx-headline">
                  Fibe on mobile and desktop.
                </h2>
                <p className="fx-lede">
                  Start a virtual machine with Fibe Hosts. Check a reply or change direction with Fibe Agents.
                  Request a personal Fibe Community environment and a Fibe Agents beta invite.
                </p>
                <EarlyAccessForm variant="dark" className={styles.signup} />
                <div className="fx-actions">
                  <MoreLink to="/early-access/">About early access</MoreLink>
                  <MoreLink to="/ecosystem/">Explore the apps and tools</MoreLink>
                  <MoreLink to="/enterprise/">Explore Enterprise</MoreLink>
                </div>
              </div>
              <div className={styles.phones}>
                <img
                  src="/img/ecosystem/hosts-machines.jpg"
                  alt="Fibe Hosts on iPhone showing the machine inventory across Linux and Mac Hosts with live virtual machine statuses"
                  data-caption="Fibe Hosts on iPhone: virtual machines across Linux and Mac Hosts at a glance."
                  width="460"
                  height="1000"
                  loading="lazy"
                  decoding="async"
                />
                <img
                  src="/img/ecosystem/agents-rich.jpg"
                  alt="Fibe Agents on iPhone showing a rich structured Agent reply with a Playground status table, disk chart, health check, and activity timeline"
                  data-caption="Fibe Agents on iPhone: live Playground status, charts, and activity timeline."
                  width="460"
                  height="1000"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            <div className={styles.moreLinks}>
              {MORE.map((item) => (
                <div key={item.href} className={styles.closeItem}>
                  <h3>{item.title}</h3>
                  <p>{item.blurb}</p>
                  <MoreLink to={item.href}>{item.cta}</MoreLink>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}

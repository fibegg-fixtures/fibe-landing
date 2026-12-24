import React, {useState} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import ProductScreens from '@site/src/components/site/ProductScreens';
import ProductHero from '@site/src/components/site/ProductHero';
import MoreLink from '@site/src/components/site/MoreLink';
import ProductBadge from '@site/src/components/site/ProductBadge';
import ShowcaseReel from '@site/src/components/ShowcaseReel';
import EarlyAccessBand from '@site/src/components/site/EarlyAccessBand';
import PageSeo from '@site/src/components/site/PageSeo';
import {
  CONFIG_POINTS,
  ASSISTANT_PROMPT,
  ASSISTANT_STEPS,
  MOBILE_POINTS,
  EDITIONS,
  MORE,
} from '@site/src/data/cloudAgents';
import styles from './cloud-agents.module.css';

function PointList({items}) {
  return (
    <ul className={styles.points}>
      {items.map(([term, text]) => (
        <li key={term}>
          <strong>{term}</strong>
          <span>{text}</span>
        </li>
      ))}
    </ul>
  );
}

function CopyIcon() {
  return (
    <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true" focusable="false">
      <rect x="5.25" y="5.25" width="8" height="8" rx="2" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M10.5 3.2A1.9 1.9 0 0 0 8.8 2.2H4.2a2 2 0 0 0-2 2v4.6c0 .7.4 1.4 1 1.7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PromptBox() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(ASSISTANT_PROMPT);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };
  return (
    <div className={styles.promptBox}>
      <p className={styles.promptLabel}>Paste into Claude, Codex, or any assistant with shell access</p>
      <div className={styles.promptRow}>
        <code className={styles.promptText}>{ASSISTANT_PROMPT}</code>
        <button type="button" onClick={copy} className={styles.copyBtn} aria-label="Copy setup prompt">
          <CopyIcon />
          <span aria-live="polite">{copied ? 'Copied' : 'Copy prompt'}</span>
        </button>
      </div>
    </div>
  );
}

export default function CloudAgents() {
  return (
    <Layout
      title="24/7 Cloud Agents"
      description="Run always-on 24/7 cloud Agents on your own hardware using your AI subscriptions or API keys—customized with your skills, MCP tools, and files, and ready from web, mobile, and desktop."
    >
      <PageSeo
        path="/cloud-agents/"
        title="24/7 Cloud Agents"
        description="Run always-on 24/7 cloud Agents on your own hardware using your AI subscriptions or API keys—customized with your skills, MCP tools, and files, and ready from web, mobile, and desktop."
        ogTitle="24/7 Cloud Agents | Fibe"
        ogDescription="Launch totally configurable 24/7 cloud Agents on your own hardware—backed by your AI subscriptions or API keys, connected to your tools, and controlled from web, mobile, and desktop."
        breadcrumbs={[
          {name: 'Home', path: '/'},
          {name: '24/7 Cloud Agents', path: '/cloud-agents/'},
        ]}
      />

      <header className="fx-band fx-hero">
        <ProductHero
          title="AI Agents, 24/7."
          subtitle="On your server."
          image="cloud-agents"
          alt="An Agent’s instructions in Fibe alongside its checkout report on iPhone."
          artwork={<ProductScreens back="agent" front="report" />}
        >
          <p className="fx-lede">
            Wake up to a summary of your inbox or a review of last night’s pull requests. Give Cloud Agents
            your skills, MCP tools and an AI subscription or API key. Check in from the web or the Fibe Agents app.
          </p>
          <div className="fx-actions">
            <Link className="button button--primary button--lg" to="/early-access/">
              Join early access
            </Link>
            <MoreLink to="/getting-started/cloud-agents/">Set up a Cloud Agent</MoreLink>
            <MoreLink to="/ecosystem/">Mobile &amp; desktop apps</MoreLink>
          </div>
        </ProductHero>
      </header>

      <main>
        <section
          id="configurable"
          className={`fx-band fx-band--alt ${styles.onAlt} ${styles.anchor}`}
          aria-labelledby="configurable-heading"
        >
          <div className={`fx-wrap ${styles.split}`}>
            <div className={styles.splitText}>
              <h2 id="configurable-heading" className={`fx-headline ${styles.twoLine}`}>
                Choose the model.
                <span className="fx-quiet"> Give it your tools.</span>
              </h2>
              <p className="fx-lede">
                Shape every cloud Agent around the work you actually do—whether you run a business, lead marketing,
                manage operations, or ship software.
              </p>
              <PointList items={CONFIG_POINTS} />
              <div className="fx-actions">
                <MoreLink to="/getting-started/cloud-agents/">Step-by-step guide</MoreLink>
                <MoreLink to="/security/">Privacy &amp; isolation</MoreLink>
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
              <figcaption>Create Agent: pair a provider with skills, MCP tools, and a scoped key.</figcaption>
            </figure>
          </div>
        </section>

        <section id="assistant-setup" className={`fx-band ${styles.anchor}`} aria-labelledby="setup-heading">
          <div className="fx-wrap">
            <div className="fx-center">
              <h2 id="setup-heading" className={`fx-headline ${styles.twoLine}`}>
                Set it up yourself.
                <span className="fx-quiet"> Or let Claude or Codex do it.</span>
              </h2>
              <p className="fx-lede">
                Configure any cloud Agent in a few clicks inside Fibe—or connect an AI assistant you already use through
                MCP and tell it what you need in plain English.
              </p>
            </div>
            <PromptBox />
            <div className={styles.stepsGrid}>
              {ASSISTANT_STEPS.map(([title, desc]) => (
                <div key={title} className={styles.stepItem}>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              ))}
            </div>
            <div className="fx-center">
              <div className="fx-actions">
                <MoreLink to="/getting-started/cloud-agents/">Read the MCP setup recipe</MoreLink>
                <a className="fx-more" href="/llms.txt">
                  Open fibe.gg/llms.txt
                </a>
              </div>
            </div>
            <ShowcaseReel ids={['mcp-and-llms-txt', 'cloud-agents-on-the-go']} compact />
          </div>
        </section>

        <section
          id="fibe-agents"
          className={`fx-band fx-band--dark ${styles.onDark} ${styles.anchor}`}
          aria-labelledby="mobile-heading"
        >
          <div className={`fx-wrap ${styles.split}`}>
            <div className={styles.splitText}>
              <h2 id="mobile-heading" className={`fx-headline ${styles.twoLine}`}>
                Always on, 24/7.
                <span className="fx-quiet"> Right in your pocket.</span>
              </h2>
              <p className="fx-lede">
                Your cloud Agents stay alive on your hardware even when your laptop is closed. Open{' '}
                <strong>Fibe Agents</strong> on iPhone, iPad, Mac, Android, Windows, or Linux (Apple Watch and Wear OS coming soon), or log in from any browser, to
                check progress, review visual reports, and steer live changes.
              </p>
              <PointList items={MOBILE_POINTS} />
              <div className="fx-actions">
                <Link className="button button--primary button--lg" to="/early-access/">
                  Join Fibe Agents early access
                </Link>
                <MoreLink to="/ecosystem/">Explore Fibe Agents</MoreLink>
              </div>
            </div>
            <div className={styles.phones}>
              <img
                className={styles.phone}
                src="/img/ecosystem/agents-rich.jpg"
                alt="Fibe Agents on iPhone showing a rich structured Agent reply with a status table, chart, health check, and activity timeline"
                data-caption="Fibe Agents on iPhone: live status table, chart, health check, and activity timeline."
                width="460"
                height="1000"
                loading="lazy"
                decoding="async"
              />
              <img
                className={styles.phone}
                src="/img/ecosystem/agents-manage.jpg"
                alt="Fibe Agents on iPhone showing one-tap controls to configure settings, authenticate, restart, stop, or duplicate a cloud Agent"
                data-caption="Fibe Agents on iPhone: one-tap controls to configure, authenticate, restart, or stop an Agent."
                width="460"
                height="1000"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </section>

        <section
          id="editions"
          className={`fx-band fx-band--alt ${styles.onAlt} ${styles.anchor}`}
          aria-labelledby="editions-heading"
        >
          <div className="fx-wrap">
            <div className="fx-center">
              <h2 id="editions-heading" className={`fx-headline ${styles.twoLine}`}>
                Start free with Community.
                <span className="fx-quiet"> Scale to your team with Enterprise.</span>
              </h2>
              <p className="fx-lede">
                Everything you need for personal 24/7 cloud Agents is free in Fibe Community. Upgrade to Enterprise when
                your whole team shares Agents and automated schedules.
              </p>
            </div>
            <div className={styles.editions}>
              {EDITIONS.map((edition) => (
                <article key={edition.id} className={styles.edition} aria-labelledby={`ca-${edition.id}`}>
                  <ProductBadge product={edition.id} />
                  <h3 id={`ca-${edition.id}`} className="fx-title">
                    {edition.name}
                  </h3>
                  <p className={styles.pitch}>{edition.pitch}</p>
                  {edition.id === 'enterprise' && (
                    <p className={styles.pricingCallout}>
                      Pay only per Host and per Team — never per team member or CPU core.
                    </p>
                  )}
                  <p className={styles.stack}>{edition.stack}</p>
                  <ul className={styles.rows}>
                    {edition.rows.map((row) => (
                      <li key={row} className={row === edition.lead ? styles.rowLead : undefined}>
                        {row}
                      </li>
                    ))}
                  </ul>
                  <Link className="button button--primary" to={edition.href}>
                    {edition.cta}
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="fx-band" aria-labelledby="close-heading">
          <div className="fx-wrap">
            <EarlyAccessBand
              id="close-heading"
              title="Try Fibe Agents on your phone."
              lede="Request a personal Fibe Community environment and beta invites for Fibe Agents across iPhone, iPad, Mac, Android, Windows, and Linux. Apple Watch and Wear OS support are coming soon."
              links={[
                {label: 'Set up a Cloud Agent', to: '/getting-started/cloud-agents/'},
                {label: 'Developer & CI/CD view', to: '/agents/'},
              ]}
            />
          </div>
        </section>
      </main>
    </Layout>
  );
}

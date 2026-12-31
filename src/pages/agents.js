import React from 'react';
import ProductScreens from '@site/src/components/site/ProductScreens';
import ProductHero from '@site/src/components/site/ProductHero';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import CloudAgentDemo from '@site/src/components/CloudAgentDemo';
import ShowcaseReel from '@site/src/components/ShowcaseReel';
import MoreLink, {Chevron} from '@site/src/components/site/MoreLink';
import EarlyAccessBand from '@site/src/components/site/EarlyAccessBand';
import PageSeo from '@site/src/components/site/PageSeo';
import {ENVIRONMENT_POINTS, MOBILE_POINTS, AUTOMATION_POINTS, CAPABILITIES, MORE} from '@site/src/data/agents';
import styles from './agents.module.css';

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

export default function Agents() {
  return (
    <Layout
      title="Developer & CI/CD Agents"
      description="Mirror your local coding Agent setup—providers, skills, rules, mounted files, and MCP servers—running 24/7 in the cloud, steered from mobile and wired into CI/CD."
    >
      <PageSeo
        path="/agents/"
        title="Developer & CI/CD Agents"
        description="Mirror your local coding Agent setup—providers, skills, rules, mounted files, and MCP servers—running 24/7 in the cloud, steered from mobile and wired into CI/CD."
        ogTitle="Developer & CI/CD Agents | Fibe"
        ogDescription="Launch tailored AI coding Agents in the cloud with providers, skills, files, and MCP—available 24/7, controlled from mobile, and connected to CI/CD."
        breadcrumbs={[
          {name: 'Home', path: '/'},
          {name: 'Developer & CI/CD Agents', path: '/agents/'},
        ]}
      />

      <header className="fx-band fx-hero">
        <ProductHero
          title="Your coding Agent."
          subtitle="Ready for CI."
          image="agents"
          alt="The checkout Agent’s configuration in Fibe and a list of coding Agents on iPhone."
          artwork={<ProductScreens back="agent" front="directory" />}
        >
          <p className="fx-lede">
            Run your Agent on a Host with the provider, rules, files, skills and MCP servers you already use.
            Connect it to CI, then review changes in a live, multi-repository Playground from your browser or phone.
          </p>
          <div className="fx-actions">
            <Link className="button button--primary button--lg" to="/early-access/">
              Join early access
            </Link>
            <MoreLink to="/concepts/agents/">Configure an Agent</MoreLink>
            <MoreLink to="/ecosystem/">Mobile &amp; desktop apps</MoreLink>
          </div>
        </ProductHero>
        <div className="fx-wrap">
          <CloudAgentDemo />
        </div>
      </header>

      <main>
        <section id="environment" className={`fx-band fx-band--alt ${styles.onAlt} ${styles.anchor}`} aria-labelledby="env-heading">
          <div className={`fx-wrap ${styles.split}`}>
            <div className={styles.splitText}>
              <h2 id="env-heading" className={`fx-headline ${styles.twoLine}`}>
                Your local setup.
                <span className="fx-quiet"> Running in the cloud.</span>
              </h2>
              <p className="fx-lede">
                Everything developers tune on their laptops transfers cleanly into a repeatable cloud Agent—no
                stripped-down chat window, no rebuilding toolchains by hand.
              </p>
              <PointList items={ENVIRONMENT_POINTS} />
              <div className="fx-actions">
                <MoreLink to="/advanced/agent-defaults/">Agent Defaults</MoreLink>
                <MoreLink to="/concepts/agent-presets/">Agent Presets</MoreLink>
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
              <figcaption>Create Agent: choose a provider, auth mode, and scoped Fibe API key.</figcaption>
            </figure>
          </div>
        </section>

        <section
          id="mobile"
          className={`fx-band fx-band--dark ${styles.onDark} ${styles.anchor}`}
          aria-labelledby="mobile-heading"
        >
          <div className={`fx-wrap ${styles.split}`}>
            <div className={styles.splitText}>
              <h2 id="mobile-heading" className={`fx-headline ${styles.twoLine}`}>
                Always on.
                <span className="fx-quiet"> Right in your pocket.</span>
              </h2>
              <p className="fx-lede">
                Your Agents stay alive on your Hosts even when your laptop is closed. Open Fibe Agents on iPhone, iPad, Mac,
                Android, Windows, or Linux (Apple Watch and Wear OS coming soon) to stream answers, make changes in live Playgrounds, and steer the next step.
              </p>
              <PointList items={MOBILE_POINTS} />
              <div className="fx-actions">
                <MoreLink to="/videos/getting-started/hosts-and-agents/">Watch the Host setup</MoreLink>
                <MoreLink to="/ecosystem/">Explore Fibe Agents app</MoreLink>
                <MoreLink to="/early-access/">Get early access</MoreLink>
              </div>
            </div>
            <div className={styles.phones}>
              <img
                className={styles.phone}
                src="/img/ecosystem/agents-rich.jpg"
                alt="Fibe Agents on iPhone showing a rich Agent reply with a CPU chart, Playground status table, disk usage, health check and activity timeline"
                data-caption="Fibe Agents on iPhone: Playground status, CPU usage, disk space and activity."
                width="460"
                height="1000"
                loading="lazy"
                decoding="async"
              />
              <img
                className={styles.phone}
                src="/img/ecosystem/agents-manage.jpg"
                alt="Fibe Agents on iPhone showing Pin, Rename, Restart, Settings, Stop and Delete for checkout-agent"
                data-caption="Fibe Agents on iPhone with actions to pin, rename, restart, stop or delete an Agent."
                width="460"
                height="1000"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </section>

        <section id="automation" className={`fx-band ${styles.anchor}`} aria-labelledby="auto-heading">
          <div className={`fx-wrap ${styles.split} ${styles.splitReverse}`}>
            <div className={styles.splitText}>
              <h2 id="auto-heading" className={`fx-headline ${styles.twoLine}`}>
                Connected to CI/CD.
                <span className="fx-quiet"> Ready 24/7.</span>
              </h2>
              <p className="fx-lede">
                Ask an Agent to review each pull request. On Enterprise, run tests first and send the logs
                to an Agent when a watched service fails.
              </p>
              <PointList items={AUTOMATION_POINTS} />
              <div className="fx-actions">
                <MoreLink to="/concepts/agents/#trigger-an-agent">Agent triggers</MoreLink>
                <MoreLink to="/concepts/tasks/">Tasks &amp; CI triggers</MoreLink>
                <MoreLink to="/sdk/intro/">SDK, CLI &amp; MCP</MoreLink>
              </div>
            </div>
            <figure className={`fx-media ${styles.splitMedia}`}>
              <img
                src="/img/screens/enterprise/schedule.jpg"
                alt="A pull request from fix/retry triggers checkout-web tests on dev-host, with checkout-agent assigned to failures"
                width="2016"
                height="1650"
                loading="lazy"
                decoding="async"
              />
              <figcaption>Run tests on pull requests and send failure logs straight to an Agent.</figcaption>
            </figure>
          </div>
        </section>

        <section id="stack" className={`fx-band fx-band--alt ${styles.anchor}`} aria-labelledby="stack-heading">
          <div className={`fx-wrap ${styles.indexLayout}`}>
            <div className={styles.indexHead}>
              <h2 id="stack-heading" className="fx-headline">
                Built like your workstation.
              </h2>
              <p className="fx-lede">
                Every configuration layer, trigger, and sharing primitive behind self-hosted cloud Agents.
              </p>
            </div>
            <ul className={styles.index}>
              {CAPABILITIES.map(({title, blurb, href, enterprise}) => (
                <li key={title}>
                  <Link to={href} className={styles.row}>
                    <span className={styles.rowTitle}>
                      {title}
                      {enterprise && <span className={styles.tag}>Enterprise</span>}
                    </span>
                    <span className={styles.rowBlurb}>{blurb}</span>
                    <Chevron className={styles.chevron} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="workflow-films" className={`fx-band ${styles.anchor}`} aria-labelledby="agents-films-heading">
          <div className="fx-wrap fx-center">
            <h2 id="agents-films-heading" className={`fx-headline ${styles.twoLine}`}>
              See the whole workflow.
              <span className="fx-quiet"> From setup to your phone.</span>
            </h2>
            <p className="fx-lede">
              Watch an assistant connect through <code>fibe.gg/llms.txt</code> and MCP, launch a live Playground from
              Docker Compose, and hand off work to a 24/7 Cloud Agent you can steer from anywhere.
            </p>
            <ShowcaseReel />
          </div>
        </section>

        <section className="fx-band fx-band--alt" aria-labelledby="close-heading">
          <div className="fx-wrap">
            <EarlyAccessBand
              id="close-heading"
              title="Check on a build from your phone."
              lede="Request a personal Fibe Community environment and Fibe Agents beta invites for iPhone, iPad, Mac, Android, Windows, and Linux. Apple Watch and Wear OS support are coming soon."
              links={[
                {label: 'Get started', to: '/getting-started/'},
                {label: 'Read the Agents guide', to: '/concepts/agents/'},
              ]}
            />
          </div>
        </section>
      </main>
    </Layout>
  );
}

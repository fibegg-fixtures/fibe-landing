import React from 'react';
import ProductHero from '@site/src/components/site/ProductHero';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import IsolationDemo from '@site/src/components/IsolationDemo';
import MoreLink, {Chevron} from '@site/src/components/site/MoreLink';
import EarlyAccessBand from '@site/src/components/site/EarlyAccessBand';
import PageSeo from '@site/src/components/site/PageSeo';
import {VPC_POINTS, KEY_POINTS, LOCAL_POINTS, LAYERS, MORE} from '@site/src/data/security';
import styles from './security.module.css';

function PointList({items, className}) {
  return (
    <ul className={`${styles.points} ${className || ''}`}>
      {items.map(([term, text]) => (
        <li key={term}>
          <strong>{term}</strong>
          <span>{text}</span>
        </li>
      ))}
    </ul>
  );
}

export default function Security() {
  return (
    <Layout
      title="Security & Isolation"
      description="Run AI coding Agents inside private VPCs with operator security groups, resource-level Fibe API keys, and local models—all the way to fully offline operation."
    >
      <PageSeo
        path="/security/"
        title="Security & Isolation"
        description="Run AI coding Agents inside private VPCs with operator security groups, resource-level Fibe API keys, and local models—all the way to fully offline operation."
        ogTitle="Security & Isolation | Fibe"
        ogDescription="Granular isolated environments for AI coding Agents: private VPC Hosts, resource-scoped Fibe API keys, local models, and fully offline operation."
        breadcrumbs={[
          {name: 'Home', path: '/'},
          {name: 'Security & Isolation', path: '/security/'},
        ]}
      />

      <header className="fx-band fx-hero">
        <ProductHero
          title="Your network."
          subtitle="Your boundaries."
          image="security"
          alt="A compact Host with an Ethernet cable unplugged beside its network port"
        >
          <p className="fx-lede">
            Decide which resources your Agents can access. Set network rules on your Hosts and scope each Fibe
            API key. Run in a private VPC or bring your models and dependencies inside for offline work.
          </p>
          <div className="fx-actions">
            <Link className="button button--primary button--lg" to="/early-access/">
              Join early access
            </Link>
            <MoreLink to="/getting-started/">Self-host Fibe</MoreLink>
            <MoreLink to="/enterprise/">Enterprise guide</MoreLink>
          </div>
        </ProductHero>
        <div className="fx-wrap">
          <IsolationDemo />
        </div>
      </header>

      <main>
        <section id="vpc" className={`fx-band fx-band--alt ${styles.onAlt} ${styles.anchor}`} aria-labelledby="vpc-heading">
          <div className={`fx-wrap ${styles.split}`}>
            <div className={styles.splitText}>
              <h2 id="vpc-heading" className={`fx-headline ${styles.twoLine}`}>
                Any VPC.
                <span className="fx-quiet"> Your firewall rules.</span>
              </h2>
              <p className="fx-lede">
                A Host is any Linux server with Docker and SSH—in a public cloud, an on-prem rack, or a private VPC with
                no public IP. Operators set every security group, CIDR allowlist, and route.
              </p>
              <PointList items={VPC_POINTS} />
              <div className="fx-actions">
                <MoreLink to="/concepts/hosts/">How Hosts work</MoreLink>
                <MoreLink to="/concepts/self-hosted/">Self-hosted operation</MoreLink>
              </div>
            </div>
            <figure className={`fx-media ${styles.splitMedia} ${styles.portrait}`}>
              <img
                src="/img/screens/community/host-autoconnect.jpg"
                alt="Automatic connection for preview.example.com with a certificate email and an example Host address"
                width="1830"
                height="1230"
                loading="lazy"
                decoding="async"
              />
              <figcaption>Connect a Host on your public cloud, on-prem rack, or private VPC.</figcaption>
            </figure>
          </div>
        </section>

        <section id="api-keys" className={`fx-band ${styles.anchor}`} aria-labelledby="keys-heading">
          <div className={`fx-wrap ${styles.split} ${styles.splitReverse}`}>
            <div className={styles.splitText}>
              <h2 id="keys-heading" className={`fx-headline ${styles.twoLine}`}>
                Least privilege.
                <span className="fx-quiet"> Scoped per resource.</span>
              </h2>
              <p className="fx-lede">
                Never hand an Agent your personal login or cluster-wide admin tokens. Pair each Agent with a dedicated
                Fibe API key scoped to the exact workspace and resource actions it needs.
              </p>
              <PointList items={KEY_POINTS} />
              <div className="fx-actions">
                <MoreLink to="/advanced/api-keys/">API keys and scopes</MoreLink>
                <MoreLink to="/concepts/agents/">Agent credentials</MoreLink>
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
              <figcaption>Scope each Agent’s API key to only the workspace resources it needs.</figcaption>
            </figure>
          </div>
        </section>

        <section
          id="local-models"
          className={`fx-band fx-band--dark ${styles.onDark} ${styles.anchor}`}
          aria-labelledby="local-heading"
        >
          <div className={`fx-wrap ${styles.split}`}>
            <div className={styles.splitText}>
              <h2 id="local-heading" className={`fx-headline ${styles.twoLine}`}>
                Local models.
                <span className="fx-quiet"> Your hardware.</span>
              </h2>
              <p className="fx-lede">
                Connect an Agent to a model server on your network.
                For offline work, bring the rest of the toolchain inside your network too.
              </p>
              <PointList items={LOCAL_POINTS} />
              <div className="fx-actions">
                <MoreLink to="/concepts/agents/">Configure Agents</MoreLink>
                <MoreLink to="/ecosystem/">Inspect fibe-agent-go</MoreLink>
              </div>
            </div>
            <figure className={`fx-media ${styles.splitMedia}`}>
              <img
                src="/img/screens/community/opencode.jpg"
                alt="OpenCode selected with a read-only Fibe API key for the checkout project"
                width="1680"
                height="1025"
                loading="lazy"
                decoding="async"
              />
              <figcaption>Point OpenCode or Pi at a local model server running on your own GPU.</figcaption>
            </figure>
          </div>
        </section>

        <section id="layers" className={`fx-band fx-band--alt ${styles.anchor}`} aria-labelledby="layers-heading">
          <div className={`fx-wrap ${styles.indexLayout}`}>
            <div className={styles.indexHead}>
              <h2 id="layers-heading" className="fx-headline">
                Defense in depth.
              </h2>
              <p className="fx-lede">
                Every control needed to contain, govern, and audit coding Agents—from a single self-hosted server to
                regulated Enterprise Teams.
              </p>
            </div>
            <ul className={styles.index}>
              {LAYERS.map(({title, blurb, href, enterprise}) => (
                <li key={href}>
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

        <section className="fx-band" aria-labelledby="close-heading">
          <div className="fx-wrap">
            <EarlyAccessBand
              id="close-heading"
              title="Run Agents on your own terms."
              lede="Sign up for mobile and desktop app beta invites and release updates. You can already run Fibe Community on your own network for free."
              links={[
                {label: 'Deploy Community', to: '/getting-started/docker-compose-community/'},
                {label: 'Enterprise guide', to: '/enterprise/'},
              ]}
            />
          </div>
        </section>
      </main>
    </Layout>
  );
}

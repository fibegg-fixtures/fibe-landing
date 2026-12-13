import React from 'react';
import Layout from '@theme/Layout';
import MoreLink, {Chevron} from '@site/src/components/site/MoreLink';
import EarlyAccessForm from '@site/src/components/site/EarlyAccessForm';
import ProductBadge from '@site/src/components/site/ProductBadge';
import PageSeo from '@site/src/components/site/PageSeo';
import styles from './early-access.module.css';

const BENEFITS = [
  [
    'Apple app beta invites',
    'Early access to Fibe Hosts and Fibe Agents on iPhone, iPad, and Mac (Apple Watch coming soon).',
  ],
  [
    'Hands-on invites & previews',
    'Occasional early access drops and new capabilities before general release.',
  ],
  [
    'Release updates, zero noise',
    'Major Community, Enterprise, and self-hosted cloud marketplace milestones only.',
  ],
];

export default function EarlyAccess() {
  return (
    <Layout
      title="Early access"
      description="Join Fibe early access for Fibe Hosts and Fibe Agents Apple app invites, hands-on access, and upcoming releases—or self-host Fibe Community for free."
    >
      <PageSeo
        path="/early-access/"
        title="Early access"
        description="Join Fibe early access for Fibe Hosts and Fibe Agents Apple app invites, hands-on access, and upcoming releases—or self-host Fibe Community for free."
        breadcrumbs={[
          {name: 'Home', path: '/'},
          {name: 'Early access', path: '/early-access/'},
        ]}
      />
      <main>
        <section className={`fx-band ${styles.band}`} aria-labelledby="early-access-heading">
          <div className={`fx-wrap ${styles.heroSplit}`}>
            <div className={styles.heroCopy}>
              <p className="fx-eyebrow">Early access</p>
              <h1 id="early-access-heading" className={`fx-display ${styles.title}`}>
                Early access.
                <span className="fx-quiet"> Apps, access &amp; updates.</span>
              </h1>
              <p className="fx-lede">
                Leave your email for Fibe Hosts and Fibe Agents invites on iPhone, iPad, and Mac (Apple Watch coming
                soon), hands-on access, and upcoming platform releases.
              </p>

              <div className={styles.formWrap}>
                <EarlyAccessForm
                  variant="light"
                  note="No spam, unsubscribe anytime"
                  showPoweredBy
                />
              </div>

              <ul className={styles.benefits}>
                {BENEFITS.map(([term, desc]) => (
                  <li key={term}>
                    <strong>{term}</strong>
                    <span>{desc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.showcase}>
              <div className={styles.showcaseHead}>
                <ProductBadge product="hosts" size={24} />
                <ProductBadge product="agents" size={24} />
              </div>
              <div className={styles.phones}>
                <img
                  src="/img/ecosystem/hosts-machines.jpg"
                  alt="Fibe Hosts on iPhone showing the machine inventory with vCPU, memory totals, and running virtual machines"
                  width="460"
                  height="1000"
                  loading="eager"
                  decoding="async"
                />
                <img
                  src="/img/ecosystem/agents-rich.jpg"
                  alt="Fibe Agents on iPhone showing a rich structured Agent reply with a Playground status table, disk chart, health check, and activity timeline"
                  width="460"
                  height="1000"
                  loading="eager"
                  decoding="async"
                />
              </div>
            </div>
          </div>

          <div className={`fx-wrap ${styles.paths}`}>
            <div className={styles.path}>
              <h2 id="request-heading" className={styles.pathTitle}>
                Request app beta access
              </h2>
              <p>Tell us briefly what you&rsquo;re building and which Apple devices you use. We read every request.</p>
              <a className="fx-more" href="mailto:beta@fibe.gg?subject=Fibe%20app%20beta%20access%20request">
                Email beta@fibe.gg
                <Chevron />
              </a>
            </div>
            <div className={styles.path}>
              <ProductBadge product="community" size={22} />
              <h2 className={styles.pathTitle}>Self-host Community</h2>
              <p>Free single-container install on any Linux server with SQLite and built-in storage.</p>
              <div className={styles.pathLinks}>
                <MoreLink to="/getting-started/docker-compose-community/">Community install</MoreLink>
              </div>
            </div>
            <div className={styles.path}>
              <ProductBadge product="enterprise" size={22} />
              <h2 className={styles.pathTitle}>Self-host Enterprise</h2>
              <p>Deploy Enterprise on Linux for Teams, Tasks, Library, and Audit Logs. Pay only per Host and per Team.</p>
              <div className={styles.pathLinks}>
                <MoreLink to="/getting-started/docker-compose-enterprise/">Enterprise install</MoreLink>
              </div>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}

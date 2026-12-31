import React from 'react';
import Layout from '@theme/Layout';
import MoreLink, {Chevron} from '@site/src/components/site/MoreLink';
import EarlyAccessForm from '@site/src/components/site/EarlyAccessForm';
import ProductHero from '@site/src/components/site/ProductHero';
import ProductBadge from '@site/src/components/site/ProductBadge';
import PageSeo from '@site/src/components/site/PageSeo';
import styles from './early-access.module.css';

export default function EarlyAccess() {
  return (
    <Layout
      title="Early access"
      description="Request a personal Fibe Community environment and an invitation to test Fibe Agents."
    >
      <PageSeo
        path="/early-access/"
        title="Early access"
        description="Request a personal Fibe Community environment and an invitation to test Fibe Agents."
        breadcrumbs={[
          {name: 'Home', path: '/'},
          {name: 'Early access', path: '/early-access/'},
        ]}
      />
      <main>
        <header className="fx-band fx-hero">
          <ProductHero
            title="Early access to"
            subtitle="Fibe Community."
            image="early-access"
            alt="Fibe Agents on iPhone showing Host setup and a Playground status report."
            artwork={
              <div className={styles.showcase}>
                <div className={styles.showcaseHead}>
                  <ProductBadge product="agents" size={24} />
                </div>
                <div className={styles.phones}>
                  <img
                    src="/img/ecosystem/agents-setup.jpg"
                    alt="Fibe Agents on iPhone offering a nearby Mac mini for setup over SSH"
                    data-caption="Fibe Agents on iPhone · Select a computer for guided setup."
                    width="460"
                    height="1000"
                    loading="eager"
                    decoding="async"
                  />
                  <img
                    src="/img/ecosystem/agents-rich.jpg"
                    alt="Fibe Agents on iPhone showing a rich structured Agent reply with a Playground status table, disk chart, health check, and activity timeline"
                    data-caption="Fibe Agents on iPhone: live Playground status, charts, and activity timeline."
                    width="460"
                    height="1000"
                    loading="eager"
                    decoding="async"
                  />
                </div>
              </div>
            }
          >
            <p className="fx-lede">
              Request a personal Fibe Community environment and a Fibe Agents beta invite.
              We’ll email setup instructions when your environment is ready.
            </p>

            <div className={styles.formWrap}>
              <EarlyAccessForm />
            </div>

            <p className={styles.updates}>
              Beta environments have no automatic backups. Keep a separate copy of your work.
            </p>
          </ProductHero>
        </header>
        <section className={`fx-band ${styles.band}`} aria-label="More ways to get started">
          <div className={`fx-wrap ${styles.paths}`}>
            <div className={styles.path}>
              <h2 id="request-heading" className={styles.pathTitle}>
                Request a beta invite by email
              </h2>
              <p>Tell us briefly what you&rsquo;re building and which mobile or desktop devices you use. We read every request.</p>
              <a className="fx-more" href="mailto:beta@fibe.gg?subject=Fibe%20app%20beta%20access%20request">
                Email beta@fibe.gg
                <Chevron />
              </a>
            </div>
            <div className={styles.path}>
              <h2 className={styles.pathTitle}>Self-host Community</h2>
              <p>Get started free on Linux with a single container, SQLite and local storage. No invitation needed.</p>
              <div className={styles.pathLinks}>
                <MoreLink to="/getting-started/docker-compose-community/">Community install</MoreLink>
              </div>
            </div>
            <div className={styles.path}>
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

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
      description="Join Fibe early access for Fibe Hosts and Fibe Agents invites across iPhone, iPad, Mac, Android, Windows, and Linux, plus upcoming releases—or self-host Fibe Community for free."
    >
      <PageSeo
        path="/early-access/"
        title="Early access"
        description="Join Fibe early access for Fibe Hosts and Fibe Agents invites across iPhone, iPad, Mac, Android, Windows, and Linux, plus upcoming releases—or self-host Fibe Community for free."
        breadcrumbs={[
          {name: 'Home', path: '/'},
          {name: 'Early access', path: '/early-access/'},
        ]}
      />
      <main>
        <header className="fx-band fx-hero">
          <ProductHero
            title="Early access to"
            subtitle="the Fibe apps."
            image="early-access"
            alt="Fibe Hosts and Fibe Agents on iPhone showing virtual machines and a Playground status report."
            artwork={
              <div className={styles.showcase}>
                <div className={styles.showcaseHead}>
                  <ProductBadge product="hosts" size={24} />
                  <ProductBadge product="agents" size={24} />
                </div>
                <div className={styles.phones}>
                  <img
                    src="/img/ecosystem/hosts-machines.jpg"
                    alt="Fibe Hosts on iPhone showing the machine inventory across Linux and Mac Hosts with live virtual machine statuses"
                    data-caption="Fibe Hosts on iPhone: virtual machines across Linux and Mac Hosts at a glance."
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
              Sign up for Early Access invites to Fibe Hosts and Fibe Agents on iPhone, iPad, Mac, Android, Windows, and Linux.
              Apple Watch and Wear OS support are coming soon.
            </p>

            <div className={styles.formWrap}>
              <EarlyAccessForm showPoweredBy />
            </div>

            <p className={styles.updates}>
              We’ll also email you about hands-on previews, major Community and Enterprise releases, and
              cloud marketplace availability.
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

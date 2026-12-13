import React from 'react';
import Layout from '@theme/Layout';
import MoreLink, {Chevron} from '@site/src/components/site/MoreLink';
import styles from './early-access.module.css';

export default function EarlyAccess() {
  return (
    <Layout
      title="Early access"
      description="Join Fibe early access for Fibe Hosts and Fibe Agents Apple app invites, hands-on access, and upcoming releases—or self-host Fibe Community for free."
    >
      <main>
        <section className={`fx-band ${styles.band}`} aria-labelledby="early-access-heading">
          <div className="fx-wrap fx-wrap--narrow fx-center">
            <h1 id="early-access-heading" className={`fx-display ${styles.title}`}>
              Early access.
              <span className="fx-quiet"> Apps, access &amp; updates.</span>
            </h1>
            <p className="fx-lede">
              Leave your email for early access to Fibe Hosts and Fibe Agents (iPhone, iPad, Mac; Apple Watch coming
              soon), hands-on invites, and upcoming platform releases.
            </p>

            <form
              className={styles.form}
              action="https://buttondown.com/api/emails/embed-subscribe/Fibe"
              method="post"
              target="_blank"
            >
              <label className="fx-sr-only" htmlFor="bd-email">
                Email address
              </label>
              <div className={styles.field}>
                <input
                  type="email"
                  name="email"
                  id="bd-email"
                  placeholder="name@email.com"
                  className={styles.input}
                  required
                  autoComplete="email"
                />
                <button type="submit" className={`button button--primary ${styles.submit}`}>
                  Join early access
                </button>
              </div>
              <p className={styles.error}>Enter an email address such as name@email.com.</p>
            </form>
            <p className={styles.note}>
              <a href="https://buttondown.com/Fibe" target="_blank" rel="noopener noreferrer">
                Powered by Buttondown
              </a>
            </p>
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
              <h2 className={styles.pathTitle}>Self-host Community</h2>
              <p>Free single-container install on any Linux server with SQLite and built-in storage.</p>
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

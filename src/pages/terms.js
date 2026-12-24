import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import PageSeo from '@site/src/components/site/PageSeo';

export default function TermsPage() {
  return (
    <Layout
      title="Terms of Service"
      description="Terms of Service for fibe.gg, Fibe self-hosted software, and Fibe companion apps."
    >
      <PageSeo
        path="/terms/"
        title="Terms of Service"
        description="Terms of Service for fibe.gg, Fibe self-hosted software, and Fibe companion apps."
        breadcrumbs={[
          {name: 'Home', path: '/'},
          {name: 'Terms of Service', path: '/terms/'},
        ]}
      />
      <main className="fx-band">
        <div className="fx-wrap" style={{maxWidth: '48rem'}}>
          <p className="fx-eyebrow">Legal</p>
          <h1 className="fx-headline" style={{marginBottom: '0.75rem'}}>Terms of Service</h1>
          <p className="fx-quiet" style={{marginBottom: '2rem'}}>
            Effective date: <time dateTime="2026-12-24">2026-12-24</time> ·{' '}
            <Link to="/privacy/">Privacy Policy</Link>
          </p>

          <section id="website" style={{marginBottom: '2rem'}}>
            <h2>1. Public website and documentation</h2>
            <p>
              <code>fibe.gg</code> provides documentation, guides, schemas, and product information
              for Fibe software. Documentation is provided &ldquo;as is&rdquo; without warranties of
              any kind. Open-source repositories published under{' '}
              <a href="https://github.com/fibegg" rel="noopener noreferrer">
                github.com/fibegg
              </a>{' '}
              are governed by their respective repository licenses.
            </p>
          </section>

          <section id="self-hosted" style={{marginBottom: '2rem'}}>
            <h2>2. Self-hosted software, beta environments, and operator responsibility</h2>
            <p>
              Fibe Community and Fibe Enterprise are self-hosted software that you deploy and
              operate on your own servers and Hosts. You are responsible for securing your
              infrastructure, backups, credentials, API keys, and connected Git or AI provider
              accounts, and for complying with the terms of any third-party providers you connect.
            </p>
            <p>
              If you receive an optional personal Fibe Community beta environment through{' '}
              <Link to="/early-access/">Early access</Link>, that environment is provided
              &ldquo;as is&rdquo; for evaluation with no uptime guarantee and no automatic backups;
              keep a separate copy of your work and do not rely on beta environments for production
              workloads.
            </p>
            <p>
              When accessing a self-hosted Fibe installation operated by an organization or
              administrator, access and service terms are provided by that installation&rsquo;s
              operator. Protect your credentials and recovery codes; you are responsible for
              operations authorized by your account and API keys.
            </p>
          </section>

          <section id="enterprise" style={{marginBottom: '2rem'}}>
            <h2>3. Fibe Enterprise licensing</h2>
            <p>
              Fibe Community is free to self-host. Commercial use of Fibe Enterprise features
              (including Playguard automation, new Teams, and automatic updates) requires a valid
              Enterprise license key within the licensed Host and Team limits agreed with Fibe.
            </p>
          </section>

          <section id="liability" style={{marginBottom: '2rem'}}>
            <h2>4. Limitation of liability</h2>
            <p>
              Fibe software orchestrates containers, builds, and AI Agents directly on Hosts you
              configure. To the maximum extent permitted by applicable law, fibe.gg and its
              contributors are not liable for indirect, incidental, special, or consequential
              damages, data loss, or third-party provider charges resulting from operating
              self-hosted workloads or Agents.
            </p>
          </section>

          <section id="contact">
            <h2>5. Contact</h2>
            <p>
              Questions about these terms or Fibe Enterprise licensing can be sent to{' '}
              <a href="mailto:support@fibe.gg">support@fibe.gg</a>.
            </p>
          </section>
        </div>
      </main>
    </Layout>
  );
}

import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import PageSeo from '@site/src/components/site/PageSeo';

export default function PrivacyPage() {
  return (
    <Layout
      title="Privacy Policy"
      description="Privacy Policy for fibe.gg, Fibe self-hosted installations, and Fibe companion apps."
    >
      <PageSeo
        path="/privacy/"
        title="Privacy Policy"
        description="Privacy Policy for fibe.gg, Fibe self-hosted installations, and Fibe companion apps."
        breadcrumbs={[
          {name: 'Home', path: '/'},
          {name: 'Privacy Policy', path: '/privacy/'},
        ]}
      />
      <main className="fx-band">
        <div className="fx-wrap" style={{maxWidth: '48rem'}}>
          <p className="fx-eyebrow">Legal</p>
          <h1 className="fx-headline" style={{marginBottom: '0.75rem'}}>Privacy Policy</h1>
          <p className="fx-quiet" style={{marginBottom: '2rem'}}>
            Effective date: <time dateTime="2026-12-16">2026-12-16</time> ·{' '}
            <Link to="/terms/">Terms of Service</Link>
          </p>

          <section id="website" style={{marginBottom: '2rem'}}>
            <h2>1. Public website (fibe.gg)</h2>
            <p>
              <code>fibe.gg</code> is a static documentation and product site. It does not require
              an account, does not set advertising cookies, and does not sell personal information.
              Standard web server and CDN logs (such as IP address, requested URL, and user agent)
              are processed by our edge provider (Cloudflare) for security and reliability.
            </p>
            <p>
              The Early Access form sends your email address directly to Buttondown. If you
              subscribe to updates or request Early Access via{' '}
              <Link to="/early-access/">/early-access/</Link> or email{' '}
              <a href="mailto:support@fibe.gg">support@fibe.gg</a>, your email address is used only
              to send the updates or reply to your request. You can unsubscribe or ask for deletion
              at any time by contacting <a href="mailto:support@fibe.gg">support@fibe.gg</a>.
            </p>
          </section>

          <section id="apps" style={{marginBottom: '2rem'}}>
            <h2>2. Fibe companion apps (Fibe Agents and Fibe Hosts)</h2>
            <p>
              Fibe Agents and Fibe Hosts connect directly from your device to the self-hosted Fibe
              installation and Hosts you configure. Credentials, API keys, and SSH keys are stored
              locally on your device (such as Apple Keychain or your operating system keychain) and
              are never transmitted to fibe.gg. The companion apps do not include third-party
              advertising SDKs or behavioral analytics tracking.
            </p>
          </section>

          <section id="self-hosted" style={{marginBottom: '2rem'}}>
            <h2>3. Self-hosted Fibe installations</h2>
            <p>
              Each self-hosted Fibe installation (Community or Enterprise) is operated by its own
              administrator. Contact that operator regarding their privacy, backup, export, and
              retention practices.
            </p>
            <ul>
              <li>
                <strong>Account and security:</strong> A self-hosted installation stores account
                records, password hashes, session history, preferences, and security audit events in
                its own local database. Configured email delivery handles account confirmation and
                password recovery.
              </li>
              <li>
                <strong>Content and sharing:</strong> Resources are scoped to personal accounts or
                Teams. Configured Hosts, Git providers, and AI providers receive the requests and
                content needed for operations members explicitly initiate.
              </li>
              <li>
                <strong>Cookies:</strong> Self-hosted installations use session and CSRF cookies to
                protect accounts and store display preferences. They do not enable third-party
                analytics tracking.
              </li>
              <li>
                <strong>Enterprise licensing and aggregate usage:</strong> Activated Fibe Enterprise
                installations validate their license key with the issuing Keygen server and send one
                daily aggregate usage count report (without user names, email addresses, Host
                addresses, Team names, installation fingerprints, or license keys). Fibe Community
                has no license checks and sends no usage reports.
              </li>
              <li>
                <strong>Third-party protections:</strong> When an operator enables Cloudflare
                Turnstile on their installation, browser challenges are verified with Cloudflare.
              </li>
            </ul>
          </section>

          <section id="contact">
            <h2>4. Contact</h2>
            <p>
              For privacy questions or deletion requests related to <code>fibe.gg</code>, email{' '}
              <a href="mailto:support@fibe.gg">support@fibe.gg</a>. For security disclosures, see{' '}
              <a href="/.well-known/security.txt">/.well-known/security.txt</a>.
            </p>
          </section>
        </div>
      </main>
    </Layout>
  );
}

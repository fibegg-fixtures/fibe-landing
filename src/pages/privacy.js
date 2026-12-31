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
            Effective date: <time dateTime="2026-12-31">2026-12-31</time> ·{' '}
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
              When you request <Link to="/early-access/">early access</Link>, Fibe stores your email
              address and setup status to manage your request and provision your beta environment.
              We use Brevo to send confirmation and setup emails. If we invite you to test Fibe
              Agents on Apple platforms, we share your email address with Apple for TestFlight;
              Android testers can join open testing via Google Play. The Buttondown newsletter
              is a separate subscription. To request deletion of your early access data, contact{' '}
              <a href="mailto:support@fibe.gg">support@fibe.gg</a>.
            </p>
          </section>

          <section id="apps" style={{marginBottom: '2rem'}}>
            <h2>2. Fibe Agents app</h2>
            <p>
              Fibe Agents (which also consolidates the retired standalone Fibe Hosts setup
              workflows) connects directly from your device to the self-hosted Fibe installation
              and Hosts you configure. Credentials, API keys, generated setup passwords, local
              installation certificates, and SSH keys are stored locally on your device (such as
              Apple Keychain or your operating system credential store) and are never transmitted
              to <code>fibe.gg</code>. The app does not include third-party advertising SDKs or
              behavioral analytics tracking. When you choose guided{' '}
              <strong>Internet via Cloudflare</strong> setup, Fibe Agents opens Cloudflare
              authorization directly in your browser so you can authorize a Cloudflare Tunnel and
              DNS routes on your own Cloudflare account; <strong>Local Network Only</strong> setup
              pins an installation-scoped private CA inside the app without contacting Cloudflare.
            </p>
            <p>
              <strong>Opt-in mobile push notifications and Live Activity updates:</strong> When an
              installation administrator enables <strong>Mobile notifications</strong> (disabled by
              default) and you enable push notifications or run Live Activities in{' '}
              <strong>Fibe Agents</strong> on iOS or Android, the app registers a device push token
              (or, on iOS, an ephemeral 8-hour ActivityKit push token for active Live Activities)
              with <code>push.fibe.gg</code> (for delivery through Apple Push Notification service
              or Firebase Cloud Messaging) and your self-hosted installation sends Ed25519-signed
              event metadata (notification type and opaque identifiers only by default, and always
              opaque for Live Activity updates). Prompts, full conversation transcripts,
              attachments, Agent names, and workspace URLs stay on your self-hosted installation. If
              you separately opt an individual device into <strong>Reply previews</strong> (off by
              default, requiring per-device consent on both the installation and relay binding),{' '}
              <code>reply_ready</code> alerts—never Live Activity updates—also carry a short
              Ed25519-signed plain-text excerpt of the saved assistant reply for transient
              forwarding to APNs or FCM; <code>push.fibe.gg</code> never stores preview text.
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
                password recovery, and configured OpenID Connect (OIDC) or Google identity providers
                authenticate sign-in and account-linking callbacks directly with that installation.
              </li>
              <li>
                <strong>Content and sharing:</strong> Resources are scoped to personal accounts or
                Teams. Configured Hosts, Git providers, and AI providers receive the requests and
                content needed for operations members explicitly initiate. Enterprise&rsquo;s
                bundled private Gitea service stays on an internal Docker network unless an
                operator explicitly configures a dedicated HTTPS origin
                (<code>FIBE_GITEA_WEB_ORIGIN</code>) and enables{' '}
                <strong>Allow Gitea web access</strong>.
              </li>
              <li>
                <strong>Agent private networks</strong> are optional. If you enable one, a VPN
                container on the Host uses your settings to connect to Tailscale, NetBird,
                ZeroTier or a WireGuard peer. The network operator can see connection metadata
                and traffic routed through that network. When you select a Vault Secret in
                Enterprise, the installation copies the credential into the Agent configuration
                when you save it.
              </li>
              <li>
                <strong>Cookies and optional operator telemetry:</strong> Self-hosted installations
                use first-party session, CSRF, and preference cookies to protect accounts and store
                display choices (with no third-party analytics cookies). Product analytics (server-side
                PostHog pageviews) and error reporting (Sentry) are disabled by default unless the
                installation administrator configures them under{' '}
                <strong>Admin → Settings → Monitoring &amp; logs</strong>, in which case events are
                sent only to the endpoints configured by that operator.
              </li>
              <li>
                <strong>Enterprise licensing and aggregate usage:</strong> Activated Fibe Enterprise
                installations validate, refresh, or release (deactivate) their license slot directly
                with the key&rsquo;s issuing Keygen server (Keygen Cloud or Fibe&rsquo;s self-hosted
                Keygen CE at <code>license.fibe.gg</code>) using the installation fingerprint and
                send one daily aggregate usage count report to PostHog (including Host/Team counts
                and optional machine registration count snapshots, without user names, email
                addresses, Host addresses, Team names, installation fingerprints, or license keys).
                Fibe Community has no license checks and sends no usage reports.
              </li>
              <li>
                <strong>Third-party protections and push relay:</strong> When an operator enables
                Cloudflare Turnstile on their installation, browser challenges are verified with
                Cloudflare. When an operator enables opt-in mobile push notifications, the
                installation sends signed opaque notification metadata to <code>push.fibe.gg</code>{' '}
                to wake subscribed iOS and Android devices (plus a short signed assistant reply
                excerpt only for individual devices that explicitly opt into reply previews, never
                persisted by the relay).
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

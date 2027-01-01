---
title: Security & Sessions
description: Two-factor authentication, security keys, workspace security policy, recovery codes, protected actions, and active sessions.
slug: /advanced/security
sidebar_position: 3
image: /img/og/advanced-security.png
keywords: [security, 2FA, two-factor, TOTP, WebAuthn, security keys, recovery codes, sudo, sessions]
---

Fibe supports authenticator codes (TOTP), single-use recovery codes, and passkeys / hardware security keys for account security. Passkeys are used from a signed-in session to restore session trust or confirm protected actions; they do not replace password sign-in.

## First administrator setup

On a fresh installation, generate a single-use, 30-minute setup token locally from the Compose directory, then open `/setup` on the installation and paste the token.

Community:

```sh
docker compose exec fibe fibe-community setup token
```

Enterprise:

```sh
docker compose exec api fibe-enterprise setup token
```

## Authenticator app codes (TOTP)

Open **Profile → Security & Sessions**. Under **2FA & passkeys**, select **Enable 2FA**. Scan the QR code with an authenticator app, enter its six-digit code, and choose **Verify & Enable**. Save the [recovery codes](#recovery-codes) and confirm that you have stored them. Codes are validated within a short time window and cannot be replayed once used.

Whether password sign-in requires TOTP depends on the **Workspace security** policy below:

- When **Require two-factor authentication** is enabled for the workspace, signing in with a password requires a current authenticator code or an unused recovery code.
- When **Require two-factor authentication** is off (the default), enrolling an authenticator app still leaves password-only sign-in available until the workspace policy is turned on.

## Workspace security policy

On **Profile → Security & Sessions** (for a Personal workspace) or **Team settings → General & Security** (for an Enterprise Team, editable by any Team administrator), two workspace-level switches control enforcement (both default off):

- **Require two-factor authentication**: enforces TOTP or recovery-code verification on password sign-in and requires enrolled two-factor trust for the workspace.
- **Require identity verification for sensitive actions**: prompts for recent authentication before protected operations in that workspace.

## Security keys and passkeys

Open **Profile → Security & Sessions**. Under **Security Keys & Biometrics**, select **Add Security Key** and follow your browser’s prompts to register a passkey or hardware security key (FIDO2 / WebAuthn). It does not replace a password or authenticator code at initial sign-in.

Once registered, a security key can:

- Confirm protected actions that ask for recent authentication.
- Restore trust on a session that requires re-verification.

Multiple keys can be registered. Keep at least one backup factor available before removing a key.

## Recovery codes

Enabling TOTP generates 10 single-use recovery codes. **Save them in a safe place** (password manager, printed copy, or both). They are displayed once during setup and must be confirmed within 10 minutes. Each code works once.

If both the authenticator device and all recovery codes are lost, ask the installation operator to run the local account recovery command described in the FAQ below.

## Re-authentication for sensitive actions

Protected account operations can require recent authentication. When TOTP or a passkey is enrolled, the prompt asks for one of those factors; password-only accounts confirm with their password. A confirmed check stays valid for 15 minutes.

External OpenID Connect (OIDC) or Google sign-in alone does not satisfy a Fibe security-factor check. Passwordless OIDC or Google accounts can enroll TOTP or a passkey to confirm protected actions and restore session trust.

On Enterprise, an administrator impersonating a member can perform the actions that member is allowed to perform under the workspace security policy. With recent sign-in off, this can include viewing credentials, opening terminals and creating automation. Review [Audit Logs](/advanced/audit-log/) and any schedules created during support sessions.

## Removing 2FA

- Password accounts must confirm with both their account password and an authenticator code to disable TOTP.
- Passwordless OpenID Connect or Google accounts must configure a replacement security factor (or set a password) before disabling TOTP.
- Removing a passkey requires recent authentication.

## Active sessions

In **Active Sessions**, check each device, browser, operating system, last activity, and IP address. Select **Revoke** beside a session to end it. To keep only the current session, select **Stop all sessions** and confirm **End other sessions**.

Ending a browser session leaves workspace API keys active. To remove an app’s access, open **Profile → API Keys** in each affected workspace and revoke the key it uses. Check whether an Agent also depends on that key before you revoke it. [Review key permissions and ownership](/advanced/api-keys/).

On installations that support [Fibe Agents invitations](/getting-started/hosts-and-agents/#connect-to-an-existing-installation), keep the Community owner’s one-time link private. Enterprise administrators can issue a separate invitation for each new user.

By default, sessions expire after 24 hours of inactivity or 30 days total. An installation administrator can override these limits by setting `sessions.duration_hours`, which replaces the default idle and total lifetimes.

If Fibe detects an unexpected change in network context, it prompts to restore trust using an authenticator code, an unused recovery code, or a registered security key.

## Password rules and lockouts

| Protection | Behavior |
| --- | --- |
| Password length | 8 to 72 characters. Installations can optionally enable known-breach password screening (off by default). |
| Password sign-in throttling | Password sign-in requests are rate-limited per client IP (10 attempts per 15-minute window). |
| Failed password sign-ins | 10 consecutive failed attempts lock the account for 30 minutes. Fibe sends an unlock link when email delivery is configured. A successful sign-in resets the counter. |
| Password reset links | Expire after 2 hours. |

## FAQ

<details>
<summary>Lost phone and recovery codes?</summary>

Ask the installation operator to issue a single-use local recovery token from the Compose directory:

```sh
# Community
docker compose exec fibe fibe-community operator recover --email <email> --reset-factors

# Enterprise
docker compose exec api fibe-enterprise operator recover --email <email> --reset-factors
```

The token expires after 30 minutes and is redeemed in the browser by setting a new password. Adding `--reset-factors` clears existing TOTP and passkeys and signs out all active sessions; omit `--reset-factors` to keep existing factors intact. Add `--restore-administrator` if administrator access also needs to be restored. This command runs locally against the installation database and does not contact any hosted service.
</details>

<details>
<summary>Does the Fibe API ask for 2FA?</summary>

API routes authenticate with bearer API keys, separate from browser sessions and two-factor prompts. See [API Keys](/advanced/api-keys/).
</details>

## Related

- [OpenID Connect & Google sign-in](/advanced/google-sign-in/): configuring OIDC providers, linking accounts, and mapping Enterprise ID-token claims to Teams.
- [API Keys](/advanced/api-keys/): creating and managing API keys.
- [Secret Vault](/advanced/secrets/) (Enterprise): storing and managing workload credentials.
- [Audit Logs](/advanced/audit-log/) (Enterprise): sign-in and security events appear here.
- Reference: [`fibe-security-access-and-integrations`](/reference/fibe-security-access-and-integrations/).

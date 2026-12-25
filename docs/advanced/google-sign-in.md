---
title: OpenID Connect & Google sign-in
description: Configure OpenID Connect identity providers on Community and Enterprise installations, link accounts safely, and map Enterprise ID-token claims to Teams.
slug: /advanced/google-sign-in
sidebar_position: 4
image: /img/og/advanced-google-sign-in.png
keywords: [OpenID Connect, OIDC, SSO, Google sign-in, Team mappings, domain invitation, TOTP, Security & Sessions]
---

Both Fibe Community and Fibe Enterprise support **OpenID Connect (OIDC)** sign-in, provider management, and explicit account linking under **Admin → Settings → Sign-in & security** (`/admin/settings/security`):

- **Fibe Community** supports **one** OIDC connection for the single installation administrator account. Community never creates new accounts via OIDC; the administrator signs in first and links their identity in **Profile → Security & Sessions**.
- **Fibe Enterprise** supports **multiple** OIDC connections alongside the built-in **Google** sign-in integration, verified-email account creation (governed by your installation's signup, invitation, or Team-mapping policy), hosted-domain invitations, and per-connection **Team mappings**.

Enterprise Playground owners can also use an enabled OIDC connection for [preview-only reviewers](/concepts/playgrounds/#share-an-internal-preview). This option requires a verified email at the approved domain. It skips signup and Team mappings. The built-in Google sign-in button remains available to existing members through normal sign-in.

## Configure an OpenID Connect provider

1. Open **Admin → Settings → Sign-in & security** and locate the **OpenID Connect** panel (or use **Installation Settings → OpenID Connect** in Fibe Agents).
2. Click **Add connection** and copy the generated **Callback URL** (`<FIBE_PUBLIC_ORIGIN>/identity/oidc/<id>/callback`) into your identity provider's redirect URI list.
3. Enter a **Provider name**, optionally upload a **Custom PNG icon** (up to 64×64 pixels, 32 KiB) for the sign-in button, and enter the HTTPS **Issuer URL** (without query parameters or private network addresses), **Client ID**, and **Client secret** (sealed at rest; leave blank when editing to keep the saved secret).
4. Turn on **Enable sign-in** and select **Save connection**. When enabled, Fibe fetches `/.well-known/openid-configuration` and verifies an exact `issuer` match, Authorization Code flow (`code`), PKCE `S256`, `RS256` ID tokens, and `client_secret_basic` or `client_secret_post`.

**Issuer URL** and **Client ID** cannot change after creation—create a new connection if either changes. Disabling or deleting a connection refuses if a passwordless account relies on it as its sole enabled sign-in method or while linked identities remain.

## Sign in, create an account, or link an existing account

Enabled providers appear on `/login` (and `/signup` on Enterprise) as **Sign in with \<Provider\>** / **Sign up with \<Provider\>**. Fibe validates a one-time state, nonce, browser-binding cookie, PKCE `S256` verifier, and `RS256` ID token signature, and never stores provider tokens.

Fibe **never merges or auto-links accounts by matching email address**. To add an OIDC or Google sign-in method to an existing account:

1. Sign in to the Fibe account you want to keep.
2. Open **Profile → Security & Sessions**.
3. Click **Link \<Provider\>** (or **Link another Google identity** on Enterprise) and complete provider verification.

Choosing **Disconnect** removes the linked identity, refuses if it is the last active sign-in method on a passwordless account, and revokes all active sessions for that account (including the current session).

## Automatic Team enrollment on Enterprise

:::info[Enterprise]
Multiple OIDC connections, built-in Google sign-in, domain invitations, and OIDC **Team mappings** are Enterprise features.
:::

On Enterprise, administrators can grant Team membership through three paths:

- **OIDC Team mappings**: in **Admin → Settings → Sign-in & security**, open the OIDC connection and select the **Team mappings** tab. Add up to 128 **Team mappings** to an active Team using either a non-reserved top-level ID token claim (such as `groups`) with an exact case-sensitive value (string or string-array element), or a **Verified email domain** rule (`claim: "email"`, value `@example.com`, which requires `email_verified: true` on the ID token and matches users whose verified email belongs to that domain). On sign-in, signup, or account linking, matching users are added to each target Team as members—and a valid active Team match lets a verified-email user create an account even when public signup is off and invitations are otherwise required.
  - **Only map claims your identity provider assigns and users cannot edit**: individual raw `email` addresses and standard profile fields (`name`, `sub`, `upn`) are rejected, and verified email domain rules require an `@domain` pattern plus `email_verified: true`.
  - Enrollment is additive: removing a mapping or losing a claim never removes or demotes existing Team members, and prior Team departure or removal blocks (`team_enrollment_blocks`) are always respected until restored by a Team administrator.
- **Domain invitations** (**Admin → Domain invitations**): enroll verified Google Workspace hosted-domain accounts into an optional Team up to a configured redemption cap.
- **Direct invitations**: invite users by email (**Admin → Invitations**) or username (**Team settings → Members → Invite**).

## Two-factor authentication and protected actions

External OIDC or Google sign-in authenticates your identity provider session; it does not satisfy a Fibe security-factor check (`sudo`) or a workspace **Require two-factor authentication** policy on its own. Passwordless OIDC or Google accounts can enroll an authenticator app (TOTP, which issues 10 single-use recovery codes) or register a hardware passkey under **Security & Sessions** to satisfy workspace two-factor policies and confirm protected actions.

## Related

- [Security & Sessions](/advanced/security/): sessions, two-factor authentication, passkeys, and protected actions.
- [Teams](/concepts/teams/) (Enterprise): workspace access, membership, and restoration.

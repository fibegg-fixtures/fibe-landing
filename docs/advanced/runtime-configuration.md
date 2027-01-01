---
title: Runtime configuration
description: How installation administrators configure settings, integrations, storage, public origin, and automatic updates.
slug: /advanced/runtime-configuration
sidebar_position: 2
image: /img/og/advanced-runtime-configuration.png
keywords: [runtime configuration, admin settings, integration, inherit, clear, disabled, updates]
---

Installation administrators configure installation-wide behavior under **Admin → Settings** (`/admin/settings`). Settings are organized into sections (`/admin/settings/<section>`) alongside a runtime diagnostics view (`/admin/settings/diagnostics`).

Press **/** in Settings to search across sections. Try `smtp` or a configuration key. Turn on **Show keys** to match a deployment variable to its field. **Esc** clears the search. On wide screens the section list stays beside the form. Use **Browse sections** on smaller screens where available.

In **Email**, choose **Guided setup** to work through delivery settings. **All fields** returns to the full section. Test the draft where supported and open **Review & save** to compare values. Confirm with the save button, which shows the number of changes. On phones the draft controls sit above quick navigation. **Discard** clears the draft across sections.

Edits made across sections accumulate in a single draft until reviewed and committed with **Review & save**, which writes each changed configuration group atomically with optimistic revision checks. **OpenID Connect** identity providers under **Admin → Settings → Sign-in & security** save immediately through their own connection dialog (one provider in Community; multiple providers and Team claim mappings in Enterprise; see [OpenID Connect & Google sign-in](/advanced/google-sign-in/)). Under **Platform services**, **Mobile notifications** (`mobile_push.enabled`, shared across both editions for Fibe Agents on iOS and Android) is configured separately from Enterprise **Browser push notifications** (`push.*`).

## Value precedence and overrides

Each setting resolves in the following order:

1. **Process environment variable (ENV pin)**: takes highest precedence and requires restarting the service to change.
2. **Saved shared setting**: either an explicit value or an explicit **Clear** saved in the database.
3. **Built-in default**: used when no ENV pin or saved override applies.

Two explicit reset states control fallback behavior:

- **Inherit** removes the saved database override so the setting falls back to the built-in default (or an ENV pin if present).
- **Clear** records an explicit empty override and blocks fallback to the built-in default.

Explicit empty strings, `false`, and `0` are stored as real values rather than treated as unset. The settings view shows each field's saved value, effective value, source, ENV-pin status, readiness, and current revision.

## Integration modes and connection tests

Integrations that expose a group-wide mode offer **Follow ENV**, **On**, and **Off**. Other controls apply directly to a feature, such as **Email sending**. An integration set to **Off** stays off even when it has saved credentials.

- **Validation vs. probing**: saving validates field types and constraints locally without calling external providers. Read-only **Test connection** checks run as explicit separate actions.
- **In-flight obligations**: disabling an optional integration blocks new work that depends on it, while already-running cancellations, callbacks, downloads, and cleanup tasks can still use existing valid credentials to finish cleanly.

## Confidential settings and reveal

Secret values are masked in ordinary settings views and API responses:

- Leaving a secret input blank preserves its saved value.
- **Replace**, **Clear**, and **Inherit** are explicit actions.
- Revealing a stored secret requires an authenticated, audited action and expires automatically in the browser. Never paste revealed values into logs or issue reports.

## Configuration snapshots and concurrency

Every request, background job, or webhook delivery captures an immutable configuration snapshot when it starts. Later configuration changes apply to new operations without altering in-flight work or retries.

If another administrator saves a newer revision while a draft is open, the conflicting save is rejected and the draft is kept in place for review. When a saved change succeeds in the database while multi-process propagation is still in progress, Fibe reports pending propagation rather than reverting the save.

## Public origin changes

Changing the installation's public URL requires a short-lived HTTPS verification bound to the current settings revision. Prepare DNS records, reverse-proxy routing, and TLS certificates before running the verification.

Editing the draft or advancing the settings revision invalidates an older verification. Sign-in and security challenges already issued before the change keep their original origin and expiry. OpenID Connect callback URLs (`<public-origin>/identity/oidc/<id>/callback`) also derive from the installation's public URL (`FIBE_PUBLIC_ORIGIN` or saved public origin), so update your identity provider's allowed redirect URIs whenever the public URL changes.

## Storage and email by edition

- **Community** uses SQLite and built-in local storage (`/data/files/blobs`) exclusively; S3 object storage is not used.
- **Enterprise** uses PostgreSQL, Redis, and S3-compatible object storage configured at deployment time through `FIBE_S3_URL` or `FIBE_S3_URL_FILE`. **Admin → Settings → Storage & data** displays the active deployment storage location, readiness, and a **Test connection** check.
- **Source control:** server-level GitHub integration uses **Admin → Settings → Source control → GitHub App** (`github_app`); there is no shared installation-wide GitHub personal access token. On **Enterprise**, **Admin → Settings → Source control → Gitea** also provides **Allow Gitea web access** (`gitea.web_enabled`, off by default) to gate linked-session browser SSO for bundled private Gitea when `FIBE_GITEA_WEB_ORIGIN` is configured at deployment time.
- In **Admin → Settings → Email**, use **All fields** to edit **SMTP relay URL** (`smtp.relay_url`) and **Sender address**. For STARTTLS, use a relay URL such as `smtp+starttls://smtp.example.com:587`. Turn off **Email sending** to pause outgoing mail. When email is paused or unconfigured, Fibe reports that email delivery is unavailable.

If an installation stops while sending account email, check the SMTP relay logs before requesting another copy. **Community** may send the message again on restart if the relay accepted it before Fibe could save the result. **Enterprise** retries interrupted preparation. If the sending attempt expires without a recorded result, Enterprise marks delivery as uncertain and stops automatic retries for that message.

## Automatic updates

Official Compose installations installed with the Fibe updater (`--release stable --automatic-updates`) run a dedicated `fibe-updater-<project>` Compose project that checks for signed releases roughly every six hours and reports status to **Admin → Updates** (`/admin/installation/updates`).

From **Admin → Updates**, administrators can:

- Turn automatic installation of official releases on or off (turning it off stops the next release from applying, while an update already in progress finishes).
- Opt in to or out of beta releases on the web Admin screen.
- Click **Check for updates** to prompt the updater to check within about five minutes.

If you turn off automatic installation after requesting a check, the updater still checks the same release channel. It will not start a new rollout. Switching channels does not carry the request over.

After an Enterprise update from the registry, the standard Compose installation saves the registry image and its digest in `.env`. Keep both values together when restoring the project. A rollout from a legacy Enterprise archive uses a local image tag.

Starting with Host updater `1.1.0`, the updater verifies the signed installer kit named in each Docker Hub release, can adopt new signed private services (such as Enterprise's bundled private Gitea after checking that no existing Gitea provider is configured, starting new dependencies before draining workers), and can update the updater runtime itself after an isolated startup check while preserving enrollment and preferences. Operators with an older enrolled updater can run `fibe-host-updater upgrade-updater --state-dir <state-dir>` from a verified current kit once; Enterprise installations with an active, verified **This server** Host and automatic updates enabled can also bootstrap a `1.0.7` updater automatically.

Automatic updates apply forward migrations without taking a backup. Installations built from source or deployed through an external pipeline remain externally managed: **Admin → Updates** still reports available releases without altering deployment images.

## Related

- [Self-hosted operation](/concepts/self-hosted/): deployment topology and upgrade responsibilities.
- [Data Backup](/advanced/backup/): stopped-volume backups before upgrades.
- [Set up the GitHub App](/advanced/github-app-setup/): configuring the Source control section.

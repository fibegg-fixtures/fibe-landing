---
title: Inbox Notifications
description: Configure mobile push alerts in Fibe Agents across Community and Enterprise, plus Enterprise Inbox categories, event toggles, and browser push notifications.
slug: /advanced/notifications
sidebar_position: 13
image: /img/og/advanced-notifications.png
keywords: [notifications, toasts, inbox, events, push, browser push, Enterprise]
---

:::info[Enterprise]
**Inbox Notifications** (**Profile → Inbox Notifications**) and **Browser push notifications** are Enterprise-only. Opt-in **Mobile push notifications** for **Fibe Agents** on iOS and Android are available on **both Community and Enterprise** (see [Mobile push notifications](#mobile-push-notifications-community-and-enterprise) below).
:::

Configure which categories and workspace events trigger in-app notifications and toasts. Newly introduced event notification types remain off until explicitly enabled.

## Category switches

Under **Delivery channels**, choose **Inbox** and **Toasts** independently. Under **Inbox categories**, choose which types of activity reach the Inbox.

- **Inbox**: records notifications in the in-app Inbox drawer.
- **Toasts**: displays live toast alerts in the interface.
- **Operations**: operational and runtime status notices.
- **Teams**: Team membership and collaboration activity.
- **Credentials**: credential and authentication notices.
- **Settings**: configuration and settings notices.

## Event notification groups

Below the category switches, the **Event notifications** panel organizes individual event toggles into six groups:

- **Playground**: launch, rollout, completion, error, and destroy events.
- **Drift & Playguard**: environment drift detection and Playguard recovery events.
- **User & Security**: sign-ins, security-factor changes, and administrative actions.
- **AI Agents & Apps**: Agent messages, scheduled prompts, Artefacts, and Feedback.
- **Content & Dev**: Hosts, Repositories, Specs, and Templates.
- **Integrations**: webhooks, GitHub Apps, and related integrations.

Turn on **Show event keys** to see the action key beside each label. Use **More → Enable all** or **More → Disable all** to change all event switches together. Turn on **Toasts** under **Delivery channels** to see alerts for enabled events.

:::tip
Commit notifications have a second gate on each [Repository](/concepts/repositories/): every Repository has a **Notifications** switch (on by default). Turn it off on a specific Repository to mute commit alerts from that repository without changing account-wide toggles.
:::

<figure className="screenshot">
  <img src="/img/screens/enterprise/inbox.jpg" alt="Inbox Notifications settings with group toggles and per-event switches" loading="lazy" />
  <figcaption>Profile → Inbox Notifications: category switches and per-event toggles.</figcaption>
</figure>

## Browser push notifications (Enterprise)

In addition to in-app toasts, Enterprise installations can deliver **browser push notifications** when the Fibe tab is closed (provided the installation administrator has configured VAPID keys under **Admin → Settings → Platform services → Browser push notifications**).

- On **Profile**, find **Browser notifications**. Select **Enable notifications** and allow notifications in your browser. Use **Disable notifications** there to unsubscribe.
- Each browser or device subscribes independently and can be unsubscribed on its own.
- Installing Fibe as a web app on a phone or desktop delivers push notifications there as well.
- Browser push notifications follow the same per-event preferences configured here.

## Mobile push notifications (Community and Enterprise)

Both Fibe Community and Fibe Enterprise support opt-in **mobile push notifications** for **Fibe Agents** on iOS (APNs) and Android (Firebase Cloud Messaging), configured independently of Enterprise browser push:

1. **Administrator opt-in**: open **Admin → Settings → Platform services → Mobile notifications** and turn on **Enable mobile push notifications** (`mobile_push.enabled` / `FIBE_CONFIG__MOBILE_PUSH__ENABLED`, disabled by default).
2. **Device opt-in**: in **Fibe Agents → Settings**, enable **Push notifications**. One toggle enrolls all current and future authorized workspaces across your connected HTTPS installations that have mobile push enabled.
3. **Per-Agent mute controls, Live Activity updates, and optional reply previews**: silence noisy background Agents per workspace under **Mute Agents** or **Configure Agent → Mute notifications**, receive live Lock Screen and Dynamic Island state updates on iOS through ephemeral 8-hour ActivityKit push bindings (`apns_live_activity`, opaque state only), and optionally opt an individual device into short signed assistant **Reply previews** (`reply_previews`, off by default).

**Privacy boundary:** by default (`reply_previews: false`), your self-hosted installation signs opaque turn metadata (`reply_ready`, `input_needed`, `approval_needed`, `failed`, `working`, `queued`, `stopped`, `idle`) with its Ed25519 key and sends only the notification type and opaque identifiers through `https://push.fibe.gg`. If you explicitly opt a device into **Reply previews** on both the workspace subscription and the relay device binding, `reply_ready` sends also sign and forward a short plain-text excerpt (up to ~512 bytes) of the saved assistant reply—never user prompts, attachments, Agent names, or workspace URLs, and never persisted in queued job payloads or on `push.fibe.gg`. When you tap an alert, Fibe Agents authenticates directly against your installation to open the conversation.

## Opt-in default

New event notification types arrive disabled by default so Fibe never turns on unexpected toasts automatically.

## Related

- [Webhooks](/advanced/webhooks/) (Enterprise): deliver events to external HTTP systems instead of in-app alerts.
- [Repositories](/concepts/repositories/): per-Repository Notifications switch for commit alerts.
- [Audit Logs](/advanced/audit-log/) (Enterprise): permanent read-only event history.

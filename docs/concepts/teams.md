---
title: Teams
description: Shared Team workspaces with owner-scoped resources, membership, workspace security, and GitHub organization connections.
slug: /concepts/teams
sidebar_position: 7
image: /img/og/concepts-teams.png
keywords: [Team, workspace, owner context, membership, workspace security, service account, GitHub organization]
---

:::info[Enterprise]
Teams are Enterprise-only; Community installations have a Personal workspace only.
:::

A **Team** is a shared workspace with its own owner scope. Hosts, Repositories, Specs, Playgrounds, Tasks, Agents, Library items, ENV packs, and credentials created inside a Team belong to the Team rather than to the individual who created them.

## Creating and selecting a Team

- **Only installation administrators can create Teams** (from **Teams → New Team**).
- Use the workspace switcher in the navigation bar to switch between the Personal workspace and any Team the account belongs to.
- New resources are created under the currently selected workspace. Switching workspaces never moves or transfers existing resources.

## Membership, security, and administration

Open **Teams**, select a Team, and open **Settings**. You can also use the gear next to the Team selector. Team admins see four tabs.

- **Members** — Invite people by username, change roles, remove members, or request restoration for removed members.
- **General & Security** — Rename the Team, set its [workspace security policy](/advanced/security/#workspace-security-policy), or transfer leadership to an accepted member. Under **Workspace security**, turn on **Require two-factor authentication**, **Require identity verification for sensitive actions**, or both. Select **Save security settings** to apply the policy to the Team.
- **Service accounts** — Create and manage identities for Team automation. Only Team admins see this tab.
- **GitHub** — Connect a GitHub App organization installation. After linking your personal GitHub verification identity, select **Connect to Team** for an eligible installation or enter its installation ID.

Under **General & Security → Leave or close**, members can leave when leadership rules allow. Team admins can close the Team once its resources and pending operations are cleared.

When launching a template in a Team, choose **Team GitHub installation** to select the organization that grants access to the source Repositories. Keep **Match automatically** to let Fibe choose. If the intended organization is missing, check the Team's GitHub connection and Repository access.

### Team access

Installation administrators need accepted membership to access a Team workspace. They can map verified OpenID Connect ID-token claims (such as groups or roles) or verified email domains (`@example.com`) to Teams so matching users join automatically at sign-in. See [OpenID Connect & Google sign-in](/advanced/google-sign-in/).

Accepted members share access to every Host and can see all current and future Agents in the Team. When two groups need separate access, create a separate Team with its own Hosts. Use resource-scoped [API Keys](/advanced/api-keys/) to restrict programmatic or Agent credentials.

Removing a member revokes their Fibe Team access immediately. Rotate SSH keys, Agent passwords, and external credentials that the member could access on Team Hosts.

## Resources, credentials, and service accounts

Every resource has one owner. Cross-resource references stay within the same workspace unless an explicit grant flow (such as an ENV pack attachment) applies. Personal Repositories and credentials never act as an implicit fallback for Team workloads — connect GitHub installations, Secrets, and Hosts directly under the Team. Team Agent API keys can grant scoped GitHub App tokens only against Team-owned or verified creator-shared GitHub installations, with live ownership re-checked on every token issuance.

API keys are bound to both an owner and a principal. For durable CI or automation that should outlive individual member accounts, create a Team service account under **Team Settings → Service accounts** rather than relying on a personal API key.

## Quotas

Personal and Team workspaces have separate quota allowances. Creating a Team resource counts toward the Team's quota, not the creator's Personal quota. See [Limits & Quotas](/advanced/limits/).

## Enterprise license capacity

Creating a Team requires a verified [Enterprise license](/enterprise/#activate-the-enterprise-license) in force. Fibe checks the cached license during creation, so a licensing outage can still permit new Teams until the offline deadline. When no verified license is in force, the New Team form shows the reason. Existing Teams keep their access, settings, Hosts, and workloads, and can still be renamed or closed.

The license counts active Teams across the installation. If Team usage rises above its allowance, it can grow up to three times that limit for a 24-hour grace period. A zero allowance permits zero Teams. If the overage remains after 24 hours, Team creation stops and Playguard pauses across the installation. Reducing usage or applying an increased allowance can clear the pause when neither Team nor Host usage is overdue or beyond its ceiling. The License page shows the limits, current counts, and each overage deadline. Per-workspace resource quotas apply separately.

## Related

- [Hosts](/concepts/hosts/), [Repositories](/concepts/repositories/), [Specs](/concepts/specs/).
- [API Keys](/advanced/api-keys/): scoped credentials and Team service accounts.
- [Self-hosted operation](/concepts/self-hosted/): installation administration and quota controls.

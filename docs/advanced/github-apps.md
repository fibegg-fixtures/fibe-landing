---
title: Git connections
description: Connect GitHub App installations, GitHub accounts, personal access tokens, and (on Enterprise) Team GitHub organizations and the built-in Git service.
slug: /advanced/github-apps
sidebar_position: 9
sidebar_label: Git connections
image: /img/og/advanced-github-apps.png
keywords: [Git connections, GitHub, GitHub Apps, integration, private repos, CI, webhooks, Gitea]
---

Open **Profile → Git connections** (also available at `/git_connections`) to manage how Fibe accesses private Git repositories, receives repository webhooks, and authenticates runtime Git operations.

## What a GitHub App installation grants

- **Private repository cloning**: Fibe mints a short-lived installation token when cloning, reuses it for up to 50 minutes, and refreshes it automatically with no manual token rotation.
- **Repository webhooks**: push events, and pull-request events when the App [subscribes to them](/advanced/github-app-setup/#change-the-apps-permissions), flow into Fibe to trigger Tasks (Enterprise), refresh source-linked Template versions (Enterprise), and post [commit notifications](/advanced/notifications/) (Enterprise).
- **Runtime Git operations**: Playgrounds and Agents can push code through an attached installation, and creating repositories through Fibe uses the installation's write permissions.
- **Scoped Agent GitHub access**: Agents only receive GitHub App tokens when their attached Fibe API key explicitly grants **GitHub access** (`github:repositories` and GitHub permission profiles under **Profile → API Keys**). Each key selects one linked GitHub App installation, chooses either all repositories on that installation or up to 500 selected repositories, and picks a permission profile (**Reader**, **Developer**, **Reviewer**, or **Custom**) within the App's permissions. Keys without GitHub access mint no GitHub tokens for `git`, `gh`, or the GitHub MCP server.

In a Personal workspace, [public Repositories](/concepts/repositories/#connect-a-github-repository) can sync and deploy without connecting GitHub. Connecting raises the request limit. A Repository linked through an App installation still depends on it. Private repositories require one valid credential path: a GitHub App installation covering the repository, a [Personal Access Token](/concepts/repositories/#3-paste-a-personal-access-token-per-repository) (on the Repository or under **Personal access tokens** in Git connections), or—on Enterprise—the matching built-in Fibe Git service (managed Gitea) connection. Fibe refuses to save a private Repository without one of those credential paths.

## Install

A self-hosted installation needs a registered GitHub App before members can install it. If **Git connections** displays "The GitHub App is not set up on this installation", an administrator registers one first; see [Set up the GitHub App](/advanced/github-app-setup/).

1. Open **Profile → Git connections**.
2. Click **Install GitHub App**. GitHub asks which personal account or organization and which repositories to grant.
3. Choose the target account and repositories, then complete installation on GitHub. Installing the App ends with GitHub user authorization so the installation links automatically upon returning to Fibe.

Multiple installations are supported per account—for example, one per organization or repository set. The Fibe username does not have to match the connected GitHub account.

Repository selection is scoped to each installation: an installation on a personal GitHub account does not cover repositories owned by another organization. If an organization owner installed the App earlier (or installed it directly from GitHub), click **Connect GitHub account** to discover and link installations the GitHub account can access.

If GitHub reports the App is installed but Fibe cannot verify access, reconnect the GitHub identity that administers or accesses that installation. Fibe preserves the pending installation in the browser session and retries linking after OAuth completes. New GitHub authorizations store encrypted refresh tokens and renew automatically before expiry (see GitHub's [Refreshing user access tokens](https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/refreshing-user-access-tokens)); older authorizations saved without a refresh token show a **Needs reconnect** badge and require one renewal via **Renew GitHub authorization**.

## Permissions

Cloning and reading source require **Repository Contents: Read-only** plus GitHub's mandatory **Metadata: Read-only** permission. Pushing code from Playgrounds or Agents requires **Contents: Read and write**, and creating repositories through Fibe requires **Administration: Read and write**. For any GitHub organization installation (personal or Enterprise Team), **Organization → Members: Read-only** (or **Read and write**) is also required so Fibe can verify active organization ownership before minting installation tokens (`fibe installations token`, `fibe installations get-token`, or Agent pushes) or linking an organization to a Team.

Opening pull requests, working with issues and reading CI results need more, such as **Pull requests**, **Issues**, **Actions** and **Checks**. The installation administrator sets the ceiling on the App; see [Agent permissions](/advanced/github-app-setup/#agent-permissions). Installing the App grants the installation's permissions across the repositories you choose, and each Agent's Fibe API key then narrows which repositories and permissions that Agent receives when Fibe mints its installation token. On Enterprise Team workspaces, Team Agent keys can target only GitHub App installations owned by that Team or verified creator-shared installations, and Fibe re-checks live Team ownership and key grants on every token issuance (never serving stale cached tokens after access is narrowed or revoked). After the App gains permissions, an owner of each account where it is installed must accept them on GitHub before they apply; see [Change the App's permissions](/advanced/github-app-setup/#change-the-apps-permissions).

An installation token acts as the App, not as a person. Calls about a signed-in user, such as the GitHub MCP server's `get_me`, fail with "Resource not accessible by integration" whatever the permissions. Fibe and every Agent using an installation share its hourly GitHub API limit.

## Managing installations

Each linked installation appears under **App installations** with its GitHub account or organization name, installation ID, install date, and connection status (`Connected`, `Needs reconnect`, `Approval pending`, or `Permissions outdated`).

Click **Check permissions** under **App installations** at any time to query GitHub for each linked installation's live permissions and compare them against the current Fibe release:

- **Approval pending**: the GitHub App already has updated permissions that an owner of that account or organization has not accepted yet. Click **Review & approve on GitHub** to accept them — renewing GitHub OAuth in Fibe is not needed.
- **Permissions outdated**: the GitHub App or installation is missing a required permission or event (such as **Organization → Members: Read-only**), or holds an unsupported **Admin** level. An administrator should update the App's permissions on GitHub (see [Change the App's permissions](/advanced/github-app-setup/#change-the-apps-permissions)) and then approve the update on each installation.
- **Optional Agent permissions**: when required permissions are present, Fibe also shows how many optional Agent permissions (pull requests, issues, CI, security alerts) are enabled on the installation.

Two actions are available on each entry:

- **Configure on GitHub**: opens GitHub's installation page to adjust repository selection or approve pending permissions; Fibe picks up changes from GitHub events.
- **Unlink**: disconnects the installation from Fibe without uninstalling the App on GitHub. Repositories using it lose GitHub access, while already-running Playgrounds continue running.

## Revoking or uninstalling

Unlinking in Fibe or uninstalling the App on GitHub stops Fibe from using the installation. If the App is uninstalled on GitHub, Fibe removes every linked connection for that installation and clears it as a default:

- Token minting stops immediately, so private clones and syncs fail with an authentication error.
- Push and pull-request webhooks stop arriving: no branch refreshes, no push-triggered Tasks (Enterprise), and no commit notifications (Enterprise).
- Public repositories continue cloning, and private Repositories with their own Personal Access Token remain unaffected.

To recover, reinstall the App and grant the same repositories—affected Repositories resume automatically—or supply a [Personal Access Token](/concepts/repositories/#3-paste-a-personal-access-token-per-repository).

## Personal access tokens

Fibe has no shared installation-wide GitHub personal access token—installation-wide GitHub integration uses the configured **GitHub App** (`github_app`). When a GitHub App is not used for a personal workflow (for example, against a GitHub Enterprise Server instance), add a personal token under **Personal access tokens** on the **Git connections** page (optionally expanding **GitHub Enterprise and network options** to set a custom GitHub API URL or private-network access) or paste a token directly on an individual personal Repository.

## Team GitHub organizations and built-in Git (Enterprise)

:::info[Enterprise]
Team GitHub organization installations and the built-in Fibe Git service (managed Gitea) are Enterprise-only; Community installations support Personal GitHub connections and personal access tokens only.
:::

- **Team GitHub organizations**: Team administrators open **Team settings → GitHub** to link GitHub organizations where they have already installed the Fibe GitHub App with one click (**Connect to Team**). Fibe verifies organization administration with GitHub before linking and automatically flags any connected Team installation whose GitHub App permissions are out of date, with a direct **Configure on GitHub** link and optional Agent permission coverage. Administrators can also link an organization installation created by someone else by entering its **Organization installation ID** and selecting a verified GitHub identity.
- **Fibe Git service**: Enterprise bundles a private Gitea service by default (or connects to an external Gitea server when configured) and maintains each member's managed Gitea account on **Profile → Git connections**, with options to reveal or reset Git credentials, retry provisioning, and—when the administrator configures `FIBE_GITEA_WEB_ORIGIN` and enables **Allow Gitea web access** (`gitea.web_enabled`)—open **Open Gitea with Fibe** via linked-session browser SSO.

## Related

- [Set up the GitHub App](/advanced/github-app-setup/): register the installation's GitHub App (administrators).
- [Repositories](/concepts/repositories/): attaching repositories and per-Repository tokens.
- [Tasks](/concepts/tasks/) (Enterprise): push and pull-request automation consumers.

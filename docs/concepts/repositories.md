---
title: Repositories
description: A Repository is a connected Git repository. Fibe reads branches and files from it, mounts source into containers, and reacts to pushes.
slug: /concepts/repositories
sidebar_position: 2
image: /img/og/concepts-repositories.png
keywords: [Repository, Git repository, GitHub, GitHub App, Gitea, PAT, Personal Access Token, source control, branches, webhook, Compose detection]
---

A **Repository** is a connected Git repository. Fibe clones it for container builds, mounts source into development services, and on Enterprise triggers Tasks and source-linked Template versions on push.

Image-only Specs and Templates do not require a Repository. Connecting a Repository adds branch discovery, live source mounts, in-browser Git workflows, and push-triggered automation (Enterprise).

## What a Repository provides

| Capability | Detail |
| --- | --- |
| **Branch discovery** | Lists repository branches so launchers can pick any branch. |
| **Source for builds** | Services using `fibe.gg/repo_url` clone the repository at launch. |
| **Live source mount** | Development services mount the working tree so edits appear live. |
| **Compose detection** | Detects `fibe.yml`, `fibe.yaml`, `docker-compose.yml`, `docker-compose.yaml`, and `.env.example` at the repository root as Spec or Template candidates. |
| **Push notifications** | Refreshes branches, pulls clean updates into running dev Playgrounds, and on Enterprise updates source-linked Templates and triggers Tasks. |
| **In-browser Git** | Stage, diff, commit, and push directly from the Playground console. |
| **Commit history** | Tracks branch commits synced from the Git provider. |

## Supported providers

| Provider | URL format | Authentication |
| --- | --- | --- |
| **GitHub** | `https://github.com/owner/repo` (attaching a Repository also normalizes `owner/repo`, `git@github.com:owner/repo`, and `ssh://git@github.com/owner/repo`; inside Compose files, `fibe.gg/repo_url` requires `https://github.com/...`) | Public reads in a Personal workspace can use anonymous access. For private access, use an eligible GitHub App installation or a per-Repository Personal Access Token. |
| **Gitea** (Enterprise) | A repository hosted on the installation's configured Fibe Git service | Managed Gitea account credentials configured for the owner. |

Other Git hosts (GitLab, Bitbucket, and arbitrary Git servers) are not supported by the Repository URL validator. On Enterprise, mirror external repositories into the configured Fibe Git service to bring in code from another provider.

## Connect a GitHub repository

For a **public** Repository in a Personal workspace, open **Repositories → New Repository** and enter `owner/repo`. You can attach, sync, deploy and pull without connecting GitHub. GitHub allows fewer requests this way. An anonymous sync reads changed ENV files on the default branch. Choose **Connect GitHub** to raise the request limit.

Fibe uses an existing connection when available. Renew it if prompted. Repositories attached through a GitHub App installation still depend on that installation.

### 1. Connect the configured GitHub integration

Best when an individual or Team manages multiple private repositories in an organization and wants centralized webhooks and CI without maintaining per-Repository tokens.

On a self-hosted installation, an administrator first registers the installation's GitHub App: see [Set up the GitHub App](/advanced/github-app-setup/).

1. Open **Profile → Git connections** (or, on Enterprise, **Team Settings → GitHub** for a Team-owned Repository).
2. Connect a GitHub identity and install the configured GitHub App on the target account or organization.
   - On Enterprise Teams, once a Team admin has linked a personal GitHub verification identity, **Team Settings → GitHub** lists eligible organization installations for one-click connection (**Connect to Team**), or allows linking by installation ID.
3. Grant access to the desired repositories.
4. Return to **Repositories** and attach the repository. Check its status if Fibe cannot read the source.

Multiple installations per account are supported (one per organization or repository set). See [Advanced → GitHub Apps](/advanced/github-apps/).

### 2. Link a GitHub account

Open **Profile → Git connections** and choose **Connect GitHub account**. Linking a GitHub identity verifies the account without granting private repository access by itself. Public repositories can be read without an App installation; private repositories require installing the GitHub App or supplying a Personal Access Token.

Pushing requires a credential with write access. Enterprise Team Repositories require a verified Team installation. If the creator leaves the Team, the Team loses any GitHub access that depended on the creator’s share.

### 3. Paste a Personal Access Token (per-Repository)

Best for one-off integrations or when organization permissions are unavailable to install the GitHub App.

In a Personal workspace, open **Repositories → New Repository**. On Enterprise, select **GitHub**. Community opens **Attach GitHub Repository** directly.

- Enter a **Name** for the Fibe Repository. In **GitHub Repository**, enter `owner/repo` or `https://github.com/owner/repo`. Fibe also normalizes GitHub SSH URLs on save. Use the HTTPS URL in Compose `fibe.gg/repo_url` labels.
- Check **Default Branch** and enter the branch you want to sync and deploy.
- Turn on **Private repository** to reveal **Credentials (Personal Access Token)**. Enter one of the following token types.
  - **Classic PAT** (`ghp_…`) with `repo` scope, **or**
  - **Fine-grained PAT** (`github_pat_…`) scoped to the repository with contents read/write and metadata read permissions.

Select **Create Repository**. Fibe stores the token encrypted on the Repository for cloning and GitHub API calls.

PATs are scoped to one Repository and are not shared across Repositories. Rotate expired tokens from the Repository's settings page.

When both a GitHub App installation and a PAT are present, the PAT takes precedence; leaving the `credentials` field blank falls back to the App installation token.

<figure className="screenshot">
  <img src="/img/screens/community/attach-github.jpg" alt="Attaching checkout-web from GitHub with main as its default branch" loading="lazy" />
  <figcaption>Repositories → New Repository: attach a GitHub repository by URL.</figcaption>
</figure>

## Use the Fibe Git service

:::info[Enterprise]
The Fibe Git service (managed Gitea) is Enterprise-only; Community installations do not have it.
:::

Enterprise installers bundle a private Gitea service by default on an internal Docker network (with no published Git HTTP or SSH ports; operators can alternatively supply an external Gitea instance via `FIBE_GITEA_MODE=external` and **Admin → Settings → Source control → Gitea**). Fibe provisions Gitea accounts and credentials for owners automatically. From **Repositories → New Repository**, users can create a new Gitea repository directly or import a public GitHub repository into the private Fibe Git service.

### Account provisioning

When managed provisioning is enabled, account creation queues Gitea provisioning in the background without blocking sign-up; administrators can also queue existing accounts. Failed provisioning attempts retry automatically with bounded backoff.

### Where Gitea credentials live and browser SSO

Once provisioned, **Profile → Git connections** displays the **Fibe Git service** card showing connection status, credentials (**Reveal Git credentials** / **Hide credentials**), and recovery actions (**Reset Git credentials** and **Retry connection**).

- **Internal-only default:** when bundled Gitea runs without a dedicated web hostname, only Fibe's `api`, `worker`, and authorized Agents reach it on the private network—no Git HTTP or SSH ports are published.
- **Linked-session browser SSO (optional):** when an administrator sets `FIBE_GITEA_WEB_ORIGIN` to a dedicated HTTPS hostname (for example `https://git.example.com`, routed through HTTPS ingress to the Fibe API and never directly to Gitea) and turns on **Allow Gitea web access** (`gitea.web_enabled`, off by default) under **Admin → Settings → Source control → Gitea**, linked users see **Open Gitea with Fibe** (`GET /ui-api/v1/gitea/web`) on **Profile → Git connections**. Every request on the Git origin re-checks the active Fibe session and linked non-admin Gitea account; impersonated sessions, missing links, and admin Gitea accounts are rejected, and self-registration stays disabled. Turning off **Allow Gitea web access** blocks the next browser request immediately without interrupting Git workers.
- **External Gitea:** when an operator supplies an external Gitea instance, Gitea uses its own separate web sign-in and HTTPS clone URL with the provisioned credentials shown under **Profile → Git connections**.

### Reset credentials

To recover or rotate a Gitea password:

1. Open **Profile → Git connections** and choose **Reset Git credentials** on the Fibe Git service card.
2. Confirm identity verification if required by the workspace security policy.
3. Fibe generates a new password and access token (`write:repository`, `read:repository`, `write:user`, `read:user`). All Gitea Repositories pick up the rotated token automatically, while any custom token pasted into an individual Repository's Credentials field remains untouched.

### Creating a Gitea repository

In a Personal workspace on Enterprise, open **Repositories → New Repository → Blank**.

- **Repository Name:** letters, digits, dashes, underscores, or dots; must be unique in the Gitea account (for example `my-new-app`).
- Turn on **Private** before creating the Repository if you want to restrict access. The switch starts off on the **Blank** form.
- Click **Create Repository**. Fibe creates the repository in Gitea and registers it in Fibe.

Push over HTTPS using the Gitea credentials or access token; the managed Fibe Git service does not expose SSH access.

### Provisioning failures

If Gitea provisioning stays pending after retries, open **Profile → Git connections** and click **Retry connection** on the Fibe Git service card. Uncertain remote mutations are held for administrator review rather than blindly repeated.

## What happens on connect

When a Repository is registered, Fibe:

1. Validates and normalizes the repository URL.
2. Discovers available branches.
3. Scans root Compose files (`fibe.yml`, `fibe.yaml`, `docker-compose.yml`, `docker-compose.yaml`) and `.env.example`.
4. Enables push event delivery: the Fibe Git service delivers events automatically for its repositories, while GitHub push and pull-request events require the GitHub App (a PAT-only Repository does not receive GitHub webhooks).

## Pushes

When a push arrives, Fibe:

1. Refreshes the branch list.
2. Auto-publishes new Template versions for any source-linked Template tracking a modified file (Enterprise).
3. Fires matching push or pull-request Tasks (Enterprise).
4. Sends a commit notification when the Repository's **Notifications** toggle is on (Enterprise; see [Inbox Notifications](/advanced/notifications/)).
5. Pulls the new commit into running development Playgrounds tracking the same branch without a full rollout, skipping services with local uncommitted changes. One-shot Tasks are never live-updated.

## Editing source from a Playground

Playground terminals include full Git tooling, and the Playground UI provides a diff view, commit message box, and push action. Commits pushed back to the Repository trigger normal push handling (including Enterprise source-linked Templates and Tasks).

## Repositories are owner-scoped

Each owner (Personal, or a Team on Enterprise) maintains its own Repository records and Git credentials. Two workspaces can connect the same upstream URL independently, and Enterprise Team workloads use Team-owned Git connections.

Forking a Template that points at someone else's Repository does not grant access to that Repository. Connect a separate Repository (or a fork of it) instead.

## Source-linked Templates

:::info[Enterprise]
Templates and their versions are Enterprise-only; Community installations have operator templates only.
:::

A Template can point to a Compose file inside a Repository so that:

1. Commits changing that file **auto-publish a new Template version** from the file at that commit.
2. Enabling **CI** creates a Task that runs against the latest version on push or pull request.

See [Specs → Source-linked Templates](/concepts/specs/#source-linked-templates) for details.

## FAQ

<details>
<summary>Which is better: GitHub App or PAT?</summary>

Prefer the GitHub App whenever it can be installed: installation tokens are short-lived, scoped per installation, and include automatic webhook delivery. Use a PAT for one-off repositories or organizations where installing the App is not possible.
</details>

<details>
<summary>Can a PAT be used for GitLab, Bitbucket, or another Git host?</summary>

No. Repository credentials only accept GitHub URLs. On Enterprise, push or import a mirror into the configured Fibe Git service to use code hosted elsewhere.
</details>

<details>
<summary>Fine-grained vs. classic PAT?</summary>

Both work. Prefer a fine-grained PAT scoped to the single repository with contents read/write and metadata read permissions. A classic PAT with `repo` scope grants broader access across all repositories.
</details>

<details>
<summary>What happens when a PAT expires?</summary>

Clones and GitHub API calls fail, and the Repository reports an authentication error on the next sync. Paste a fresh PAT into the Repository's Credentials field to restore access.
</details>

<details>
<summary>How are credentials rotated on a Repository?</summary>

Re-authenticate the connection or paste a new PAT in Repository settings, then revoke the old token on GitHub.
</details>

<details>
<summary>Where is the Gitea password if it was never saved? (Enterprise)</summary>

Open **Profile → Git connections** and select **Reveal Git credentials** on the **Fibe Git service** card (or **Open Gitea with Fibe** when bundled web access is enabled). If no password is stored ("Password is not saved for this account"), click **Reset Git credentials** under **Profile → Git connections** to generate a new one.
</details>

<details>
<summary>Can SSH be used with Gitea? (Enterprise)</summary>

No. The configured Fibe Git service uses HTTPS. Clone and push with the credentials shown on Profile or Git connections.
</details>

<details>
<summary>Are repositories created through Fibe public or private?</summary>

On the **Blank** tab, turn on **Private** before choosing **Create Repository** to create a private repository. Attaching an existing GitHub repository preserves its upstream visibility. See the SDK [greenfield workflow](/sdk/workflows/).
</details>

<details>
<summary>Why can't a Repository be deleted?</summary>

A Repository cannot be deleted while a Spec still references it. The error lists every blocking Spec; remove or repoint those Specs first.
</details>

## Related

- [Advanced → GitHub Apps](/advanced/github-apps/): manage GitHub App installations and Git connections.
- [Hosts](/concepts/hosts/): where repository source builds and runs.
- [Specs](/concepts/specs/): Templates and the launches they produce.
- [Tasks](/concepts/tasks/) (Enterprise): push- and PR-triggered runs.
- Reference: [`recipe-build-to-repo-url`](/reference/recipe-build-to-repo-url/), [`recipe-source-mount`](/reference/recipe-source-mount/), [`mode-trigger-vcs`](/reference/mode-trigger-vcs/).

# Fibe public site

Source for [fibe.gg](https://fibe.gg): the Fibe guide and the public
product pages. The guide has two sections. **Community** covers everything both
editions share (Community uses SQLite). **Enterprise** covers what Enterprise adds
(PostgreSQL, Redis, S3, Teams, Tasks, Library and more) and links back to the shared
core. Operators supply their own installation URL, Hosts and integrations.

| Route | Content |
| --- | --- |
| `/` | Home: both editions and key concepts |
| `/agents/`, `/cloud-agents/` | Agent workflows, supported providers (including Pi), and interactive Bridge demo |
| `/getting-started/` | Getting started paths: guided setup in Fibe Agents, Docker Compose (Community & Enterprise), Cloud Marketplaces (coming soon), first Playground & Agent, CLI/MCP; sidebar `gettingStarted` in `sidebars.js` |
| `/community/`, `/enterprise/` | Narrated walkthroughs for the non-reference guides in sidebars `community` and `enterprise` in `sidebars.js` |
| `/use-cases/` | Why builders use Fibe (formerly why.fibe.gg), copy in `src/data/useCases.js` |
| `/security/` | Self-hosted security dial, interactive API-key scope workbench, and OIDC/2FA layers |
| `/ecosystem/` | Fibe apps (Apple & Kotlin Multiplatform previews), CLI and open source tools, copy in `src/data/ecosystem.js` |
| `/questions/` | Frequently asked questions (formerly faq.fibe.gg), copy in `src/data/questions.js` |
| `/roadmap/` | Roadmap 2027 compares current capabilities with planned changes, with copy in `src/data/roadmap.js` |
| `/early-access/` | Hosted beta and Fibe Agents early-access request (formerly when.fibe.gg) |
| `/privacy/`, `/terms/` | Public website, companion app (including opt-in `push.fibe.gg` relay), and self-hosted legal terms |

The site's look is recorded in [DESIGN.md](DESIGN.md) and built in `src/css/custom.css`:
white and grey bands, Night Shell (`#1B1B42`) dark bands, one indigo accent, and
Bricolage Grotesque, Instrument Sans, Inter Variable and JetBrains Mono from
`@fontsource-variable` packages. It is English only. Mark Enterprise-only parts
of shared pages with a `:::info[Enterprise]` admonition or a trailing `(Enterprise)`.

## Content authority

[content-sources.json](content-sources.json) records the reviewed API and UI
commits and the selected SDK release.

Product terms: Host, Spec, Repository, Team, Task, Agent, Library, Audit Logs
and Playground.

Pages separate asynchronous operation acceptance from remote completion and
document relevant limits. Private contributor skills stay in their workspace
repositories and are never imported into this public guide.

## Develop and verify

Use the Node version in `.nvmrc` and the committed dependency lockfile:

```sh
npm ci
npm start
npm run build
npm run check-candidate
```

Start, build and deploy generate the tool guides, reference pages and raw
Markdown from committed content and SDK inputs. Run `npm run prepare-docs`
before invoking Docusaurus directly. `npm run build` fails on broken links and
generates search, LLM documents and per-page social cards. The candidate check
verifies canonical routes, contract digests and generated mirrors.

## Reproduce the contract snapshot

The revisions in `content-sources.json` identify the inputs to the public
snapshots. Use the sibling `fibe-community` and `fibe-enterprise` repositories
or set `FIBE_COMMUNITY_PATH` and `FIBE_ENTERPRISE_PATH` to checkouts containing
the corresponding commits. The importers read committed objects. SDK updates
use `fibe-sdk` or `FIBE_SDK_PATH` and the published release. Review the public
projection for each edition before publishing. Ordinary builds use the
committed snapshots without any API or SDK checkout.

```sh
npm run import-native-contracts
npm run import-seed-skills
npm run prepare-docs
npm run check-native-contracts
```

The native import also copies the five digest-pinned Enterprise backing images
from the selected deployment template into the public Compose quickstart. The
quickstart retains its own origin, network, storage and application image settings.
Run `npm run check-native-contracts` to detect drift before publishing.

Exact source OpenAPI and route-manifest bytes stay under `source-contracts/`, outside
the published static files. The public API projection follows approved product scope
even when source cleanup is incomplete. `static/native/public-contract.json` records
both source and published hashes; the source identity and Compose schema retain
upstream bytes. The public `fibe-tool-*` set is generated from the tagged public SDK MCP
contract and reviewed guidance in `source-contracts/sdk/tool-guidance.json`;
exact upstream seed text stays source-only because its parameter names can lag
the release. After `npm run prepare-docs`, run
`node scripts/import-seed-skills.mjs --check` to check the generated guides,
tool catalog and public schema offline. `--check-source` also checks the pinned SDK tag and its MCP tool contract. Runtime prompts are excluded.
Review the product prose and examples when advancing a source pin.

## Refresh the public SDK tool capture

Run this command with the public SDK release tag from the site checkout:

```sh
node scripts/refresh-sdk-tools.mjs <sdk-release-tag>
```

The refresh reads the SDK’s tagged MCP contract and published checksum manifest.
It updates the SDK provenance, regenerates the existing selection of tool guides
and schemas, and syncs the reference pages. Review the capture changes and the
notes in `source-contracts/sdk/tool-guidance.json` before building.

## Files and generated content

- `docs/`: user guide, API pages and curated reference pages.
- `skills/`: canonical product and Compose authoring guides.
- `docs/reference/`: the curated introduction, JSON-schema and behavior-contract
  pages are committed. The other reference pages are generated at their published
  paths from the authored skills and public tool guides. Add an ignore exception
  for new curated Markdown files directly under this directory.
- `src/data/apiReference.js`: partitions the published OpenAPI specification into
  three reference pages without inventing request or response schemas.
- `source-contracts/sdk/`: offline released tool-schema capture and reviewed guidance.
- `static/native/`: supported public contracts, released tool inputs and source/projection provenance; `static/schema.json` and
  `static/schemas/fibe-compose.v1.schema.json` are identical Compose schema mirrors.
- `static/install.sh` and `static/install/{community,enterprise}/compose.yaml`: one-line Docker installer and hosted self-contained Compose manifests.
- Each entry in `src/data/guideVideos.json` maps a guide to a video, poster and English captions under `static/video/`. The build generates the `/videos/` catalog, a watch page with a timestamped transcript for each recording, VideoObject metadata, video entries in `sitemap.xml` and links in the LLM exports. See `SCREENSHOTS.md` for the process.
- The build writes public tool guides to `static/seed-skills/` and the catalog
  to `docs/sdk/tools-catalog.md`. Update reviewed descriptions in `source-contracts/sdk/`.
- The build writes the public skills index to `static/llm-skills.txt` and the
  raw product guides to `static/skills/`.
- `plugins/`: search-adjacent LLM text and social-card generation.

## Publication

The Early Access form in `src/components/site/EarlyAccessForm.jsx` posts the email to `https://saas.fibe.live/register`. The footer links to the independent Buttondown newsletter. During local review, check validation and the form destination without submitting a live signup.

The origin is `fibegg-fixtures/fibe-landing`. Its canonical branch is `main`.
Pushes to `main` publish the build to Cloudflare Pages (`fibe-landing`) on `fibe.gg` (`whats.fibe.gg` and legacy subdomains 301-redirect to `fibe.gg` via Cloudflare Redirect Rules). Publishing this site
updates documentation only; it does not deploy or migrate Fibe installations.

## License

© fibe.gg. All rights reserved for the published site. Individual public skill
headers define their reuse terms.

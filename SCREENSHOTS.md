# Screenshot provenance

## Checkout examples, 1 January 2027

The public site and guides show one fictional project across the web app, Fibe Agents and the interactive examples. Use consistent names and data when refreshing these images. Keep production data and credentials out of captures.

The screenshots below use Fibe UI revision `67086d01557a` (build `checkout-20270101-67086d01557a`) in light mode. Chrome rendered the actual Community and Enterprise routes at 2× with local synthetic API responses. The examples illustrate UI states. They do not establish that a deployment, model call, GitHub request or test run took place.

| Image under `static/img/screens/` | Screen and sample data |
| --- | --- |
| `community/playgrounds-list.jpg` | Playgrounds at 1344 × 730. Nine rows across three Hosts. On dev-host, checkout-qa and checkout-main are running and cart-v1 is stopped. Export the same frame at 960 and 1600 px for the homepage WebPs. |
| `community/attach-github.jpg` | New Repository with acme/checkout-web on main and the lower anonymous GitHub request limit notice. |
| `community/launch.jpg` | Launch → Docker Compose. Use new-cart from checkout-web and main from checkout-api on dev-host. Both Repositories are ready. |
| `community/spec.jpg`, `community/spec-mobile.jpg` | Edit Checkout. Show web, API, worker, PostgreSQL and Redis. Both sizes use the same graph. |
| `community/open-service.jpg` | checkout-qa configuration with five connected services, expiration and an internal web URL. |
| `community/service-settings.jpg` | Configure web. Show the running branch, environment, port 3000 and internal visibility at qa.preview.example.com. |
| `community/host-autoconnect.jpg` | Hosts → Autoconnect. Use preview.example.com and the documentation address 192.0.2.24. |
| `community/api-key.jpg` | Create API Key dialog. Select specs:read, playgrounds:read and Available to Agents. Stop before key creation. |
| `community/configure-agent.jpg`, `community/opencode.jpg`, `community/pi.jpg` | Bridge → Create Agent. Select Codex, OpenCode or Pi with the read-only checkout key. |
| `community/checkout-agent.jpg` | Edit Agent → System Prompt. Ask checkout-agent to check the empty cart on checkout-qa and run tests before recommending a merge. |
| `enterprise/schedule.jpg` | Checkout tests → Schedule & Triggers. Pull requests from fix/retry on checkout-web run on dev-host. Send failure logs to checkout-agent. |

The site matrix also covers Community CLI authorization and Enterprise Library, Inbox preferences, webhook setup and Data Backup history. The Pi example shows the provider selection before creating the Agent. The three Create Agent views use the same six provider choices. The two list WebPs and graph and list targets come from the same capture run as the JPEGs.

The iPhone captures use a disposable Debug build of Fibe Agents (Build 51) at `cca6949bfb03e3f13f92cb1ccf817daee157ae13` with checkout-specific fixture data on an iPhone 17 simulator running iOS 26.5. The production app and test fixtures in the app repository are unchanged. `static/img/ecosystem/agents-rich.jpg` shows checkout status, CPU usage, recent activity and an action to open the QA preview. `agents-list.jpg` lists seven Agents, including the inbox assistant and release checks. `agents-manage.jpg` shows the running checkout-agent menu with Pin, Rename, Restart, Settings, Stop and Delete.

`ProductScreens` layers captures on the homepage, Agents, Cloud Agents, Use cases and Ecosystem. Keep each interactive image tied to the relevant demo screen. The older flat compositions in `scripts/hero-art.html` are historical. See `DESIGN.md` for the Security, Questions and Roadmap still lifes.

## Ecosystem platform previews

The platform tabs use `src/data/ecosystem.js` and `src/pages/ecosystem.js`. The eight Kotlin previews in `static/img/ecosystem/` match the screened 26 December 2026 gallery (`agents-kotlin@1.2026-12-26` and `hosts-kotlin@1.2026-12-26`). Android and Ubuntu use `2b06e38b`. The packaged Windows previews use `8ca185af` from CI run 51770288038. Match by application, platform and state within those screened builds. The JPEGs retain the full frame. Android uses 540 × 1200 and the desktops use 1440 × 900.

| Gallery platform | Agents | Hosts |
| --- | --- | --- |
| Android Phone | `agents-android-list.jpg` and `agents-android-checkpoints.jpg` | `hosts-android-machines.jpg` and `hosts-android-domains.jpg` |
| Ubuntu | `agents-linux-diff.jpg` | `hosts-linux-domains.jpg` |
| Windows | `agents-windows-checkpoints.jpg` | `hosts-windows-machines.jpg` |

Check Android, Windows, Linux and iPhone on the Fibe Agents card. Each tab must select the matching images, captions and alt text. The static hero pairs the Windows File Checkpoints view with the iPhone report. The Hosts previews remain as historical assets after guided Host setup moved into Fibe Agents. Re-export `ecosystem-social.png` when either image or the composition changes. Verify release availability separately from fixture previews.

## Hero alignment

The right edge of every hero meets the viewport, including when the artwork stacks below the text. The desktop captures behind the interactive demos extend through that edge. Check the slide from the right, reduced motion and final alignment on a running build with Playwright and Chrome.

```sh
NODE_PATH=../fibe-e2e-tests/node_modules CHROME_CHANNEL=chrome node scripts/check-hero-layout.mjs http://127.0.0.1:3000
```

## Social previews

`ProductHero` points Open Graph and Twitter to `static/img/heroes/<page>-social.png`. Keep the 1200 × 800 PNGs for sharing only. The live pages use the original image layers and demo controls.

After changing a capture, an illustration or its layout, build and serve the site locally. From this checkout, refresh all nine images with Playwright and an installed Chrome browser. The example uses the neighboring test checkout for Playwright. Adjust the URL to match the local server.

```sh
NODE_PATH=../fibe-e2e-tests/node_modules CHROME_CHANNEL=chrome node scripts/export-hero-previews.mjs http://127.0.0.1:3000
```

Keep the 600 and 1200 pixel WebP illustrations transparent. The export places them on white for sharing. Rebuild, run `npm run check-candidate` and repeat the hero check above. It samples the pixels around both image sizes and their social previews to catch any visible background.

## Interactive screenshots

The [interactive demo](https://fibe.gg/?demo=playgrounds) uses local sample data. Only previews with a **Try the demo** badge launch the demo. `ProductScreens` assigns the same explicit target to the badge and its image. Other marketing captures are static. Guide and static marketing screenshots open in an in-page fullscreen lightbox with captions (`src/components/ScreenshotLightbox.jsx`), even when they reuse a badged preview’s file. Direct links use the lower-case section name, for example [Bridge](https://fibe.gg/?demo=bridge) or [Audit Logs](https://fibe.gg/?demo=audit-logs). Closing the dialog discards the session.

On Cloud Agents, the Agent picture and its badge open the dedicated Cloud Agents Bridge dialog. Verify provider selection, Pi creation without a subscription switch, and a sample conversation. The Agents page and the root Bridge link open the workspace Explorer.

Check that the 56 px Agent launcher can be dragged to either edge without opening it. Activate it with Enter or a tap, select an Agent, then reopen it to check Inbox. The demo remembers the position until reset or close.

Keep the rows in `model.mjs` in the same order as the captured list. If the table or graph moves, regenerate `targets.mjs` with the Checkout workflow and the matching tests in `scripts/explorer.test.mjs`. After recapturing, check all nine row clicks on the homepage and all five services on the badged Use cases preview. In checkout-qa, change a service branch, then inspect its rollout logs. Check that a scheduled Stop leaves the same branch available after Start. Check touch, keyboard, small-screen navigation and direct demo links.

Run both demo checks against the same local build as the hero check. The entry check clicks the rendered rows and graph nodes, opens every direct section and creates a sample Pi Agent on Cloud Agents.

```sh
NODE_PATH=../fibe-e2e-tests/node_modules CHROME_CHANNEL=chrome node scripts/check-demo-launcher.mjs http://127.0.0.1:3000
NODE_PATH=../fibe-e2e-tests/node_modules CHROME_CHANNEL=chrome node scripts/check-demo-entry.mjs http://127.0.0.1:3000
```

## Guide videos

The Mac setup walkthrough and the early-access setup screenshot come from the private `fibe-assets/videos/2026-12-31-guided-host` project. This is the Fibe Agents build 61 interface on an iPhone 18 Pro Simulator with a scripted Mac and installer. The Cloudflare approval insert is simulated. Reuse its export script to refresh the video, poster and English captions together. Check the homepage, Getting Started, the video index and the watch page. The film uses on-screen instructions and music, so the transcript describes the actions.

The Community and Enterprise sidebars have one narrated walkthrough per guide outside `reference/`. Getting Started and external links are excluded. The build inserts the player after the opening paragraph or before the first subsection. This also covers the generated SDK tools catalog. Raw guide exports stay unchanged.

Keep the master edits, narration and synthetic fixtures in the private `fibe-assets/videos/2026-12-22-docs` project. Export only the web MP4, JPG poster and English WebVTT track to `static/video/`. The edition overviews retain their original URLs. Update the matching entry in `src/data/guideVideos.json` and run `npm run build` and `npm run check-candidate` before publication.

Each entry also generates a watch page at `/videos/<guide-id>/`. Keep the video title consistent with the poster and write a short description of the specific workflow shown. Set `uploadDate` to the ISO 8601 timestamp when that recording first went public. The December 22 recordings use the completion time of the Cloudflare deployment in [run 51118883459](https://github.com/fibegg-fixtures/fibe-landing/actions/runs/51118883459). Keep that date when editing a description or guide. Use numbered plain-text WebVTT cues so the watch page and `llms-full.txt` reproduce the narration.

## Developer workflow films

Four 60 fps Cinetic Studio product films (no narration; designed to read on mute or play with music and interface cues) live in `static/video/showcase/` (`developer-workflow`, `mcp-and-llms-txt`, `compose-to-playgrounds`, and `cloud-agents-on-the-go`) and are rendered via `src/components/ShowcaseReel.jsx` and `src/data/showcaseVideos.js` on the homepage, `/agents/`, `/cloud-agents/`, and `/videos/`. Their rebuildable Python/Skia source, edit plans, audio credits, and review verification live in `fibe-assets/videos/2026-12-24-developer-flow/`.

## Refresh

Use `fibe-skills/fibe-browser-audit/scripts/checkout/README.md` with the release distribution. The site export also includes CLI authorization, Enterprise Library, Inbox preferences, Team webhook setup and an example completed export under Data Backup → History. The Admin and inspector examples are synthetic like the launch flow. Refresh the editable handbook bundles separately.

The Hosts Machines and detail phone images were recaptured on 24 December 2026 from clean Hosts revision `07c4629` (Build 26) in light mode on an iPhone 17 simulator running iOS 26.5. The 26 December Checkout refresh regenerated all nine social previews. Home, Cloud Agents, Use Cases and Agents changed. The 31 December Checkout refresh updated six site captures (`checkout-agent`, `cli`, `open-service`, `spec-mobile`, `inbox`, and `transfer`) at UI revision `326359c3a95a` and regenerated all nine social previews; Agents, Cloud Agents, Early Access, Ecosystem, and Use Cases changed. The native phone images retain their original builds.

Editable handbook bundles in `handbook-sources/` retain separate screenshot inventories and build instructions. The checkout examples above apply to the site and online guide.

The 1 January 2027 review recaptured all 19 site examples at UI revision `67086d01557a`, including Team webhook setup through `/webhook_endpoints/new?workspace=team%3AStorefront`. Four JPEGs changed on disk (`cli`, `open-service`, `inbox` and `transfer`). The nine social previews were regenerated. Use Cases changed. The native examples and dated recordings retain their original builds.

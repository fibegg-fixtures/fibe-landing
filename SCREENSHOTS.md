# Screenshot provenance

## Checkout examples, 16 December 2026

The public site and guides show one fictional project across the web app, Fibe Agents and the interactive examples. Use consistent names and data when refreshing these images. Keep production data and credentials out of captures.

The screenshots below use Fibe UI revision `d82ba8b0198a47e75c57bac0c7bea97ff70511c0` in light mode. Chrome rendered the actual Community and Enterprise routes at 2× with local synthetic API responses. The examples illustrate UI states. They do not establish that a deployment, model call, GitHub request or test run took place.

| Image under `static/img/screens/` | Screen and sample data |
| --- | --- |
| `community/playgrounds-list.jpg` | Playgrounds at 1344 × 660. Nine rows across three Hosts. On dev-host, checkout-qa and checkout-main are running and cart-v1 is stopped. Export the same frame at 960 and 1600 px for the homepage WebPs. |
| `community/attach-github.jpg` | New Repository with acme/checkout-web on main. |
| `community/launch.jpg` | Launch → Docker Compose. Use new-cart from checkout-web and main from checkout-api on dev-host. Both Repositories are ready. |
| `community/spec.jpg`, `community/spec-mobile.jpg` | Edit Checkout. Show web, API, worker, PostgreSQL and Redis. Both sizes use the same graph. |
| `community/open-service.jpg` | checkout-qa configuration with five connected services, expiration and an internal web URL. |
| `community/service-settings.jpg` | Configure web. Show the running branch, environment, port 3000 and internal visibility at qa.preview.example.com. |
| `community/host-autoconnect.jpg` | Hosts → Autoconnect. Use preview.example.com and the documentation address 192.0.2.24. |
| `community/api-key.jpg` | Create API Key dialog. Select specs:read, playgrounds:read and Available to Agents. Stop before key creation. |
| `community/configure-agent.jpg`, `community/opencode.jpg` | Bridge → Create Agent. Select Codex or OpenCode with the read-only checkout key. |
| `community/checkout-agent.jpg` | Edit Agent → System Prompt. Ask checkout-agent to check the empty cart on checkout-qa and run tests before recommending a merge. |
| `enterprise/schedule.jpg` | Checkout tests → Schedule & Triggers. Pull requests from fix/retry on checkout-web run on dev-host. Send failure logs to checkout-agent. |

The iPhone captures use a disposable Debug build of Fibe Agents at `515df45dd0f687cafd5625401669426360f0b758` with checkout-specific fixture data on an iPhone 17 simulator running iOS 26.5. The production app and test fixtures in the app repository are unchanged. `static/img/ecosystem/agents-rich.jpg` shows checkout status, CPU usage, recent activity and an action to open the QA preview. `agents-list.jpg` lists seven Agents, including the inbox assistant and release checks. `agents-manage.jpg` shows the running checkout-agent menu.

`ProductScreens` layers captures on the homepage, Agents, Cloud Agents, Use cases and Ecosystem. Keep each interactive image tied to the relevant demo screen. The older flat compositions in `scripts/hero-art.html` are historical. The Security hero is an illustrative hardware still life described in `DESIGN.md`.

## Interactive screenshots

The [interactive demo](https://fibe.gg/?demo=playgrounds) uses local sample data. Only previews with a **Try the demo** badge launch the demo. `ProductScreens` assigns the same explicit target to the badge and its image. Other marketing captures are static. Guide screenshots open the full-size image in a new tab, even when they reuse a badged preview’s file. Direct links use the lower-case section name, for example [Bridge](https://fibe.gg/?demo=bridge) or [Audit Logs](https://fibe.gg/?demo=audit-logs). Closing the dialog discards the session.

Keep the rows in `model.mjs` in the same order as the captured list. If the table or graph moves, adjust the row measurements and node centers in `entry.mjs` and the matching tests in `scripts/explorer.test.mjs`. After recapturing, check all nine row clicks on the homepage and all five services on the badged Use cases preview. Verify that a branch combination launched in Use cases opens in checkout-qa, then inspect its rollout logs. Check touch, keyboard, small-screen navigation and direct demo links.

## Earlier captures still in use

The web product images were refreshed on 11 December 2026 from screened, synthetic fixture captures. Community images use Community API revision `50cb9c1b4ffcee8dcedaee1e55adbe83e91f07e1`; Enterprise images pair it with Enterprise API revision `73580c7a34e86969eb7e906cf2da0999dd5a94f5`. Both use UI revision `9b0dd62af8075c19e7163ae389e11a308f509523`. The captured UI states illustrate controls; they do not establish that every depicted operation was executed.

On 13 December 2026, the publication images were rebuilt with Flourish. Where a Fibe mark is visible, the new artwork is rendered over the screened capture at the original size and position. The dates and revisions describe the original captures. This visual refresh does not verify new product behavior. The handbook crops and website figures use the same source images.

| Site image | Capture |
| --- | --- |
| `static/img/screens/community/cli.jpg` | `community/current-cli-authorized.png` |
| `static/img/screens/enterprise/transfer.jpg` | `enterprise/current-data-backup-history.png` |
| `static/img/screens/enterprise/library.jpg` | `enterprise/current-library.png` |
| `static/img/screens/enterprise/webhook-setup.jpg` | `enterprise/current-team-webhook-new.png` |
| `static/img/screens/enterprise/inbox.jpg` | `enterprise/current-profile-advanced-notifications.png` |

The Hosts Machines and detail phone images were recaptured on 11 December 2026 from clean Hosts revision `958b182a7e5aa5871abc93519e553dc5a4aa6af9` using the in-memory Premium demo on an iPhone simulator; the ecosystem hero was regenerated from the refreshed Machines image. The Machines and detail screens were visually rechecked against clean Hosts revision `9f538737488a976479dcc4402ea771b766b39a73` on the same date; their product content and layout still match.

Editable handbook bundles in `handbook-sources/` retain separate screenshot inventories and build instructions. The checkout examples above apply to the site and online guide.

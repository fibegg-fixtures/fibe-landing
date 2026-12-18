---
name: fibe.gg
description: Fibe's public site and guide, stated the way a platform maker states a product. White and grey bands, one indigo light.
colors:
  ground: "#ffffff"
  ground-alt: "#f6f7fa"
  ground-deep: "#f0f2f6"
  ground-dark: "#1b1b42"
  code-bg: "#131120"
  code-text: "#dddaf2"
  code-prompt: "#5fd39a"
  code-key: "#b9a3ff"
  ink: "#20242e"
  ink-2: "#5e6676"
  ink-3: "#828b9d"
  hairline: "#dce0e8"
  hairline-soft: "#e6e9f0"
  on-dark: "#ffffff"
  on-dark-2: "#cfcce6"
  hairline-dark: "rgb(255 255 255 / 0.14)"
  accent: "#4f46e5"
  accent-hover: "#4338ca"
  accent-on-dark: "#a5b4fc"
  live: "#17643b"
  live-tint: "#eaf6ef"
  busy: "#805800"
  busy-tint: "#fff4d6"
  error: "#b42338"
  error-bg: "#fff0f1"
  product-hosts: "#175a47"
  product-community: "#2853ad"
  product-enterprise: "#623c99"
  product-agents: "#9d432e"
typography:
  display:
    fontFamily: "'Bricolage Grotesque Variable', 'Instrument Sans Variable', 'Inter Variable', -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "clamp(3rem, 7.2vw, 5.5rem)"
    fontWeight: 600
    lineHeight: 1.03
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "'Bricolage Grotesque Variable', 'Instrument Sans Variable', 'Inter Variable', -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "clamp(2.25rem, 4.5vw, 3.65rem)"
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: "-0.025em"
  title:
    fontFamily: "'Bricolage Grotesque Variable', 'Instrument Sans Variable', 'Inter Variable', -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "clamp(1.75rem, 2.8vw, 2.45rem)"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "-0.022em"
  lede:
    fontFamily: "'Instrument Sans Variable', 'Inter Variable', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "clamp(1.125rem, 1.55vw, 1.4rem)"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "-0.015em"
  body:
    fontFamily: "'Instrument Sans Variable', 'Inter Variable', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "-0.012em"
  label:
    fontFamily: "'JetBrains Mono Variable', ui-monospace, 'SF Mono', Menlo, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    letterSpacing: "0"
rounded:
  code: "6px"
  field: "12px"
  card: "14px"
  media: "18px"
  tile: "22px"
  feature: "28px"
  pill: "980px"
spacing:
  gutter: "clamp(1rem, 4vw, 2.75rem)"
  band: "clamp(4.5rem, 9.5vw, 8rem)"
  wide: "1180px"
  narrow: "980px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.ground}"
    rounded: "{rounded.pill}"
    padding: "0.7rem 1.4rem"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
  button-secondary:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.accent}"
    rounded: "{rounded.pill}"
    padding: "0.7rem 1.4rem"
  button-primary-on-dark:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ground-dark}"
    rounded: "{rounded.pill}"
  band-alt:
    backgroundColor: "{colors.ground-alt}"
    textColor: "{colors.ink}"
    padding: "{spacing.band} {spacing.gutter}"
  band-dark:
    backgroundColor: "{colors.ground-dark}"
    textColor: "{colors.on-dark}"
    padding: "{spacing.band} {spacing.gutter}"
  media-frame:
    backgroundColor: "{colors.ground}"
    rounded: "{rounded.media}"
  file-panel:
    backgroundColor: "{colors.ground-alt}"
    textColor: "{colors.ink}"
    rounded: "{rounded.media}"
  state-live:
    backgroundColor: "{colors.live-tint}"
    textColor: "{colors.live}"
    rounded: "{rounded.pill}"
    padding: "0.22rem 0.65rem"
  state-busy:
    backgroundColor: "{colors.busy-tint}"
    textColor: "{colors.busy}"
    rounded: "{rounded.pill}"
    padding: "0.22rem 0.65rem"
  field-pill:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: "3.6rem"
---

# Design System: fibe.gg

## Overview

**Creative direction: "The Platform Statement"**

One declarative sentence per screen, set huge, with the product's own artifact beside it as proof. The world was pinned by the owner as Apple-like: simple yet elegant. Full-bleed white and soft-grey bands alternate; each page has at most one Night Shell band, for its Agent or device moment, and the home page has one rounded Night Shell tile for the apps. Text sections have no boxes or rules around them; structure is the only ornament, and every artifact part links to its guide line.

The guide pages take the same world in their frame (sidebar, markdown, code, admonitions) and never restyle documentation meaning.

**Key Characteristics:**
- Typographic statement first; imagery is real product screenshots in 18px frames.
- A single light: Fibe indigo, only for actions, links and live state.
- Pills for actions, chevron text links for "read more".
- Light only (`color-scheme: light`); dark exists only as one band per page and the home page's app tile.
- Direct, engaging second-person voice ("you", "your") shared across the website and handbooks; Playground, Host, Spec and the other product terms are fixed.

## Colors

Cool neutral greys, near-black ink, one indigo, and two state colors that only appear as status.

### Primary
- **Fibe Indigo** (#4f46e5): primary pills, text links, chevrons, focus ring, selected menu item. Hover #4338ca (on Night Shell #6259e8). On dark surfaces it lifts to **Indigo Lifted** (#a5b4fc).

### Neutral & Night Shell
- **White Ground** (#ffffff) and **Daylight Canvas** (#f6f7fa): alternating bands; **Raised Grey** (#f0f2f6) is the hover step.
- **Ink** (#20242e) body and headings; **Muted Ink** (#5e6676) ledes and captions; **Control Border / Quiet Ink** (#828b9d) placeholders and the "quiet" display line.
- **Hairlines** (#dce0e8 firm, #e6e9f0 soft) divide list rows and table rows only. **Night Shell** (#1b1b42) serves as the dark band, ecosystem showcase, and closing Early Access banner with #ffffff headings, #cfcce6 body text, and #8f8cab muted text.
- **Code & Terminal** (#131120): dark in every theme per the Fibe Brand Book, with #dddaf2 code text, #5fd39a green prompts/values, and #b9a3ff violet keys.

### Product Identity Colors (identity marks only)
Use the exported Flourish SVG for each product. The tile and folded tilde use the product palette. The curved slash stays white. The following colors are palette anchors.
- **Hosts** (#175a47), **Community** (#2853ad), **Enterprise** (#623c99), **Agents** (#9d432e), and **Unscoped** (#111125) appear solely on scoped icon tiles and mono scope badges (`ProductBadge`), never on buttons, links, focus, or status.

### Tertiary (state only)
- **Running Green** (#17643b on #eaf6ef) for running/success; **In-Progress Amber** (#805800 on #fff4d6) for in-progress, warnings and the edition marker. Error red (#b42338 on #fff0f1) appears only in guide alerts and post-interaction form errors.

### Named Rules
**The One Light Rule.** Indigo is the only chromatic accent outside state colors. If a thing is not an action, a link or live state, it is ink or grey.
**The State Prints Itself Rule.** Status is a tinted pill with its own dot, stepping pending, in progress, running; never a bare color.

## Typography

**Display:** `Bricolage Grotesque Variable` (wordmark `fibe.` at weight 700, display statements, headlines, titles). **Text:** `Instrument Sans Variable` with `Inter Variable` Cyrillic fallback and system fallbacks. **Mono:** `JetBrains Mono Variable` for commands, Compose files, machine values, and uppercase mono eyebrows. All fonts are bundled locally via `@fontsource-variable` packages with zero CDN requests.

**Character:** large, tight, confident headings at weight 600; calm 17px reading text. The scale is fluid with `clamp()`.

### Hierarchy
- **Display** (600, 3rem to 5.5rem, 1.03, -0.03em): the hero statement, two lines, second line in Quiet Grey (`fx-quiet`).
- **Headline** (600, 2.25rem to 3.65rem, 1.06, -0.025em): one per band.
- **Title** (600, 1.75rem to 2.45rem, 1.12): step names and sub-statements.
- **Lede** (400, 1.125rem to 1.4rem, 1.4, Secondary Grey, max 44rem): one sentence under a statement.
- **Body** (400, 17px base, 1.6): guide prose at 48rem max measure; item blurbs 0.9375rem.
- **Label** (mono 0.75rem): file names and code only.

### Named Rules
**The Two-Line Rule.** A display statement breaks into two block lines; the second is secondary.
**The Balanced Rule.** Headings use `text-wrap: balance`, paragraphs `pretty`.

## Layout

Bands are full-bleed (`fx-band`, padding clamp 4.5rem to 8rem vertical, fluid gutter) holding a centered wrap of 1180px (`fx-wrap`) or 980px (`narrow`). Product pages pair copy with imagery and stack the copy first at 760px. The demo is centered. Other split bands pair statement and product at 0.9fr/1.1fr and can reverse. The concept index sits beside a sticky headline at 0.85fr/1.6fr (stacked at 996px). Editions are two columns of rows at 58rem. The Compose demo is a three-column stage (file, launch line, Playground) that stacks at 900px. Spacing is fluid `clamp()` rather than a fixed scale. Navbar is 3.25rem tall.

### Named Rules
**The Band Rhythm Rule.** Alternate white and grey bands; at most one Night Shell band per page, for its Agent or device moment (home: Agents); the home page's app tile is the one dark object on a light band.

## Elevation & Depth

Flat by default; depth is tonal (white on grey, grey on white). Only media and the live Playground lift.
- **Media** (`0 1px 2px rgb(0 0 0 / 0.06), 0 14px 36px -14px rgb(0 0 0 / 0.24)`): screenshots and guide figures.
- **Lift** (`0 2px 4px rgb(0 0 0 / 0.06), 0 24px 48px -18px rgb(0 0 0 / 0.28)`): the Playground panel, search sheet.
- **Navbar:** translucent white with 20px blur, drawn on a pseudo-element so the mobile drawer is unaffected.

### Named Rules
**The No Box Rule.** Sections are never wrapped in bordered or shadowed cards; hairlines separate rows, not containers.

## Shapes

Soft and consistent: pills (980px) for actions, status and fields; 18px media frames; 14px for code, cards, admonitions and pagination; 12px field; 22px tile; 28px for the ecosystem tile. Icons are drawn SVG (chevron 1.6 stroke, round caps).

## Components

### Buttons and links
Pill, 400 weight, 1rem. **Primary** indigo fill, white text; the fill stays indigo on Night Shell. **Secondary** indigo outline that fills on hover. **Chevron link** (`MoreLink`, `fx-more`): indigo text plus a small drawn chevron that slides 2px on hover. Color changes take 0.2s on `--fx-ease` (cubic-bezier(0.22, 1, 0.36, 1)). Focus is a 2px indigo outline at 3px offset.

### Compose demo (signature)
A dark Compose editor panel shows a two-repository `docker-compose.yml` (`build: .` with `react-frontend` and `fastapi-backend`), `APP_TITLE`/`APP_ENV` environment variables, and key `fibe.gg/*` labels (`repo_url`, `branch`, `port`, `subdomain`, `visibility`, `zerodowntime`, `healthcheck_path`) in compact JetBrains Mono where every quoted value is directly editable inline. An indigo launch line connects it to a white browser-window preview with tabs, an HTTPS address bar, a reload button that refreshes only the preview page, a mock storefront frontend displaying `APP_TITLE`, `APP_ENV`, and interactive bag/checkout calls to the backend, Basic Auth gating when `visibility` is `"internal"`, and a backend tab showing the live FastAPI healthcheck JSON. Status steps pending, rolling or starting (blinking dot), running. A replay control resets the launch sequence. Play once as the example comes into view. Render the running state for reduced motion and without JavaScript.

### Feature list
A typographic index: one hairline row per concept with a 600 title, its one-line grey definition and an indigo chevron; an Enterprise marker is quiet grey text under the title. No icons, no tiles.

### Editions
Align each edition’s mark, name, price basis, pitch, stack, feature list and guide link across two columns. Stack at 640px.

### Inputs and the install command
The Early Access email field has a control border and an indigo submit button. Stack them at 19rem of available form width. Focus adds an indigo ring. Explain what subscribers receive and keep free self-hosting accessible without signing up. The install command is a pill with a copy button.

### Navigation and footer
Thin translucent bar with a 0.875rem link size (0.82rem on smaller desktops), an indigo period after the brand, and an indigo-tinted Early Access link on wide screens that becomes a plain link in the drawer. Footer is the grey ground, 0.75rem text, three link columns above a hairline, support note and legal links.

## Do's and Don'ts

### Do:
- **Do** state one idea per band as a huge sentence and show the real artifact beside it.
- **Do** build every new surface from `--fx-*` tokens and the `fx-band`, `fx-display/headline/title/lede` classes.
- **Do** reuse `--fx-ease` for motion and honor `prefers-reduced-motion`.
- **Do** keep every capability reachable and link artifact parts to their guide page.
- **Do** show real screenshots; never invent logos, numbers or prices.

### Don't:
- **Don't** add a second accent color, gradients outside the Flourish artwork, or dark mode.
- **Don't** wrap sections in bordered or shadowed cards, or return to edition cards with bullet lists over a grid of icon cards.
- **Don't** use hard offset shadows or rectangular buttons.
- **Don't** use heavy technical jargon on marketing pages or invent customer logos, testimonials, or prices.

### Product hero artwork

The homepage opens with “Close your laptop. Keep building.” The two lines scale to fit beside a 960 or 1600 pixel WebP of the Playgrounds list and the Fibe Agents iPhone report (`static/img/ecosystem/agents-rich.jpg`). Keep the Running status readable behind the phone. On mobile, show the headline, explanation, signup and links before the images.

“Compose in. Playground out.” remains the signature line above the working example. Four links take visitors straight to the demo, Cloud Agents, network controls and editions.

Use `ProductHero` on marketing pages. Keep the copy aligned with the page content. The 3:2 artwork extends through the gutter to the right edge of the browser viewport, with square corners at that edge. On mobile, stack the artwork below the copy and keep it flush right. Tilted desktop screenshots continue off the right edge, as in `f7b8319`. Place product captures directly on white with soft shadows. Show paired phones in full. Use transparent artwork for Security, Questions and Roadmap so that the white page shows through around each object. Check the actual image edges at both resolutions.

On page entry, slide the artwork in from the right as a single composition over 700 ms with `--fx-ease`. Hold the text and signup controls still. With reduced motion, show the artwork in its final position immediately.

Home, Agents, Cloud Agents, Ecosystem and Use cases layer two real captures in `ProductScreens`. Only the preview marked **Try the demo** opens the interactive workspace. Keep the Playground rows and service diagram clickable. Each page shares its own artwork at 1200 × 800 as described in `SCREENSHOTS.md`.

In workflow examples, let visitors change a real input and see its effect on a sample result. Name external tools and edition requirements, keep the example local and link to the matching guide. Use the same reading order on phones and with a keyboard.

The Security hero is an illustrative still life created with ImageGen. Its subject is an unbranded fanless Linux mini PC and an unplugged indigo Ethernet cable on white.

<details>
<summary>Security background removal prompt</summary>

ImageGen edited `static/img/heroes/security-social.png` at commit `065ec5c`.

Edit this exact product photo for a white web page. Remove the entire grey tabletop and background. Deliver a clean photorealistic cutout with a genuinely transparent alpha background, preserving the existing brushed silver finned fanless mini PC, black feet, ports, unplugged dark indigo Ethernet lead and its transparent plug, from precisely the same camera viewpoint. Preserve the existing shapes, colors, realism and layout. The Ethernet socket is empty. Keep a subtle soft translucent contact shadow directly under the object and cable that falls off quickly to full transparency. Absolutely no visible floor, border, vignette, haze, or panel. Maintain landscape 3:2 proportions with the complete cable and unit fully inside the frame, scaled to occupy about 88% of the width, centered horizontally with clear transparent margin on all four sides. No text or branding.

</details>


### Questions hero artwork

The Questions hero uses the same indigo Ethernet cable as the Security and Roadmap illustrations. The curve and separate cap form a question mark.

<details>
<summary>Questions background removal prompt</summary>

ImageGen edited `static/img/heroes/questions-social.png` at commit `065ec5c`.

Remove the pale grey tabletop and entire background from this specific still life to produce a real transparent alpha cutout for a white website. Exactly preserve the centered rich blue Ethernet cable in the shape of the question mark, both clear connectors and the separate round blue dot beneath it. Preserve its proportions, direction and photographic realism. Keep only a delicate, soft translucent contact shadow right under the objects. The space inside the question mark and every area around the objects should be fully transparent with absolutely no color field, floor, border or vignette. Retain the 3:2 landscape canvas, object height about 86% of the image with breathing room all around it. No text, no new elements.

</details>

### Roadmap hero artwork

The Roadmap hero uses an indigo Ethernet cable as the route through a paper landscape. The 600 and 1200 pixel WebP files in `static/img/heroes/` share the same 3:2 composition.

The Roadmap social preview shows the same paper model against a white background at 1200 × 800.

<details>
<summary>Roadmap background removal prompt</summary>

ImageGen edited `static/img/heroes/roadmap-social.png` at commit `065ec5c`.

Edit the existing 3:2 landscape roadmap still life for seamless display on a pure white webpage. Transform this same composition into a single isolated physical miniature topographic model with a natural undulating die-cut outline made of layered white paper. Pull back a little to show the entire object, including the front edge of the paper. Keep the existing indigo Ethernet cable in the same sweeping S curve from the transparent disconnected plug in the lower left through the valley up to two silver servers on the top right. Preserve the distinctive white layered paper hills, camera angle, lighting, quality and dimensional relief, the clear plug and both silver servers. The shape of the outside contour should be organic, irregular and gently rounded following the hills, never a rectangular base or frame. Keep the landscape large and legible occupying about 91% of the width. The entire model must be contained in the canvas, every edge and corner surrounded by fully transparent space. Remove all background, sky and grey floor. Output real clear alpha transparency outside the model with just a small natural soft translucent contact shadow beneath the white paper edges. No logos, labels or text.

</details>

### Enterprise demo

Keep the circular 56 px Agent launcher draggable in the demo workspace. Leave the phone shortcuts and demo controls accessible. Moving the launcher should never open it.

The demo uses the product’s Inter typography, deep navy sidebar, compact tables and connected service diagram. Keep the sample data label and the close and reset controls visible. On phones, reserve the bottom bar for Playgrounds, Bridge, Tasks and the full menu. Sections expand with a real example under **How it works**. Bridge keeps its Agent list and chat visible, with help in Agent actions. State belongs to the current demo session. See [SCREENSHOTS.md](SCREENSHOTS.md) for image mappings.

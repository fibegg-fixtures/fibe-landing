// Check the rendered viewport edge, including the crossover to stacked heroes.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';

const {chromium} = createRequire(import.meta.url)('playwright');
const origin = process.argv[2] ?? 'http://127.0.0.1:3000';
const routes = ['/', '/cloud-agents/', '/use-cases/', '/agents/', '/security/', '/ecosystem/', '/questions/', '/roadmap/', '/early-access/'];
const widths = [320, 390, 760, 761, 1024, 1440, 1920];
const browser = await chromium.launch({channel: process.env.CHROME_CHANNEL});
try {
  const page = await browser.newPage({reducedMotion: 'reduce'});
  for (const route of routes) {
    await page.goto(new URL(route, origin).href);
    const art = page.locator('[data-hero-art]');
    await art.evaluate(async frame => {
      await document.fonts.ready;
      await Promise.all([...frame.querySelectorAll('img')].map(img => img.decode()));
    });
    for (const width of widths) {
      await page.setViewportSize({width, height: 900});
      const {gap, overflow, captureGap} = await art.evaluate(frame => {
        const {clientWidth, scrollWidth} = document.documentElement;
        const capture = frame.querySelector('img[data-fibe-demo], :scope > img');
        return {
          gap: clientWidth - frame.getBoundingClientRect().right,
          overflow: scrollWidth - clientWidth,
          // A tilted screen may extend past the edge. Paired phones stay inside the artwork.
          captureGap: capture ? clientWidth - capture.getBoundingClientRect().right : 0,
        };
      });
      const label = `${route} at ${width}px`;
      assert(Math.abs(gap) < 1, `${label} hero misses the viewport edge by ${gap}px`);
      assert(captureGap < 1, `${label} image ends ${captureGap}px before the edge`);
      assert.equal(overflow, 0, `${label} scrolls horizontally`);
    }
  }
  console.log(`Verified right viewport alignment on ${routes.length} pages at ${widths.length} widths`);
} finally {
  await browser.close();
}

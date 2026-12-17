// Optional refresh against a local production build. See SCREENSHOTS.md.
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';

const {chromium} = createRequire(import.meta.url)('playwright');
const origin = process.argv[2] ?? 'http://127.0.0.1:3000';
const browser = await chromium.launch({channel: process.env.CHROME_CHANNEL});
try {
  const page = await browser.newPage({
    viewport: {width: 1440, height: 900},
    deviceScaleFactor: 2,
    reducedMotion: 'reduce',
  });
  for (const name of ['home', 'cloud-agents', 'use-cases', 'agents', 'security', 'ecosystem', 'questions', 'roadmap', 'early-access']) {
    await page.goto(new URL(name === 'home' ? '/' : `/${name}/`, origin).href);
    const art = page.locator(`[data-hero-art="${name}"]`);
    // Export the real layers at 2x. The demo control belongs only on the live page.
    await page.addStyleTag({content: `
      [data-hero-art] {
        position: fixed !important;
        inset: 100px auto auto 100px !important;
        width: 600px !important;
        height: 400px !important;
        border-radius: 0 !important;
        z-index: 9999;
      }
      [data-hero-art] button[data-fibe-demo] { display: none !important; }
    `});
    await art.evaluate(async frame => {
      await document.fonts.ready;
      await Promise.all([...frame.querySelectorAll('img')].map(img => img.decode()));
    });
    const url = new URL(`../static/img/heroes/${name}-social.png`, import.meta.url);
    await art.screenshot({path: fileURLToPath(url), animations: 'disabled'});
    console.log(url.pathname);
  }
} finally {
  await browser.close();
}

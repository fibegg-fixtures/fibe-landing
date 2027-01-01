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
    assert.equal(await art.evaluate(frame => getComputedStyle(frame).animationName), 'none',
      `${route} should skip the entrance with reduced motion`);
    assert.equal(await art.evaluate(frame => getComputedStyle(frame).backgroundColor), 'rgb(255, 255, 255)',
      `${route} should use the white page background`);
    // A white container can still hide behind a grey rectangle in the artwork.
    // Check both responsive sources composited on white, plus the shared PNG.
    const edges = await art.evaluate(async frame => {
      const photo = frame.querySelector(':scope > img');
      if (!photo) return [];
      const urls = photo.srcset.split(',').map(source => source.trim().split(/\s+/)[0]);
      urls.push(new URL(document.querySelector('meta[property="og:image"]').content).pathname);
      return Promise.all(urls.map(async url => {
        const img = new Image();
        img.src = url;
        await img.decode();
        const canvas = document.createElement('canvas');
        canvas.width = 150;
        canvas.height = 100;
        const {width, height} = canvas;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#fff';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        const {data} = ctx.getImageData(0, 0, width, height);
        let white = 0;
        let sampled = 0;
        for (let y = 0; y < height; y++) {
          for (let x = 0; x < width; x++) {
            if (x && y && x < width - 1 && y < height - 1) continue;
            const i = 4 * (y * width + x);
            if (Math.min(data[i], data[i + 1], data[i + 2]) >= 250) white++;
            sampled++;
          }
        }
        return {url, fraction: white / sampled};
      }));
    });
    for (const {url, fraction} of edges) {
      assert(fraction > 0.95, `${url} blends into white along only ${Math.round(fraction * 100)}% of its edge`);
    }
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

    // Pause before enabling motion so a busy browser cannot finish the
    // entrance between the media change and the first sample.
    await art.evaluate(frame => { frame.style.animationPlayState = 'paused'; });
    await page.emulateMedia({reducedMotion: 'no-preference'});
    await page.waitForFunction(() => document.querySelector('[data-hero-art]')?.getAnimations().length);
    const positions = await art.evaluate(frame => {
      const [slide] = frame.getAnimations();
      if (!slide) return [];
      slide.pause();
      const duration = slide.effect.getComputedTiming().duration;
      return [0, 0.25, 1].map(progress => {
        slide.currentTime = duration * progress;
        const {left, right} = frame.getBoundingClientRect();
        const {clientWidth, scrollWidth} = document.documentElement;
        return {left, right, overflow: scrollWidth - clientWidth, edge: clientWidth};
      });
    });
    assert.equal(positions.length, 3, `${route} is missing the hero entrance`);
    const [start, middle, end] = positions;
    assert(Math.abs(start.left - start.edge) < 1 && start.left > middle.left && middle.left > end.left,
      `${route} should slide in from the right`);
    assert(Math.abs(end.right - end.edge) < 1, `${route} should settle flush with the viewport`);
    assert(positions.every(p => p.overflow === 0), `${route} scrolls horizontally during entry`);
    await page.emulateMedia({reducedMotion: 'reduce'});
  }
  console.log(`Verified hero motion and reduced motion on ${routes.length} pages, alignment at ${widths.length} widths`);
} finally {
  await browser.close();
}

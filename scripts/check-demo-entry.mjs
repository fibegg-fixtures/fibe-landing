// Verify where real clicks land on the rendered images, including rotation and overlapping layers.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {list, graph} from '../src/components/explorer/targets.mjs';
import {sections} from '../src/components/explorer/entry.mjs';
const {chromium} = createRequire(import.meta.url)('playwright');
const origin = process.argv[2] ?? 'http://127.0.0.1:3000';
const browser = await chromium.launch({channel: process.env.CHROME_CHANNEL});
try {
  for (const width of [1440, 390, 320]) {
    const page = await browser.newPage({
      viewport: {width, height: width === 1440 ? 900 : 844},
      reducedMotion: 'reduce',
    });
    page.setDefaultTimeout(4500);
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    const dialog = page.locator('dialog[open]').first();
    const button = (name) => dialog.getByRole('button', {name, exact: typeof name === 'string'});
    const close = async () => {
      await page.keyboard.press('Escape');
      await dialog.waitFor({state: 'hidden'});
    };
    for (const [url, key, frame] of [
      ['/', 'playgrounds', list],
      ['/use-cases/', 'service', graph],
    ]) {
      await page.goto(origin + url);
      const img = page.locator('img[data-fibe-demo="' + key + '"]').first();
      await img.evaluate(async (i) => {
        await document.fonts.ready;
        await i.decode();
        i.scrollIntoView({block: 'center', behavior: 'instant'});
      });
      for (const [name, x, y, w, h] of frame.targets) {
        await img.evaluate((i) => i.scrollIntoView({block: 'center', behavior: 'instant'}));
        const pt = await img.evaluate(
          (el, {x, y, w, h, frame}) => {
            const rect = el.getBoundingClientRect();
            const angle = (parseFloat(getComputedStyle(el).rotate || '0') * Math.PI) / 180 || 0;
            for (const a of [0.28, 0.5, 0.75, 0.1, 0.9])
              for (const b of [0.5, 0.2, 0.8]) {
                const u = ((x + a * w) / frame.width - 0.5) * el.clientWidth;
                const v = ((y + b * h) / frame.height - 0.5) * el.clientHeight;
                const left = rect.left + rect.width / 2 + u * Math.cos(angle) - v * Math.sin(angle);
                const top = rect.top + rect.height / 2 + v * Math.cos(angle) + u * Math.sin(angle);
                if (document.elementFromPoint(left, top) === el) return [left, top];
              }
          },
          {x, y, w, h, frame},
        );
        assert.ok(pt, width + ' covered ' + name);
        await page.mouse.click(...pt);
        await dialog.locator('[data-page="Configuration"]').waitFor();
        const result = await dialog
          .locator(key === 'playgrounds' ? 'h2' : '[aria-label="Services"] [aria-pressed=true]')
          .first()
          .innerText();
        assert.equal(result.split('\n')[0], name, width + ' clicked ' + name + ' got ' + result);
        if (name === 'checkout-qa') {
          await button(/^Expiration/).click();
          await dialog.getByRole('combobox', {name: 'Expiration'}).selectOption('Stop');
          await button('Save expiration').click();
          await button('Simulate scheduled Stop').click();
          await button('Start').click();
          await button('Stop').waitFor();
          assert.match(await button(/^Expiration/).innerText(), /Never/i);
        }
        await close();
        console.log(width, key, name, 'ok');
      }
    }
    for (const name of sections) {
      await page.goto(origin + '/?demo=' + name.toLowerCase().replace(' ', '-'));
      await dialog.locator('[data-page="' + name + '"]').waitFor();
      await close();
    }
    console.log(width, 'all sections');
    await page.goto(origin + '/cloud-agents/');
    await page.locator('button[data-fibe-demo=agent]').first().click();
    await button(/Create Agent/i)
      .first()
      .click();
    await dialog.locator('[data-provider=pi]').click();
    assert.equal(await dialog.getByText('Subscription', {exact: true}).count(), 0);
    await button('Create Agent').last().click();
    await dialog.getByLabel('Message Pi agent (pi.dev)').waitFor();
    await button('Reset demo').click();
    await button('Close demo').click();
    await dialog.waitFor({state: 'hidden'});
    assert.deepEqual(errors, []);
    console.log(width, 'Cloud Agents ok');
    await page.close();
  }
} finally {
  await browser.close();
}

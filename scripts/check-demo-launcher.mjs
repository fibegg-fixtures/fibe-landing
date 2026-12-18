// Run against a local production build with the same Chrome setup as the hero check.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';

const {chromium} = createRequire(import.meta.url)('playwright');
const origin = process.argv[2] ?? 'http://127.0.0.1:3000';
const browser = await chromium.launch({channel: process.env.CHROME_CHANNEL});
try {
  for (const width of [320, 390, 768, 901, 1440]) {
    const page = await browser.newPage({viewport: {width, height: 800}, hasTouch: true, reducedMotion: 'reduce'});
    page.setDefaultTimeout(5000);
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(origin + '/?demo=playgrounds');
    const fab = page.getByRole('button', {name: 'Agent launcher'});
    const popup = page.getByRole('dialog', {name: 'Switch Agents or open Inbox'});
    const frame = fab.locator('..');
    await fab.waitFor();
    const start = await fab.boundingBox();
    assert.equal(start.width, 56);
    assert.equal(start.height, 56);
    const bounds = await frame.boundingBox();
    const x = bounds.x + 44;
    const y = bounds.y + 160;
    await page.mouse.move(start.x + 28, start.y + 28);
    await page.mouse.down();
    await page.mouse.move(x, y, {steps: 10});
    await page.mouse.up();
    await page.mouse.move(start.x, start.y);
    assert.equal(await popup.count(), 0, 'Dragging opened the launcher');
    const moved = await fab.boundingBox();
    assert(Math.abs(moved.x + 28 - x) <= 1 && Math.abs(moved.y + 28 - y) <= 1);
    await fab.tap();
    await popup.waitFor();
    assert(await popup.evaluate(el => el.scrollWidth <= el.clientWidth));
    await page.keyboard.press('Escape');
    await popup.waitFor({state: 'hidden'});
    assert(await fab.evaluate(el => document.activeElement === el));
    await page.keyboard.press('Enter');
    const agent = popup.getByRole('button', {name: 'checkout-agent'});
    await agent.click();
    const composer = page.getByLabel('Talk to Fibe');
    await composer.fill('Draft to keep');
    assert.deepEqual(await fab.boundingBox(), moved);
    await fab.tap();
    await popup.getByRole('button', {name: /Inbox/}).tap();
    await page.getByRole('heading', {name: 'Inbox'}).waitFor();
    await fab.tap();
    await agent.tap();
    assert.equal(await composer.inputValue(), 'Draft to keep');
    await page.getByRole('button', {name: 'Reset demo'}).click();
    await page.getByRole('button', {name: 'Open checkout-qa'}).waitFor();
    assert.deepEqual(await fab.boundingBox(), start);
    assert.deepEqual(errors, []);
    console.log(width, 'drag, tap, keyboard, Inbox, draft and reset passed');
    await page.close();
  }
} finally {
  await browser.close();
}

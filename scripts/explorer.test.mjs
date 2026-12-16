import test from 'node:test';
import assert from 'node:assert/strict';
import {entryFor} from '../src/components/explorer/entry.mjs';
import {createPlaygrounds, updatePlayground} from '../src/components/explorer/model.mjs';

test('each row opens its own Playground in both list exports', () => {
  for (const width of [960, 1600]) {
    const img = {src: '/img/heroes/playgrounds-' + width + '.webp', clientWidth: width, clientHeight: width * 660 / 1344};
    assert.deepEqual(entryFor(img), {section: 'Playgrounds'});
    assert.deepEqual(entryFor(img, {offsetX: 10, offsetY: 210}), {section: 'Playgrounds'});
    createPlaygrounds().forEach((_, row) => {
      const event = {offsetX: width * 0.3, offsetY: (211 + row * 41) * img.clientHeight / 660};
      assert.deepEqual(entryFor(img, event), {section: 'Configuration', row});
    });
  }
});

test('the cropped service screenshot uses the same nodes as the full capture', () => {
  for (const clientHeight of [220, 260]) {
    const img = {src: '/img/screens/community/open-service.jpg', clientWidth: 500, clientHeight};
    assert.equal(entryFor(img, {offsetX: 228, offsetY: 121}).service, 'api');
    assert.equal(entryFor(img, {offsetX: 140, offsetY: 190}).service, 'cache');
    assert.equal(entryFor(img, {offsetX: 30, offsetY: 10}).service, undefined);
  }
});

test('every project has valid dependencies and service logs', () => {
  for (const pg of createPlaygrounds()) {
    for (const s of pg.services) {
      assert.ok(pg.logs.some(line => line.service === s.name));
      for (const dep of s.needs || []) assert.ok(pg.services.some(other => other.name === dep));
      if (s.repo) assert.ok(s.branches.includes(s.branch));
    }
  }
});

test('preview choices and rollouts affect only the targeted Playground and service', () => {
  const [qa, main] = createPlaygrounds({web: 'main', api: 'tax-fix'});
  assert.equal(qa.services[0].branch, 'main');
  assert.equal(qa.services[1].branch, 'tax-fix');
  assert.equal(main.services[1].branch, 'main');
  const pending = updatePlayground(qa, {type: 'rollout', name: 'web', branch: 'fix/retry'});
  assert.equal(pending.services[0].branch, 'main');
  assert.equal(pending.pending.branch, 'fix/retry');
  assert.equal(updatePlayground(pending, {type: 'toggle'}), pending);
  const completed = updatePlayground(pending, {type: 'finish'});
  assert.equal(completed.services[0].branch, 'fix/retry');
  assert.deepEqual(completed.services.slice(1), qa.services.slice(1));
  assert.equal(main.services[0].branch, 'main');
  assert.match(completed.logs.at(-1).message, /fix\/retry is healthy/);
  assert.equal(createPlaygrounds()[0].services[0].branch, 'new-cart');
});

test('stopped Playgrounds keep configuration and reject rollouts until started', () => {
  const cart = createPlaygrounds()[2];
  const change = {type: 'rollout', name: 'web', branch: 'new-cart'};
  assert.equal(updatePlayground(cart, change), cart);
  const running = updatePlayground(cart, {type: 'toggle'});
  assert.equal(running.stopped, false);
  assert.deepEqual(running.services, cart.services);
  assert.ok(updatePlayground(running, change).pending);
  assert.equal(updatePlayground(running, {...change, name: 'db'}), running);
  assert.equal(updatePlayground(running, {...change, branch: 'unknown'}), running);
});

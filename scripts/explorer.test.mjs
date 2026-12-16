import test from 'node:test';
import assert from 'node:assert/strict';
import {entryFor, entryFromSearch, sections} from '../src/components/explorer/entry.mjs';
import {change, createWorkspace, launchError} from '../src/components/explorer/workspace.mjs';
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

test('all sample sections have direct links and screenshots open the relevant flow', () => {
  for (const section of sections) {
    assert.equal(entryFromSearch('?demo=' + section.toLowerCase().replace(' ', '-')).section, section);
  }
  assert.equal(entryFromSearch('?demo=unknown'), undefined);
  assert.deepEqual(entryFor({src: '/schedule.jpg'}), {section: 'Tasks', tab: 'Schedule & Triggers'});
  assert.deepEqual(entryFor({src: '/inbox.jpg'}), {section: 'Settings', tab: 'Inbox'});
  assert.equal(entryFor({src: '/library.jpg'}), null);
});

test('Template versions apply to new launches only and quotas leave existing copies intact', () => {
  const original = createWorkspace({}, 1000000);
  const event = {type: 'launch', spec: 'Checkout', name: 'checkout-v2', host: 'dev-host', branches: {api: 'tax-fix'}, now: 1100000};
  const v2 = change(original, {type: 'version', value: 2, now: 1050000});
  const result = change(v2, event);
  assert.equal(result.items[0].version, 3);
  assert.equal(result.items.at(-1).version, 2);
  assert.equal(result.items.at(-1).services.length, 4);
  assert.equal(result.items.at(-1).services[1].branch, 'tax-fix');
  assert.equal(result.audit[0].resource, event.name);
  assert.deepEqual(result.notices, [event.name]);
  assert.match(launchError(result, event), /already exists/);
  const limited = change(result, {type: 'limit', value: 0, now: 1200000});
  assert.equal(limited.audit[0].channel, 'Admin');
  assert.equal(change(limited, {...event, name: 'another'}), limited);
  assert.equal(limited.items.length, 10);
});

test('maintenance blocks placements, leaves containers running and requires re-enabling CI', () => {
  const original = createWorkspace();
  const toggle = {type: 'host', name: 'dev-host', now: Date.now()};
  const ci = {type: 'task', source: 'Pull request', host: 'dev-host', branch: 'fix/retry', now: Date.now()};
  const disabled = change(original, toggle);
  assert.equal(disabled.items, original.items);
  assert.match(launchError(disabled, {host: 'dev-host', name: 'review'}), /enabled Host/);
  assert.equal(change(disabled, ci), disabled);
  const enabled = change(disabled, toggle);
  assert.equal(change(enabled, ci), enabled);
  const ready = change(enabled, {type: 'trigger', value: true, now: Date.now()});
  assert.equal(change(ready, {...ci, branch: 'main'}), ready);
  const result = change(ready, ci);
  assert.equal(result.runs[0].exit, 1);
  assert.equal(result.audit[0].channel, 'System');
});

test('a scheduled run keeps its watched-service result separately from manual runs', () => {
  const state = createWorkspace();
  const job = {type: 'task', source: 'Schedule', host: 'build-host', branch: 'main', now: Date.now()};
  assert.equal(change(state, job), state);
  const scheduled = change(state, {type: 'schedule', value: 'Every day at 9am', now: Date.now()});
  const result = change(scheduled, job);
  assert.equal(result.runs[0].exit, 0);
  assert.deepEqual(result.runs.slice(1), state.runs);
});

test('only accepted operations appear in the audit history, without duplicate completion events', () => {
  const state = createWorkspace();
  const action = {type: 'playground', name: 'checkout-qa', now: Date.now()};
  const pending = change(state, {...action, operation: {type: 'rollout', name: 'web', branch: 'main'}});
  assert.equal(pending.audit.length, state.audit.length + 1);
  assert.equal(change(pending, {...action, operation: {type: 'toggle'}}), pending);
  const completed = change(pending, {...action, operation: {type: 'finish'}});
  assert.equal(completed.items[0].services[0].branch, 'main');
  assert.equal(completed.audit, pending.audit);
});

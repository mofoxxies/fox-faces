import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

for (const userscript of [true, false]) {
  const avatar = name => ({
    dataset: { testid: 'UserAvatar-Container-' + name },
    closest() {}, querySelector() {},
    append(host) { this.layer = host; host.parentNode = this; }
  });
  const feed = [avatar('Wolf'), avatar('fox')];
  let refresh, changed, focus;
  const storage = new Map([['face_wolf', 'sample']]);
  const context = {
    document: {
      addEventListener() {}, querySelectorAll: () => feed,
      createElement: () => ({
        style: {}, attachShadow: () => ({ append() {} }),
        remove() { this.parentNode.layer = null; }
      })
    },
    Image: class { style = {} },
    MutationObserver: class { constructor(fn) { refresh = fn; } observe() {} },
    requestAnimationFrame: fn => fn(),
    window: { addEventListener(name, fn) { if (name === 'focus') focus = fn; } },
    browser: { storage: {
      local: { get: async () => ({}) },
      onChanged: { addListener(fn) { changed = fn; } }
    }}
  };
  if (userscript) context.GM_getValue = key => storage.get(key);
  runInNewContext(readFileSync(userscript ? 'FoxFaces.user.js' : 'extension/faces.js','utf8'), context);
  if (!userscript) changed({face_wolf: {newValue:'sample'}}, 'local');
  assert(feed[0].layer && !feed[1].layer);
  feed.push(avatar('WOLF'));
  refresh();
  assert(feed[2].layer);
  feed[0].dataset.testid = 'UserAvatar-Container-cat';
  refresh();
  assert(!feed[0].layer);
  storage.clear();
  if (userscript) focus();
  else changed({face_wolf:{}}, 'local');
  assert(feed.every(item => !item.layer));
}
console.log('Both builds passed matching, scroll, handle reuse and restore checks.');

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';

// Use Docusaurus's resolved sidebar and permalink. These include generated docs,
// custom slugs such as /api, and omit cross-links from one edition to the other.
export function checkGuideVideos(root) {
  const read = relative => fs.readFileSync(path.join(root, relative), 'utf8');
  const videos = JSON.parse(read('src/data/guideVideos.json'));
  const metadata = '.docusaurus/docusaurus-plugin-content-docs/default';
  const covered = new Set();
  const sources = new Set();

  for (const name of fs.readdirSync(path.join(root, metadata))) {
    if (!name.startsWith('site-docs-') || !name.endsWith('.json')) continue;
    const {id, sidebar, permalink} = JSON.parse(read(path.join(metadata, name)));
    const html = read(path.join('build', permalink, 'index.html'));
    const expected = ['community', 'enterprise'].includes(sidebar) && !id.startsWith('reference/');
    assert.equal((html.match(/data-guide-video=/g) || []).length, Number(expected), id);
    if (!expected) continue;

    const entry = videos[id];
    assert(entry, `Missing video for ${id}`);
    const {file, duration, title} = entry;
    assert(title?.trim() && /^\d+:[0-5]\d$/.test(duration), `Invalid video metadata for ${id}`);
    assert(!sources.has(file), `Duplicate video asset for ${id}`);
    sources.add(file);
    covered.add(id);

    const player = html.match(/<video\b[^>]*>[\s\S]*?<\/video>/)?.[0];
    assert(player && /preload=["']?none\b/.test(player) && !/\bautoplay\b/.test(player), id);
    const stem = `/video/${file}`;
    for (const ext of ['jpg', 'mp4', 'vtt']) {
      const url = `${stem}.${ext}`;
      const size = fs.statSync(path.join(root, 'build', url)).size;
      assert(size > 0 && size < 25 * 1024 * 1024, `Invalid asset size for ${url}`);
      assert(player.includes(url), `Missing ${url} on ${id}`);
    }
    const captions = read(`build${stem}.vtt`);
    assert(captions.startsWith('WEBVTT\n') && captions.includes(' --> '), `Invalid captions for ${id}`);
    const movie = fs.readFileSync(path.join(root, 'build', stem + '.mp4'));
    const index = movie.indexOf('moov');
    assert(index > 0 && index < movie.indexOf('mdat'), `MP4 needs fast start for ${id}`);
    if (file.startsWith('guides/')) {
      const digest = createHash('sha256').update(movie).digest('hex').slice(0, 10);
      assert.equal(file, `guides/${id.replaceAll('/', '-')}-${digest}`, id);
    }
  }

  assert(covered.size > 0, 'No guide metadata found');
  assert.deepEqual(covered, new Set(Object.keys(videos)), 'Unexpected entries in guideVideos.json');
  return `${covered.size} narrated guide videos, posters and caption tracks verified`;
}

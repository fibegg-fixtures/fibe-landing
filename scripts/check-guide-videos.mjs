import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {load} from 'cheerio';

const origin = 'https://fibe.gg';

function structuredData($) {
  return $('script[type="application/ld+json"]')
    .toArray()
    .map(script => JSON.parse($(script).text()))
    .flatMap(entry => entry['@graph'] ?? [entry]);
}

function videoSchema(data, id) {
  const entries = data.filter(entry => entry['@type'] === 'VideoObject');
  assert.equal(entries.length, 1, id);
  return entries[0];
}

// Use Docusaurus's resolved sidebar and permalink. These include generated docs,
// custom slugs such as /api, and omit cross-links from one edition to the other.
export function checkGuideVideos(root) {
  const read = relative => fs.readFileSync(path.join(root, relative), 'utf8');
  const videos = JSON.parse(read('src/data/guideVideos.json'));
  // Individual site-docs-*.json files can survive after their route is retired.
  const data = JSON.parse(read('.docusaurus/globalData.json'));
  const {docs} = data['docusaurus-plugin-content-docs'].default.versions[0];
  const covered = new Set();
  const sources = new Set();
  const catalog = load(read('build/videos/index.html'));
  const llmsIndex = read('build/llms.txt');
  const full = read('build/llms-full.txt');
  const xml = load(read('build/sitemap.xml'), {xmlMode: true});
  const sitemap = new Map(
    xml('url')
      .toArray()
      .map(node => [xml(node).find('loc').text(), xml(node)]),
  );
  assert.equal(sitemap.size, xml('url').length, 'Duplicate sitemap location');
  assert(sitemap.has(origin + '/videos/'));
  assert.equal(xml('video\\:video').length, Object.keys(videos).length);
  assert(!sitemap.has(origin + '/search/'));
  assert.match(load(read('build/search/index.html'))('meta[name=robots]').attr('content'), /noindex/);
  for (const line of read('build/_redirects').split('\n')) {
    if (!line || line.startsWith('#')) continue;
    const [from, to, status] = line.split(/\s+/);
    assert.equal(status, '301');
    assert(!sitemap.has(origin + from) && sitemap.has(origin + to), line);
  }

  for (const {id, sidebar, path: permalink} of docs) {
    const html = read(path.join('build', permalink, 'index.html'));
    const expected = ['community', 'enterprise'].includes(sidebar) && !id.startsWith('reference/');
    assert.equal((html.match(/data-guide-video=/g) || []).length, Number(expected), id);
    if (!expected) continue;

    const entry = videos[id];
    assert(entry, `Missing video for ${id}`);
    const {file, duration, title, description, uploadDate} = entry;
    assert(title?.trim() && /^\d+:[0-5]\d$/.test(duration), `Invalid video metadata for ${id}`);
    assert(description?.trim() && Number.isFinite(Date.parse(uploadDate)), id);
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
    const guidePath = permalink.replace(/\/?$/, '/');
    const guide = load(html);
    const watchPath = guide('figure[data-guide-video] figcaption a').attr('href');
    assert.equal(watchPath, '/videos/' + id + '/', id);
    const url = origin + watchPath;
    const watch = load(read('build' + watchPath + 'index.html'));
    assert.equal(guide('link[rel=canonical]').attr('href'), origin + guidePath, id);
    assert.equal(watch('link[rel=canonical]').attr('href'), url, id);
    assert.doesNotMatch(watch('meta[name=robots]').attr('content'), /noindex/, id);
    assert.equal(watch('h1').text(), title, id);
    assert.equal(watch('meta[name=description]').attr('content'), description, id);
    assert.equal(watch('main figcaption p').text(), description, id);
    // Keep the player first in the initial HTML even when the heading wraps.
    assert.equal(watch('video').length, 1, id);
    const primary = watch('main > :first-child').find('video#video[controls][preload=metadata]');
    assert.equal(primary.length, 1, id);
    assert.equal(watch('main').find('video, h1, nav, #transcript').first().get(0), primary.get(0), id);
    assert(!primary.is('[autoplay]'), id);
    assert.equal(primary.attr('aria-label'), title, id);
    assert.equal(watch('video source').attr('src'), stem + '.mp4', id);
    assert.equal(watch('video').attr('poster'), stem + '.jpg', id);
    assert.equal(watch('video track[kind=captions]').attr('src'), stem + '.vtt', id);
    assert.equal(watch('meta[property="og:image"]').attr('content'), origin + stem + '.jpg', id);
    assert.equal(watch('meta[property="og:video"]').attr('content'), origin + stem + '.mp4', id);
    assert.equal(watch('main a[href="' + guidePath + '"]').length, 1, id);
    assert.equal(catalog('main a[href="' + watchPath + '"]').length, 1, id);

    const [minutes, remainder] = duration.split(':').map(Number);
    const seconds = minutes * 60 + remainder;
    const data = structuredData(watch);
    const schema = videoSchema(data, id);
    const embed = videoSchema(structuredData(guide), id);
    for (const video of [schema, embed]) {
      assert.equal(video['@id'], url + '#video', id);
      assert.equal(video.contentUrl, origin + stem + '.mp4', id);
      assert.equal(video.thumbnailUrl, origin + stem + '.jpg', id);
      assert.equal(video.name, title, id);
      assert.equal(video.description, description, id);
      assert.equal(video.duration, 'PT' + seconds + 'S', id);
      assert.equal(video.uploadDate, uploadDate, id);
    }
    assert.equal(schema.mainEntityOfPage['@id'], url + '#webpage', id);
    const page = data.find(entry => entry['@id'] === schema.mainEntityOfPage['@id']);
    assert.equal(page?.['@type'], 'WebPage', id);
    assert.equal(page.mainEntity?.['@id'], schema['@id'], id);
    assert(!embed.mainEntityOfPage, id);
    const lines = captions
      .trim()
      .split(/\r?\n\r?\n/)
      .slice(1)
      .flatMap(block => block.split(/\r?\n/).slice(2))
      .join(' ');
    const transcript = watch('#transcript p span:last-child')
      .toArray()
      .map(el => watch(el).text())
      .join('\n\n');
    assert.equal(transcript.replace(/\s+/g, ' '), lines, id);
    assert.equal(schema.transcript, transcript, id);
    assert(llmsIndex.includes(`](${url})`) && full.includes(`](${url})`) && full.includes(transcript), id);
    const record = sitemap.get(url);
    assert(record, id);
    for (const [field, value] of Object.entries({
      title,
      description,
      duration: String(seconds),
      publication_date: uploadDate,
      thumbnail_loc: schema.thumbnailUrl,
      content_loc: schema.contentUrl,
    })) {
      assert.equal(record.find('video\\:' + field).text(), value, id + ' sitemap ' + field);
    }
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
  return `${covered.size} guide videos, watch pages, transcripts, sitemap records and LLM exports verified`;
}

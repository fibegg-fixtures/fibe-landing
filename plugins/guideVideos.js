import fs from 'node:fs';
import path from 'node:path';
import {SHOWCASE_VIDEOS} from '../src/data/showcaseVideos';
import videos from '../src/data/guideVideos.json';

// Watch URLs belong to the guide, independent of the current MP4's content hash.
export const walkthroughs = Object.fromEntries(
  Object.entries(videos).map(([id, video]) => {
    const [minutes, seconds] = video.duration.split(':').map(Number);
    return [id, {...video, watchPath: `/videos/${id}/`, seconds: String(minutes * 60 + seconds)}];
  }),
);

// The exported English tracks have numbered, plain-text WebVTT cues. Join
// wrapped sentences and break at narration pauses, retaining the seek time.
export function readTranscript(siteDir, file) {
  const vtt = fs.readFileSync(path.join(siteDir, 'static/video', `${file}.vtt`), 'utf8');
  const [header, ...cues] = vtt.trim().split(/\r?\n\r?\n+/);
  if (header !== 'WEBVTT' || !cues.length) throw new Error(`Missing captions for ${file}`);
  const paragraphs = [];
  let end = 0;
  for (const cue of cues) {
    const [, timing, ...lines] = cue.split(/\r?\n/);
    const match = timing?.match(/^(\d\d):(\d\d):(\d\d\.\d{3}) --> (\d\d):(\d\d):(\d\d\.\d{3})$/);
    const text = lines.join(' ').trim();
    if (!match || !text || /[<>]/.test(text)) throw new Error(`Unexpected cue in ${file}: ${cue}`);
    const [, h, m, s, eh, em, es] = match.map(Number);
    const start = h * 3600 + m * 60 + s;
    const previous = paragraphs.at(-1);
    if (!previous || (/[.?!]$/.test(previous.text) && (start - end > 0.25 || start - previous.start >= 10))) {
      paragraphs.push({start, text});
    } else {
      previous.text += ' ' + text;
    }
    end = eh * 3600 + em * 60 + es;
  }
  return paragraphs;
}

export function videoPages({siteDir}) {
  return {
    name: 'guide-video-pages',
    getPathsToWatch: () => [path.join(siteDir, 'static/video/**/*.vtt')],
    async allContentLoaded({allContent, actions}) {
      const {docs} = allContent['docusaurus-plugin-content-docs'].default.loadedVersions[0];
      const guides = new Map(docs.map(doc => [doc.id, doc]));
      const catalog = Object.entries(walkthroughs).map(([id, {watchPath, file, title, description}]) => ({
        id,
        topic: id.includes('/') ? id.split('/')[0] : 'overview',
        watchPath,
        file,
        title,
        description,
        enterprise: guides.get(id)?.sidebar === 'enterprise',
      }));
      actions.addRoute({
        path: '/videos/',
        component: '@site/src/components/VideoIndex.jsx',
        exact: true,
        modules: {catalog: await actions.createData('catalog.json', JSON.stringify(catalog))},
      });
      async function addWatchPage(id, data) {
        actions.addRoute({
          path: data.watchPath,
          component: '@site/src/components/VideoPage.jsx',
          exact: true,
          modules: {video: await actions.createData(`${id.replaceAll('/', '-')}.json`, JSON.stringify(data))},
        });
      }
      for (const film of SHOWCASE_VIDEOS) {
        await addWatchPage(film.file, film);
      }
      for (const [id, video] of Object.entries(walkthroughs)) {
        const guide = guides.get(id);
        if (!guide || guide.unlisted) throw new Error(`Missing public video guide: ${id}`);
        await addWatchPage(id, {
          ...video,
          guideTitle: guide.title,
          guidePath: guide.permalink.replace(/\/?$/, '/'),
          transcript: readTranscript(siteDir, video.file),
        });
      }
    },
  };
}

// Extend the submitted sitemap only on the primary watch pages. Guide
// embeds are supplementary and keep their own text-result canonicals.
export async function videoSitemap({defaultCreateSitemapItems, ...params}) {
  const items = await defaultCreateSitemapItems(params);
  const byPath = new Map([...Object.values(walkthroughs), ...SHOWCASE_VIDEOS].map(video => [video.watchPath, video]));
  return items.map(item => {
    const video = byPath.get(new URL(item.url).pathname);
    if (!video) return item;
    const stem = `${params.siteConfig.url}/video/${video.file}`;
    return {
      ...item,
      video: {
        title: video.title,
        description: video.description,
        thumbnail_loc: `${stem}.jpg`,
        content_loc: `${stem}.mp4`,
        publication_date: video.uploadDate,
        duration: Number(video.seconds),
      },
    };
  });
}

// Insert after the introduction, without modifying generated Markdown, raw guides or skill exports.
export default function guideVideos() {
  return (tree, file) => {
    const id = file.path
      ?.split(path.sep + 'docs' + path.sep)
      .pop()
      ?.replace(/\.mdx?$/, '');
    const video = walkthroughs[id];
    if (!video) return;

    const index = tree.children.findIndex(
      node => node.type === 'paragraph' || (node.type === 'heading' && node.depth > 1),
    );
    if (index < 0) throw new Error(`No introduction in ${id}`);
    const afterIntro = tree.children[index].type === 'paragraph' ? index + 1 : index;
    tree.children.splice(afterIntro, 0, {
      type: 'mdxJsxFlowElement',
      name: 'GuideVideo',
      attributes: Object.entries(video).map(([name, value]) => ({
        type: 'mdxJsxAttribute',
        name,
        value,
      })),
      children: [],
    });
  };
}

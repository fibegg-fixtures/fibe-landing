

import fs from 'node:fs';
import path from 'node:path';
import {SHOWCASE_VIDEOS} from '../src/data/showcaseVideos';
import {readTranscript, walkthroughs} from './guideVideos';

const SITE_TITLE = 'Fibe';
const SITE_DESCRIPTION =
  'Fibe runs Docker Compose applications and AI Agents on your own servers. A Playground is a running environment for an app and its services. Fibe Community is free to self-host and includes a Personal workspace. Fibe Enterprise adds Teams, scheduled Tasks, Agent Presets, Library and Audit Logs. Enterprise licensing is per Host and per Team.';
const SITE_URL = 'https://fibe.gg';

const CATEGORIES = [
  {label: 'Getting started', dir: 'getting-started'},
  {label: 'Welcome', dir: '.', filter: (n) => ['intro', 'community', 'enterprise'].includes(n)},
  {label: 'Concepts', dir: 'concepts'},
  {label: 'Advanced Settings', dir: 'advanced'},
  {label: 'Authoring templates', dir: 'authoring'},
  {label: 'Operate', dir: 'operate'},
  {label: 'SDK, CLI & MCP', dir: 'sdk'},
  {label: 'Reference: API', dir: 'api'},
  {label: 'Reference (skills)', dir: 'reference'},
  {label: 'Reference: Tools', dir: 'reference/tools'},
];

function parseFrontmatter(source) {
  const m = source.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!m) return {data: {}, body: source};
  const data = {};
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (kv) data[kv[1]] = kv[2].replace(/^["']|["']$/g, '').trim();
  }
  return {data, body: source.slice(m[0].length)};
}

function listMarkdown(dirAbs) {
  if (!fs.existsSync(dirAbs)) return [];
  return fs
    .readdirSync(dirAbs)
    .filter((n) => n.endsWith('.md') || n.endsWith('.mdx'))
    .map((n) => path.join(dirAbs, n));
}

function pageMeta(filePath, baseSlug) {
  const source = fs.readFileSync(filePath, 'utf8');
  const {data, body} = parseFrontmatter(source);
  const base = path.basename(filePath).replace(/\.mdx?$/, '');
  const title = data.title || base.replace(/[-_]/g, ' ');
  const description = data.description || body.split(/\n\n/)[0].slice(0, 240).replace(/\n/g, ' ');
  const slug = data.slug || `/${baseSlug ? baseSlug + '/' : ''}${base === 'intro' && !baseSlug ? '' : base}`;
  const id = baseSlug ? `${baseSlug}/${base}` : base;
  return {title, description, slug, body, video: walkthroughs[id]};
}

export default function pluginLlmsTxt() {
  return {
    name: 'plugin-llms-txt',
    async postBuild({siteConfig, outDir, siteDir}) {
      const docsDir = path.resolve(siteDir, 'docs');
      const sources = JSON.parse(fs.readFileSync(path.join(siteDir, 'content-sources.json'), 'utf8'));
      // Getting-started steps for an assistant the user shared this file with. Kept free of
      // version numbers so it always points at the newest CLI release.
      const start = fs.readFileSync(path.join(siteDir, 'plugins', 'llms-start.md'), 'utf8').trim();
      const provenance = `Content reviewed ${sources.reviewed_at} against Community ${sources.community.revision}, Enterprise ${sources.enterprise.revision}, React ${sources.ui.revision}, and SDK ${sources.sdk.revision}. Source review does not establish passing runtime or provider workflows.`;

      const sections = [];
      for (const cat of CATEGORIES) {
        const dirAbs = path.join(docsDir, cat.dir);
        let files = listMarkdown(dirAbs);
        if (cat.filter) {
          files = files.filter((f) => cat.filter(path.basename(f, '.md')));
        }
        if (files.length === 0) continue;
        const entries = files
          .map((f) => pageMeta(f, cat.dir === '.' ? '' : cat.dir))
          .sort((a, b) => a.title.localeCompare(b.title));
        sections.push({label: cat.label, entries});
      }

      let llms = `# ${SITE_TITLE}\n\n> ${SITE_DESCRIPTION}\n\n${start}\n\n`;
      llms += `## Machine-readable contracts\n\n`;
      for (const [edition, directory] of [['Community', 'native/community'], ['Enterprise', 'native']]) {
        llms += `- [${edition} OpenAPI](${SITE_URL}/${directory}/openapi.json)\n`;
        llms += `- [${edition} route manifest](${SITE_URL}/${directory}/route-manifest.json)\n`;
        llms += `- [${edition} source contract identity](${SITE_URL}/${directory}/identity.json)\n`;
        llms += `- [${edition} public contract provenance](${SITE_URL}/${directory}/public-contract.json)\n`;
      }
      llms += `- [Pricing & licensing](${SITE_URL}/pricing.md): machine-readable self-hosted Community and Enterprise licensing summary.\n`;
      llms += `- [Compose template schema](${SITE_URL}/schema.json): accepted Compose and FIBE extension shapes.\n- [Released SDK tool schemas](${SITE_URL}/native/sdk-tool-schemas.json): input schemas of the public tools in the released SDK.\n- [Public skills index](${SITE_URL}/llm-skills.txt): raw product and released-consumer tool guides.\n\n`;
      llms += `## Product overview\n\n`;
      const overviewPages = [
        ['Fibe', '/', 'Self-hosted Docker Compose Playgrounds and AI Agents in Community and Enterprise.'],
        ['Video walkthroughs', '/videos/', 'Product walkthroughs covering Docker Compose Playgrounds, 24/7 Cloud Agents, MCP setup, security, and team automation.'],
        ['24/7 Cloud Agents', '/cloud-agents/', 'Always-on configurable cloud Agents on your own hardware using your AI subscriptions or API keys.'],
        ['Developer & CI/CD Agents', '/agents/', 'Mirror local coding Agent setups in the cloud, steer from mobile, and wire into CI/CD triggers.'],
        ['Use cases', '/use-cases/', 'Seven workflows for solo builders, small businesses, engineering teams, and research labs.'],
        ['Security & Isolation', '/security/', 'Private VPCs, operator security groups, resource-scoped Fibe API keys, local models, and offline operation.'],
        ['Ecosystem', '/ecosystem/', 'Fibe Hosts and Fibe Agents on iPhone, iPad, Mac, Android, Windows, and Linux, plus the fibe CLI, Go SDK, and MCP server.'],
        ['Questions', '/questions/', 'Answers on pricing, self-hosting, privacy, offline models, and getting started.'],
        ['Roadmap 2027', '/roadmap/', 'Current capabilities and planned 2027 changes to Playground access, Fibe Agents, event-driven Agent triggers, Templates, and Team permissions.'],
        ['Early access', '/early-access/', 'Request a personal beta environment and a Fibe Agents invite.'],
      ];
      for (const [title, route, desc] of overviewPages) {
        llms += `- [${title}](${SITE_URL}${route}): ${desc}\n`;
      }
      const films = '## Product walkthroughs\n\n' + SHOWCASE_VIDEOS.map(film =>
        `- [${film.title}](${SITE_URL}${film.watchPath}): ${film.description}`
      ).join('\n') + '\n\n';
      llms += '\n' + films;
      for (const s of sections) {
        llms += `## ${s.label}\n\n`;
        for (const e of s.entries) {
          const url = `${SITE_URL}${e.slug}/`.replace(/\/+$/, '/');
          llms += `- [${e.title}](${url}): ${e.description}\n`;
          if (e.video) {
            llms += `  - [${e.video.title} (${e.video.duration}, video and transcript)](${SITE_URL}${e.video.watchPath})\n`;
          }
        }
        llms += '\n';
      }
      llms += `## About this index\n\n${provenance}\n\n`;
      llms += `## Optional\n\n- [llms-full.txt](${SITE_URL}/llms-full.txt): guide Markdown and English video transcripts.\n`;

      fs.writeFileSync(path.join(outDir, 'llms.txt'), llms);

      let full = `# ${SITE_TITLE} guide\n\n${SITE_DESCRIPTION}\n\n${SITE_URL}\n\n${start}\n\n`;
      full += `${provenance}\n\nCommunity OpenAPI: ${SITE_URL}/native/community/openapi.json\nEnterprise OpenAPI: ${SITE_URL}/native/openapi.json\nCompose template schema: ${SITE_URL}/schema.json\n\n`;
      full += films;
      for (const s of sections) {
        full += `\n---\n\n# ${s.label}\n\n`;
        for (const e of s.entries) {
          const url = `${SITE_URL}${e.slug}/`.replace(/\/+$/, '/');
          full += `\n\n## ${e.title}\n> ${url}\n\n${e.body.trim()}\n`;
          if (e.video) {
            const {file, title, description, watchPath} = e.video;
            const transcript = readTranscript(siteDir, file).map(p => p.text).join('\n\n');
            full += `\n### [${title}](${SITE_URL}${watchPath})\n\n${description}\n\n**Video transcript**\n\n${transcript}\n`;
          }
        }
      }
      fs.writeFileSync(path.join(outDir, 'llms-full.txt'), full);

      console.log(`[plugin-llms-txt] wrote ${path.join(outDir, 'llms.txt')} and llms-full.txt`);
    },
  };
}

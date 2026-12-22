// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';
import guideVideos, {videoPages, videoSitemap} from './plugins/guideVideos';
import path from 'path';
import {fileURLToPath} from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Fibe',
  tagline: 'Launch Docker Compose Playgrounds and 24/7 Cloud Agents together on your own servers.',
  favicon: 'img/favicon.ico',

  url: 'https://fibe.gg',
  baseUrl: '/',
  organizationName: 'fibegg-fixtures',
  projectName: 'fibe-landing',
  trailingSlash: true,
  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  future: {v4: true},


  headTags: [
    {tagName: 'link', attributes: {rel: 'icon', type: 'image/svg+xml', sizes: 'any', href: '/img/fibe.svg'}},
    {tagName: 'link', attributes: {rel: 'apple-touch-icon', sizes: '180x180', href: '/img/apple-touch-icon.png'}},
    {tagName: 'link', attributes: {rel: 'icon', type: 'image/png', sizes: '192x192', href: '/img/icon-192.png'}},
    {tagName: 'link', attributes: {rel: 'icon', type: 'image/png', sizes: '512x512', href: '/img/icon-512.png'}},
    {tagName: 'link', attributes: {rel: 'manifest', href: '/site.webmanifest'}},
    {tagName: 'meta', attributes: {name: 'theme-color', content: '#ffffff'}},
    {tagName: 'meta', attributes: {property: 'og:site_name', content: 'Fibe'}},
    {tagName: 'link', attributes: {rel: 'alternate', type: 'text/plain', title: 'LLMs index', href: '/llms.txt'}},
    {
      tagName: 'script',
      attributes: {type: 'application/ld+json'},
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Organization',
            '@id': 'https://fibe.gg/#organization',
            name: 'Fibe',
            url: 'https://fibe.gg',
            email: 'support@fibe.gg',
            logo: {
              '@type': 'ImageObject',
              url: 'https://fibe.gg/img/icon-512.png',
              width: 512,
              height: 512,
            },
            sameAs: ['https://github.com/fibegg'],
            description:
              'Self-hosted platform for launching Docker Compose Playgrounds and steering always-on 24/7 Cloud Agents on your own servers.',
          },
          {
            '@type': 'WebSite',
            '@id': 'https://fibe.gg/#website',
            name: 'Fibe',
            alternateName: 'Fibe user guide and skills',
            url: 'https://fibe.gg',
            inLanguage: 'en',
            description:
              'Launch Docker Compose Playgrounds and always-on 24/7 Cloud Agents on your own servers, from simple cloud setups to strict offline security.',
            publisher: {'@id': 'https://fibe.gg/#organization'},
          },
        ],
      }),
    },
  ],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.js',
          beforeDefaultRemarkPlugins: [guideVideos],
          showLastUpdateTime: true,
          editUrl: undefined,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
        sitemap: {
          changefreq: null,
          priority: null,
          createSitemapItems: videoSitemap,
          ignorePatterns: ['/tags/**', '/search', '/search/'],
          filename: 'sitemap.xml',
        },
      }),
    ],
  ],

  themes: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      /** @type {import('@easyops-cn/docusaurus-search-local').PluginOptions} */
      ({
        hashed: true,
        language: ['en'],
        docsRouteBasePath: '/',
        indexBlog: false,
        highlightSearchTermsOnTargetPage: true,
        searchResultLimits: 10,
        searchBarShortcutHint: true,
      }),
    ],
  ],

  plugins: [
    videoPages,
    path.resolve(__dirname, './plugins/plugin-llms-txt.js'),
    path.resolve(__dirname, './plugins/plugin-og-images.js'),
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/og-default.png',
      metadata: [
        {name: 'description', content: 'Launch Docker Compose Playgrounds and always-on 24/7 Cloud Agents on your own servers, from simple cloud setups to strict offline security.'},
        {name: 'keywords', content: 'Fibe, fibe.gg, Docker, Docker Compose, dev environment, AI agent, Agent, Host, Playground, Task, Bazaar, template, developer tools'},
        {name: 'author', content: 'Fibe'},
        {property: 'og:type', content: 'website'},
        {property: 'og:image:width', content: '1200'},
        {property: 'og:image:height', content: '630'},
        {name: 'twitter:image:alt', content: 'Fibe user guide'},
        {name: 'robots', content: 'index, follow, max-image-preview:large, max-video-preview:-1'},
      ],
      colorMode: {
        defaultMode: 'light',
        disableSwitch: true,
        respectPrefersColorScheme: false,
      },
      navbar: {
        title: 'fibe',
        logo: {
          alt: 'Fibe',
          src: 'img/icon-192.png',
          width: 26,
          height: 26,
        },
        items: [
          {
            type: 'dropdown',
            label: 'Guides',
            position: 'left',
            items: [
              {type: 'docSidebar', sidebarId: 'gettingStarted', label: 'Getting started'},
              {type: 'docSidebar', sidebarId: 'community', label: 'Community guide'},
              {type: 'docSidebar', sidebarId: 'enterprise', label: 'Enterprise guide'},
              {to: '/videos/', label: 'Video walkthroughs'},
              {to: '/sdk/intro/', label: 'SDK, CLI & MCP'},
              {to: '/agents/', label: 'Developer & CI/CD Agents'},
            ],
          },
          {to: '/cloud-agents/', label: 'Cloud Agents', position: 'left'},
          {to: '/use-cases/', label: 'Use cases', position: 'left'},
          {to: '/security/', label: 'Security', position: 'left'},
          {to: '/ecosystem/', label: 'Ecosystem', position: 'left'},
          {to: '/questions/', label: 'Questions', position: 'left'},
          {to: '/roadmap/', label: 'Roadmap', position: 'left'},
          {type: 'search', position: 'right'},
          {
            to: '/early-access/',
            label: 'Early access',
            position: 'right',
            className: 'navbar__fibe-cta',
          },
        ],
      },
      footer: {
        style: 'light',
        copyright: `© ${new Date().getFullYear()} fibe.gg`,
      },
      prism: {
        theme: prismThemes.dracula,
        additionalLanguages: ['yaml', 'bash', 'ruby', 'docker'],
      },
    }),
};

export default config;

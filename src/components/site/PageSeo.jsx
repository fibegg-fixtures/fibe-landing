import React from 'react';
import Head from '@docusaurus/Head';

const SITE_URL = 'https://fibe.gg';

/**
 * Emits consistent canonical, OpenGraph, Twitter, and JSON-LD structured data
 * for standalone marketing/landing React pages.
 */
export default function PageSeo({path, title, description, ogTitle, ogDescription, breadcrumbs, mainEntity, jsonLd}) {
  const normalizedPath = path === '/' ? '/' : `/${path.replace(/^\/+|\/+$/g, '')}/`;
  const url = `${SITE_URL}${normalizedPath}`;
  const resolvedOgTitle = ogTitle || (path === '/' ? title : `${title} | Fibe`);
  const resolvedOgDescription = ogDescription || description;

  const graph = [];

  if (breadcrumbs && breadcrumbs.length > 0) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: crumb.path === '/' ? `${SITE_URL}/` : `${SITE_URL}/${crumb.path.replace(/^\/+|\/+$/g, '')}/`,
      })),
    });
  }

  graph.push({
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: resolvedOgTitle,
    description: resolvedOgDescription,
    mainEntity,
    inLanguage: 'en',
    isPartOf: {'@id': `${SITE_URL}/#website`},
    publisher: {'@id': `${SITE_URL}/#organization`},
  });

  if (Array.isArray(jsonLd)) {
    graph.push(...jsonLd);
  } else if (jsonLd) {
    graph.push(jsonLd);
  }

  const schema = {
    '@context': 'https://schema.org',
    '@graph': graph,
  };

  return (
    <Head>
      <link rel="canonical" href={url} />
      <meta property="og:title" content={resolvedOgTitle} />
      <meta property="og:description" content={resolvedOgDescription} />
      <meta property="og:url" content={url} />
      <meta name="twitter:title" content={resolvedOgTitle} />
      <meta name="twitter:description" content={resolvedOgDescription} />
      <script type="application/ld+json">{JSON.stringify(schema).replace(/</g, '\\u003c')}</script>
    </Head>
  );
}

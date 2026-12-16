import React from 'react';
import Link from '@docusaurus/Link';
import styles from './FeatureGrid.module.css';
import {Chevron} from './site/MoreLink';

const FEATURES = [
  {
    title: 'Hosts',
    blurb: 'Turn any Linux server—or the machine running Fibe—into a ready-to-deploy Host.',
    href: '/concepts/hosts/',
  },
  {
    title: 'Specs',
    blurb: 'Define an app once in Docker Compose and launch it as many times as needed.',
    href: '/concepts/specs/#templates',
  },
  {
    title: 'Playgrounds',
    blurb: 'Live, isolated environments with automatic HTTPS URLs, logs, and terminals.',
    href: '/concepts/playgrounds/',
  },
  {
    title: 'Repositories',
    blurb: 'Connect GitHub or Gitea repositories to build, branch, and deploy straight from Git.',
    href: '/concepts/repositories/',
  },
  {
    title: 'Agents',
    blurb: 'Claude Code, Codex, Gemini, Antigravity, and OpenCode running in containers on your Host.',
    href: '/concepts/agents/',
  },
  {
    title: 'Tasks',
    blurb: 'Run migrations, test suites, and recurring jobs on a schedule or Git push.',
    href: '/concepts/tasks/',
    enterprise: true,
  },
  {
    title: 'Docker Compose to Fibe',
    blurb: 'Turn an existing docker-compose.yml into a shareable Fibe template in minutes.',
    href: '/authoring/compose-to-fibe/',
  },
  {
    title: 'Fibe SDK / CLI / MCP',
    blurb: 'Automate Fibe from the terminal, Go code, or any AI assistant over MCP.',
    href: '/sdk/intro/',
  },
  {
    title: 'Teams & Quotas',
    blurb: 'Shared workspaces with role-based access, Secret Vault, and per-Team limits.',
    href: '/concepts/teams/',
    enterprise: true,
  },
];

// A typographic index of the guide's building blocks: one hairline row per
// concept, the title beside its one-line definition, no icons.
export default function FeatureGrid() {
  return (
    <section id="key-concepts" className="fx-band fx-band--alt" aria-labelledby="key-concepts-heading">
      <div className={`fx-wrap ${styles.layout}`}>
        <div className={styles.head}>
          <h2 id="key-concepts-heading" className="fx-headline">
            Inside Fibe.
          </h2>
          <p className="fx-lede">Open the guide for any feature. Enterprise additions are marked below.</p>
          <figure className={`fx-media ${styles.preview}`}>
            <picture>
              <source
                media="(max-width: 640px)"
                srcSet="/img/screens/community/spec-mobile.jpg"
                width="1440"
                height="1000"
              />
              <img
                src="/img/screens/community/spec.jpg"
                alt="Spec editor showing an example web service and Compose, Registry, Files, Playgrounds and Diff controls"
                width="1440"
                height="1000"
                loading="lazy"
                decoding="async"
              />
            </picture>
          </figure>
        </div>
        <ul className={styles.index}>
          {FEATURES.map(({title, blurb, href, enterprise}) => (
            <li key={href}>
              <Link to={href} className={styles.row}>
                <span className={styles.title}>
                  {title}
                  {enterprise && <span className={styles.tag}>Enterprise</span>}
                </span>
                <span className={styles.blurb}>{blurb}</span>
                <Chevron className={styles.chevron} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

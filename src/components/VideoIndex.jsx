import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import ShowcaseReel from './ShowcaseReel';
import {SHOWCASE_VIDEOS} from '../data/showcaseVideos';
import styles from './Videos.module.css';

const topics = {
  overview: 'Start here',
  concepts: 'Playgrounds, Agents and Teams',
  authoring: 'Docker Compose and Templates',
  operate: 'Operations and troubleshooting',
  advanced: 'Settings and security',
  sdk: 'SDK, CLI and MCP',
  api: 'HTTP API',
};

export default function VideoIndex({catalog}) {
  return (
    <Layout
      title="Video walkthroughs"
      description="Watch Fibe Community and Enterprise in action. Learn to launch Docker Compose previews, run AI Agents and automate tests. Explore short product films and narrated guides with transcripts."
    >
      <main className={`fx-wrap ${styles.index}`}>
        <h1 className="fx-headline">Video walkthroughs</h1>
        <p className="fx-lede">
          Follow a checkout app from its first Docker Compose preview to automated pull request tests. Each
          walkthrough includes captions and a transcript.
        </p>
        <nav className={styles.topics} aria-label="Video topics">
          <a href="#product-films">Developer workflow films</a>
          {Object.entries(topics).map(([topic, label]) => (
            <a key={topic} href={`#${topic}`}>
              {label}
            </a>
          ))}
        </nav>
        <section id="product-films">
          <h2>Developer workflow films</h2>
          <p className="fx-lede">
            Fast 60 fps product films designed to read on mute or play with sound—from{' '}
            <code>fibe.gg/llms.txt</code> and MCP to reusable Compose Playgrounds and 24/7 Cloud Agents on mobile.
          </p>
          <ShowcaseReel showCredits />
          <ul className={styles.list}>
            {SHOWCASE_VIDEOS.map(({watchPath, title, duration}) => (
              <li key={watchPath}>
                <Link to={watchPath}><span>{title}</span><small>{duration}</small></Link>
              </li>
            ))}
          </ul>
        </section>
        {Object.entries(topics).map(([topic, label]) => (
          <section key={topic} id={topic}>
            <h2>{label}</h2>
            <ul className={topic === 'overview' ? styles.featured : styles.list}>
              {catalog
                .filter(item => item.topic === topic)
                .map(({watchPath, file, title, duration}) => (
                  <li key={watchPath}>
                    <Link to={watchPath}>
                      {topic === 'overview' && (
                        <img src={`/video/${file}.jpg`} width="1440" height="810" alt={title} aria-hidden="true" />
                      )}
                      <span>{title}</span>
                      <small>{duration}</small>
                    </Link>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </main>
    </Layout>
  );
}

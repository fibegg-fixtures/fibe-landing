import React from 'react';
import Link from '@docusaurus/Link';
import MoreLink from './site/MoreLink';
import ProductHero from './site/ProductHero';
import ComposeDemo from './ComposeDemo';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <header className={`fx-band ${styles.hero}`}>
      <ProductHero
        title="Compose in."
        subtitle="Playground out."
        artwork={
          <div className={styles.edge}>
            <img
              className={styles.screen}
              src="/img/heroes/playgrounds-960.webp"
              srcSet="/img/heroes/playgrounds-960.webp 960w, /img/heroes/playgrounds-1600.webp 1600w"
              sizes="(max-width: 760px) 145vw, (max-width: 1700px) 70vw, 66rem"
              width="1440"
              height="560"
              alt="Fibe Community Playgrounds list showing a running example Playground"
              fetchPriority="high"
            />
          </div>
        }
      >
        <p className="fx-lede">
          Turn any Docker Compose file into live Playgrounds, even across multiple GitHub repositories and complex
          services. Pair them with 24/7 Cloud Agents on your own hardware and AI subscriptions.
        </p>
        <div className="fx-actions">
          <Link className="button button--primary button--lg" to="/early-access/">
            Join early access
          </Link>
          <MoreLink to="/getting-started/">Get started</MoreLink>
          <MoreLink to="/cloud-agents/">Explore Cloud Agents</MoreLink>
        </div>
      </ProductHero>
      <div className="fx-wrap">
        <ComposeDemo />
      </div>
    </header>
  );
}

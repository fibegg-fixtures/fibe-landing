import React from 'react';
import MoreLink from './site/MoreLink';
import ProductHero from './site/ProductHero';
import EarlyAccessForm from './site/EarlyAccessForm';
import ComposeDemo from './ComposeDemo';
import styles from './Hero.module.css';

const PILLARS = [
  {
    eyebrow: 'Multi-repo Compose',
    title: 'Arbitrary complexity, one Spec.',
    desc: 'Launch single apps or multi-repository Docker Compose stacks with automatic HTTPS.',
  },
  {
    eyebrow: '24/7 Cloud Agents',
    title: 'Your hardware & subscriptions.',
    desc: 'Steer live Playground changes and automate Sentry checks, PRs, and dependency updates.',
  },
  {
    eyebrow: 'Your trade-off',
    title: 'Simple cloud to fully offline.',
    desc: 'Pick fast cloud HTTPS or strict private VPCs, scoped API keys, and local GPUs.',
  },
  {
    eyebrow: 'Fair licensing',
    title: 'Never pay per seat or core.',
    desc: 'Free self-hosted Community. Enterprise is licensed only per Host and per Team.',
  },
];

export default function Hero() {
  return (
    <header className={`fx-band ${styles.hero}`}>
      <ProductHero
        eyebrow="Self-hosted Playgrounds & 24/7 Agents"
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
        <div className={styles.heroForm}>
          <EarlyAccessForm
            variant="light"
            compact
            note="Early access to Apple apps, hands-on invites & releases · Free self-hosted Community"
          />
        </div>
        <div className={`fx-actions ${styles.heroLinks}`}>
          <MoreLink to="/getting-started/">Get started self-hosting</MoreLink>
          <MoreLink to="/cloud-agents/">Explore Cloud Agents</MoreLink>
        </div>
      </ProductHero>

      <div className="fx-wrap">
        <ul className={styles.pillars} aria-label="Core capabilities">
          {PILLARS.map((item) => (
            <li key={item.eyebrow}>
              <p className={styles.pillarEyebrow}>{item.eyebrow}</p>
              <p className={styles.pillarTitle}>{item.title}</p>
              <p className={styles.pillarDesc}>{item.desc}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="fx-wrap">
        <ComposeDemo />
      </div>
    </header>
  );
}

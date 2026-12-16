import React from 'react';
import MoreLink, {Chevron} from './site/MoreLink';
import ProductHero from './site/ProductHero';
import EarlyAccessForm from './site/EarlyAccessForm';
import styles from './Hero.module.css';

const HIGHLIGHTS = [
  {
    title: 'Docker Compose',
    desc: 'Launch a live Playground from one GitHub repository or several.',
    href: '#playgrounds',
  },
  {
    title: '24/7 Cloud Agents',
    desc: 'Review pull requests and fix bugs with your own AI subscription.',
    href: '#cloud-agents',
  },
  {
    title: 'Private networks',
    desc: 'Run Agents in a private VPC or take them fully offline.',
    href: '#isolation',
  },
  {
    title: 'Compare editions',
    desc: 'Community is free. Enterprise pricing is per Host and per Team.',
    href: '#editions',
  },
];

export default function Hero() {
  return (
    <header className={`fx-band ${styles.hero}`}>
      <ProductHero
        title="Close your laptop."
        subtitle="Keep building."
        artwork={
          <div className={styles.devices}>
            <img
              className={styles.screen}
              src="/img/heroes/playgrounds-960.webp"
              srcSet="/img/heroes/playgrounds-960.webp 960w, /img/heroes/playgrounds-1600.webp 1600w"
              sizes="(max-width: 760px) 125vw, (max-width: 1280px) 60vw, 750px"
              width="1600"
              height="622"
              alt="A running Playground in Fibe Community"
              fetchPriority="high"
            />
            <img
              className={styles.phone}
              src="/img/ecosystem/agents-rich.jpg"
              width="460"
              height="1000"
              alt="Fibe Agents on iPhone reporting Playground health checks and disk usage"
            />
          </div>
        }
      >
        <p className="fx-lede">
          Fibe runs your Docker Compose apps and AI Agents on your own server. Ask an Agent to fix a bug, then
          check the running app from your phone.
        </p>
        <EarlyAccessForm
          className={styles.heroForm}
          note="Get Apple app beta invites and release updates."
        />
        <div className={`fx-actions ${styles.heroLinks}`}>
          <MoreLink to="/getting-started/">Self-host for free</MoreLink>
          <MoreLink to="/cloud-agents/">Explore Cloud Agents</MoreLink>
        </div>
      </ProductHero>
      <nav className="fx-wrap" aria-label="Explore Fibe">
        <ul className={styles.highlights}>
          {HIGHLIGHTS.map(({title, desc, href}) => (
            <li key={href}>
              <a href={href}>
                <strong>
                  {title}
                  <Chevron />
                </strong>
                <span>{desc}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

import React from 'react';
import MoreLink, {Chevron} from './site/MoreLink';
import ProductScreens from './site/ProductScreens';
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
    <header className="fx-band fx-hero">
      <ProductHero
        title="Close your laptop."
        subtitle="Keep building."
        image="home"
        alt="Running Playgrounds in Fibe Community alongside a checkout report in Fibe Agents on iPhone."
        artwork={<ProductScreens back="playgrounds" front="report" />}
      >
        <p className="fx-lede">
          Fibe runs your Docker Compose apps and AI Agents on your own server. Ask an Agent to fix a bug, then
          check the running app from your phone.
        </p>
        <EarlyAccessForm
          className={styles.heroForm}
          note="Request a personal beta environment and a Fibe Agents invite."
        />
        <div className={`fx-actions ${styles.heroLinks}`}>
          <MoreLink href="#workflow-films">See Fibe in action</MoreLink>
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

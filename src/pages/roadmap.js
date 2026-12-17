import React, {useEffect, useState} from 'react';
import {PageMetadata} from '@docusaurus/theme-common';
import Layout from '@theme/Layout';
import MoreLink from '@site/src/components/site/MoreLink';
import PageSeo from '@site/src/components/site/PageSeo';
import {ROADMAP} from '@site/src/data/roadmap';
import styles from './roadmap.module.css';

const title = 'Roadmap 2027';
const heroAlt = 'An indigo Ethernet cable winds through a white paper landscape to two miniature servers.';
const description =
  'See what’s planned for Fibe in 2027, including Playground SSO, push notifications in Fibe Agents, reusable skills and prompts, Template files and Host permissions.';

function Milestones() {
  const [active, setActive] = useState(ROADMAP[0].id);

  useEffect(() => {
    const items = ROADMAP.map(({id}) => document.getElementById(id));
    const update = () => {
      // On tall screens several anchors can share the last scroll position.
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1) {
        const target = items.find((item) => item.id === window.location.hash.slice(1));
        const visible = target && target.getBoundingClientRect().top >= parseFloat(getComputedStyle(target).scrollMarginTop) - 1;
        setActive(visible ? target.id : items.at(-1).id);
        return;
      }
      const current = items.findLast((item) => item.getBoundingClientRect().top <= 200);
      setActive((current ?? items[0]).id);
    };
    update();
    window.addEventListener('scroll', update, {passive: true});
    window.addEventListener('resize', update);
    window.addEventListener('hashchange', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      window.removeEventListener('hashchange', update);
    };
  }, []);

  return (
    <section id="milestones" className={`fx-band fx-band--alt ${styles.band}`} aria-label="2027 milestones">
      <div className={`fx-wrap ${styles.timeline}`}>
        <nav className={styles.guide} aria-label="Jump to a milestone">
          <ol>
            {ROADMAP.map(({id, label}) => (
              <li key={id}>
                <a href={`#${id}`} aria-current={active === id ? 'location' : undefined}>
                  {label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div>
          {ROADMAP.map(({id, title, today, planned}) => (
            <article key={id} id={id} className={styles.milestone} aria-labelledby={`${id}-heading`} tabIndex={-1}>
              <h2 id={`${id}-heading`} className="fx-title">
                <a href={`#${id}`} data-active={active === id}>{title}</a>
              </h2>
              <dl>
                <dt>Today</dt>
                <dd className={styles.today}>{today}</dd>
                <dt>Planned</dt>
                <dd>{planned}</dd>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Roadmap() {
  return (
    <Layout title={title} description={description}>
      <PageSeo
        path="/roadmap/"
        title={title}
        description={description}
        breadcrumbs={[
          {name: 'Home', path: '/'},
          {name: title, path: '/roadmap/'},
        ]}
      />
      <PageMetadata image="/img/heroes/roadmap-social.png">
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="800" />
        <meta property="og:image:alt" content={heroAlt} />
        <meta name="twitter:image:alt" content={heroAlt} />
      </PageMetadata>
      <main>
        <header className={`fx-band ${styles.band}`}>
          <div className={`fx-wrap ${styles.hero}`}>
            <div>
              <h1 className="fx-display">
                Roadmap <span className="fx-quiet">2027</span>
              </h1>
              <p className="fx-lede">
                We’re making it easier to share private Playgrounds, reuse Agent skills and control who can deploy to each Host.
              </p>
              <div className="fx-actions">
                <a className="button button--primary" href="#milestones">Explore milestones</a>
                <MoreLink to="/early-access/">Get release updates</MoreLink>
              </div>
            </div>
            <img
              src="/img/heroes/roadmap-600.webp"
              srcSet="/img/heroes/roadmap-600.webp 600w, /img/heroes/roadmap-1200.webp 1200w"
              sizes="(max-width: 760px) 92vw, (max-width: 1280px) 44vw, 560px"
              width="600"
              height="400"
              fetchPriority="high"
              alt={heroAlt}
            />
          </div>
        </header>
        <Milestones />
        <div className={`fx-band ${styles.band}`}>
          <div className={`fx-wrap ${styles.more}`}>
            <h2 className="fx-title">More to come.</h2>
            <MoreLink href="mailto:support@fibe.gg?subject=Fibe%20roadmap">Suggest a feature</MoreLink>
          </div>
        </div>
      </main>
    </Layout>
  );
}

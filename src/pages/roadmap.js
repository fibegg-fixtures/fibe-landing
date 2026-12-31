import React, {useEffect, useState} from 'react';
import ProductHero from '@site/src/components/site/ProductHero';
import Layout from '@theme/Layout';
import MoreLink from '@site/src/components/site/MoreLink';
import PageSeo from '@site/src/components/site/PageSeo';
import {ROADMAP} from '@site/src/data/roadmap';
import styles from './roadmap.module.css';

const title = 'Roadmap 2027';
const description =
  'Compare current capabilities with planned 2027 changes for Enterprise Template file attachments and per-Host Team permissions.';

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
          {ROADMAP.map(({id, title, today, planned, released}) => (
            <article key={id} id={id} className={styles.milestone} aria-labelledby={`${id}-heading`} tabIndex={-1}>
              <h2 id={`${id}-heading`} className="fx-title">
                <a href={`#${id}`} data-active={active === id}>{title}</a>
              </h2>
              <dl>
                {released ? (
                  <>
                    <dt>Available now</dt>
                    <dd>{released}</dd>
                  </>
                ) : (
                  <>
                    <dt>Today</dt>
                    <dd className={styles.today}>{today}</dd>
                    <dt>Planned</dt>
                    <dd>{planned}</dd>
                  </>
                )}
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
      <main>
        <header className="fx-band fx-hero">
          <ProductHero
            title={<>Roadmap <span className="fx-quiet">2027</span></>}
            image="roadmap"
            alt="An indigo Ethernet cable winds through a white paper landscape to two miniature servers."
          >
            <p className="fx-lede">
              Compare how Fibe works today with what’s planned next for Enterprise Templates and Team Host access.
            </p>
            <div className="fx-actions">
              <a className="button button--primary" href="#milestones">Explore milestones</a>
              <MoreLink to="/early-access/">Get release updates</MoreLink>
            </div>
          </ProductHero>
        </header>
        <Milestones />
        <section className={`fx-band ${styles.moreBand}`} aria-labelledby="more-to-come-heading">
          <div className={`fx-wrap ${styles.moreScreen}`}>
            <div className={styles.moreCopy}>
              <h2 id="more-to-come-heading" className={`fx-display ${styles.moreTitle}`}>
                More to come.
                <span className={`fx-quiet ${styles.moreSubtitle}`}>Shape what ships next.</span>
              </h2>
              <p className={`fx-lede ${styles.moreLede}`}>
                Our roadmap follows the workflows teams run on their own Hosts every day. Tell us which
                integration, provider, or Host capability would save your team the most time.
              </p>
              <div className={`fx-actions ${styles.moreActions}`}>
                <a
                  className="button button--primary button--lg"
                  href="mailto:support@fibe.gg?subject=Fibe%20roadmap"
                >
                  Suggest a feature
                </a>
                <MoreLink to="/early-access/">Get release updates</MoreLink>
              </div>
              <p className={styles.moreNote}>
                Every note goes directly to the team building Fibe — share a workflow, a missing MCP tool, or a rough edge.
              </p>
            </div>
            <div className={styles.moreArt}>
              <img
                src="/img/heroes/roadmap-more-600.webp"
                srcSet="/img/heroes/roadmap-more-600.webp 600w, /img/heroes/roadmap-more-1200.webp 1200w"
                sizes="(max-width: 900px) 94vw, 52vw"
                width="1200"
                height="800"
                loading="lazy"
                decoding="async"
                alt="A brushed-aluminum modular mini-server on layered white paper connected by an indigo Ethernet cable curving toward two open modular expansion blocks."
              />
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}

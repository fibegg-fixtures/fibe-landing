import React, {useEffect, useRef, useState} from 'react';
import MoreLink from './site/MoreLink';
import {SHOWCASE_AUDIO_CREDITS, SHOWCASE_BY_ID, SHOWCASE_VIDEOS} from '@site/src/data/showcaseVideos';
import styles from './ShowcaseReel.module.css';

function PlayGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M6.5 4.2a1 1 0 0 1 1.5-.86l12.8 7.8a1 1 0 0 1 0 1.72L8 20.66a1 1 0 0 1-1.5-.86z" />
    </svg>
  );
}

export function ActionLink({link}) {
  if (link.href) {
    return (
      <a className="fx-more" href={link.href}>
        {link.label}
      </a>
    );
  }
  return <MoreLink to={link.to}>{link.label}</MoreLink>;
}

export function ShowcaseCredits({film}) {
  const credits = SHOWCASE_AUDIO_CREDITS.filter(entry => !film || entry.film === film);
  return (
    <details className={styles.credits}>
      <summary>Music &amp; sound credits (CC BY 4.0 / CC0)</summary>
      <ul>
        {credits.map((entry) => (
          <li key={entry.film}>
            <strong>{entry.film}:</strong>{' '}
            <a href={entry.source} target="_blank" rel="noopener noreferrer">
              {entry.credit}
            </a>{' '}
            (
            <a href={entry.licenseUrl} target="_blank" rel="noopener noreferrer">
              {entry.license}
            </a>
            , edited to picture).
          </li>
        ))}
        <li>
          <strong>Interface sound effects:</strong> Kenney Interface Sounds (CC0 1.0) and Doitashimashite Holga
          shutter (Public Domain).
        </li>
      </ul>
    </details>
  );
}

export default function ShowcaseReel({
  ids,
  initialId,
  showCredits = false,
  compact = false,
}) {
  const items = ids ? ids.map((id) => SHOWCASE_BY_ID[id]).filter(Boolean) : SHOWCASE_VIDEOS;
  const [activeId, setActiveId] = useState(initialId && SHOWCASE_BY_ID[initialId] ? initialId : items[0].id);
  const [hydrated, setHydrated] = useState(false);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);
  const videoRef = useRef(null);
  const shouldPlayOnSwap = useRef(false);

  const active = items.find((v) => v.id === activeId) || items[0];
  const stem = `/video/${active.file}`;

  useEffect(() => {
    setHydrated(true);
  }, []);

  useEffect(() => {
    setFailed(false);
    const el = videoRef.current;
    if (!el) return;
    if (shouldPlayOnSwap.current) {
      shouldPlayOnSwap.current = false;
      setStarted(true);
      el.controls = true;
      el.load();
      el.play().catch(() => {
        if (el.error) setFailed(true);
      });
    } else {
      setStarted(false);
    }
  }, [activeId]);

  function startPlayback() {
    const el = videoRef.current;
    if (!el) return;
    setStarted(true);
    el.controls = true;
    el.focus({preventScroll: true});
    el.play().catch(() => {
      if (el.error) setFailed(true);
    });
  }

  function selectFilm(id) {
    if (id === activeId) {
      startPlayback();
      return;
    }
    shouldPlayOnSwap.current = started;
    setActiveId(id);
  }

  return (
    <div className={`${styles.reel} ${compact ? styles.compact : ''}`}>
      <figure className={styles.stage} data-showcase-video={active.id}>
        <div className={styles.frame}>
          <video
            key={active.id}
            ref={videoRef}
            className={styles.video}
            controls={started || !hydrated}
            playsInline
            preload="none"
            width={1920}
            height={1080}
            poster={`${stem}.jpg`}
            aria-label={`${active.title} (${active.duration})`}
            onPlay={() => setStarted(true)}
            onError={() => setFailed(true)}
          >
            <source src={`${stem}.mp4`} type="video/mp4" onError={() => setFailed(true)} />
            <a href={`${stem}.mp4`}>{active.title}</a>
          </video>

          {hydrated && !started && !failed && (
            <button
              type="button"
              className={styles.overlay}
              onClick={startPlayback}
              aria-label={`Play ${active.title} (${active.duration})`}
            >
              <span className={styles.playPill} aria-hidden="true">
                <PlayGlyph />
                <span>Play film</span>
                <span className={styles.duration}>{active.duration}</span>
              </span>
            </button>
          )}
        </div>

        <figcaption className={styles.meta}>
          <div className={styles.metaCopy}>
            <div className={styles.metaTop}>
              <span className={styles.badge}>
                {active.index} · {active.duration} · 60 fps · Sound optional
              </span>
              <h3 className={styles.filmTitle}>{active.title}</h3>
            </div>
            <p className={styles.filmTagline}>{active.tagline}</p>
          </div>
          <div className={styles.metaLinks}>
            <MoreLink to={active.watchPath}>Watch on its own page</MoreLink>
            {active.links.map((link) => (
              <ActionLink key={link.label} link={link} />
            ))}
            {failed && (
              <a className="fx-more" href={`${stem}.mp4`}>
                Open MP4 directly
              </a>
            )}
          </div>
        </figcaption>
      </figure>

      {items.length > 1 && (
        <div
          className={styles.selector}
          style={{'--cols': Math.min(4, items.length)}}
          role="tablist"
          aria-label="Developer workflow product films"
        >
          {items.map((item) => {
            const isSelected = item.id === active.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`${styles.item} ${isSelected ? styles.itemActive : ''}`}
                onClick={() => selectFilm(item.id)}
              >
                <span className={styles.thumbWrap}>
                  <img
                    className={styles.thumb}
                    src={`/video/${item.file}.jpg`}
                    alt={item.posterAlt}
                    width="480"
                    height="270"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className={styles.thumbTime} aria-hidden="true">
                    {item.duration}
                  </span>
                </span>
                <span className={styles.itemMeta}>
                  <span className={styles.itemIndex}>{item.index}</span>
                  <strong className={styles.itemTitle}>{item.shortTitle}</strong>
                </span>
              </button>
            );
          })}
        </div>
      )}

      {showCredits && (
        <ShowcaseCredits />
      )}
    </div>
  );
}

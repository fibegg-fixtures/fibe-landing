import React, {useEffect, useRef, useState} from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from './EditionVideo.module.css';

function Transcript({paragraphs, onSeek}) {
  return (
    <section id="transcript" className={styles.transcript} aria-labelledby="transcript-title">
      <h2 id="transcript-title">Transcript</h2>
      {paragraphs.map(({start, text}) => {
        const time = `${Math.floor(start / 60)}:${String(Math.floor(start % 60)).padStart(2, '0')}`;
        return (
          <p key={start}>
            {onSeek ? (
              <button type="button" onClick={() => onSeek(start)} aria-label={`Play from ${time}`}>
                {time}
              </button>
            ) : (
              <span>{time}</span>
            )}
            <span>{text}</span>
          </p>
        );
      })}
    </section>
  );
}

function Player({file, title, duration, description, watchPath, uploadDate, seconds, transcript, isWatchPage = false, children}) {
  const {siteConfig} = useDocusaurusContext();
  const video = useRef(null);
  const [hydrated, setHydrated] = useState(false);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);
  const url = `/video/${file}`;
  const watchUrl = siteConfig.url + watchPath;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    '@id': `${watchUrl}#video`,
    url: watchUrl,
    name: title,
    description,
    thumbnailUrl: `${siteConfig.url}${url}.jpg`,
    contentUrl: `${siteConfig.url}${url}.mp4`,
    encodingFormat: 'video/mp4',
    uploadDate,
    duration: `PT${seconds}S`,
    inLanguage: 'en',
    publisher: {'@id': `${siteConfig.url}/#organization`},
    mainEntityOfPage: isWatchPage ? {'@id': `${watchUrl}#webpage`} : undefined,
    ...(transcript && {
      transcript: transcript.map(p => p.text).join('\n\n'),
    }),
  };

  useEffect(() => setHydrated(true), []);

  function start(offset = 0) {
    const el = video.current;
    setStarted(true);
    el.controls = true;
    if (offset > 0) el.currentTime = offset;
    el.focus({preventScroll: true});
    if (transcript) el.scrollIntoView({block: 'nearest'});
    el.play().catch(() => {
      // If the browser requires a second gesture, leave the native controls available.
      if (el.error) setFailed(true);
    });
  }

  return (
    <>
      <Head>
        <script type="application/ld+json">{JSON.stringify(schema).replace(/</g, '\\u003c')}</script>
      </Head>
      <figure className={isWatchPage ? styles.primary : styles.figure} data-guide-video={file}>
        <div className={styles.frame}>
          <video
            ref={video}
            id={isWatchPage ? 'video' : undefined}
            className={styles.video}
            controls={isWatchPage || started || !hydrated}
            playsInline
            preload={isWatchPage ? 'metadata' : 'none'}
            width={1920}
            height={1080}
            poster={`${url}.jpg`}
            aria-label={title}
            onPlay={() => setStarted(true)}
            onError={() => setFailed(true)}
          >
            <source src={`${url}.mp4`} type="video/mp4" onError={() => setFailed(true)} />
            {(!isWatchPage || transcript) && (
              <track kind="captions" src={`${url}.vtt`} srcLang="en" label="English" />
            )}
            <a href={`${url}.mp4`}>{title}</a>
          </video>
          {!isWatchPage && hydrated && !started && !failed && (
            <button
              type="button"
              className={styles.overlay}
              onClick={() => start()}
              aria-label={`Play ${title} (${duration})`}
            >
              <span className={styles.playPill} aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor" focusable="false">
                  <path d="M6 4a1 1 0 0 1 1.5-.86l13 8a1 1 0 0 1 0 1.72l-13 8A1 1 0 0 1 6 20z" />
                </svg>
                Play <span className={styles.duration}>{duration}</span>
              </span>
            </button>
          )}
        </div>
        <figcaption className={isWatchPage ? undefined : styles.caption}>
          {children ?? (
            <>
              <span>{title}</span>
              <Link to={watchPath} aria-label={`Video and transcript for ${title}`}>
                Video and transcript
              </Link>
            </>
          )}
          {failed && <a href={`${url}.mp4`}>Open video in a separate player</a>}
        </figcaption>
      </figure>
      {transcript && <Transcript paragraphs={transcript} onSeek={hydrated && !failed ? start : null} />}
    </>
  );
}

export default function GuideVideo(props) {
  return <Player key={props.file} {...props} />;
}

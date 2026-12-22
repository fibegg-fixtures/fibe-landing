import React, {useEffect, useRef, useState} from 'react';
import styles from './EditionVideo.module.css';

function Player({file, title, duration}) {
  const video = useRef(null);
  const [hydrated, setHydrated] = useState(false);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);
  const url = `/video/${file}`;

  useEffect(() => setHydrated(true), []);

  function start() {
    const el = video.current;
    setStarted(true);
    el.controls = true;
    el.focus({preventScroll: true});
    el.play().catch(() => {
      // If the browser requires a second gesture, leave the native controls available.
      if (el.error) setFailed(true);
    });
  }

  return (
    <figure className={styles.figure} data-guide-video={file}>
      <div className={styles.frame}>
        <video
          ref={video}
          className={styles.video}
          controls={started || !hydrated}
          playsInline
          preload="none"
          width={1920}
          height={1080}
          poster={`${url}.jpg`}
          aria-label={title}
          onPlay={() => setStarted(true)}
          onError={() => setFailed(true)}
        >
          <source src={`${url}.mp4`} type="video/mp4" onError={() => setFailed(true)} />
          <track kind="captions" src={`${url}.vtt`} srcLang="en" label="English" />
          <a href={`${url}.mp4`}>{title}</a>
        </video>
        {hydrated && !started && !failed && (
          <button type="button" className={styles.overlay} onClick={start}
            aria-label={`Play ${title} (${duration})`}>
            <span className={styles.playPill} aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor" focusable="false">
                <path d="M6 4a1 1 0 0 1 1.5-.86l13 8a1 1 0 0 1 0 1.72l-13 8A1 1 0 0 1 6 20z" />
              </svg>
              Play <span className={styles.duration}>{duration}</span>
            </span>
          </button>
        )}
      </div>
      {failed && <figcaption><a href={`${url}.mp4`}>Open video in a separate player</a></figcaption>}
    </figure>
  );
}

export default function GuideVideo(props) {
  return <Player key={props.file} {...props} />;
}

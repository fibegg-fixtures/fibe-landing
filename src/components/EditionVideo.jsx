import React, {useEffect, useRef, useState} from 'react';
import styles from './EditionVideo.module.css';

export default function EditionVideo({
  src,
  poster,
  title,
  duration = '0:24',
  caption,
}) {
  const videoRef = useRef(null);
  const [hydrated, setHydrated] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  const handleStart = () => {
    setStarted(true);
    const el = videoRef.current;
    if (!el) return;
    el.play().catch(() => {
      // If autoplay with audio is ever blocked, native controls stay visible for playback.
    });
  };

  return (
    <figure className={styles.figure}>
      <div className={styles.frame}>
        <video
          ref={videoRef}
          className={styles.video}
          controls={started || !hydrated}
          playsInline
          preload="metadata"
          width={1600}
          height={900}
          poster={poster}
          aria-label={title}
          onPlay={() => setStarted(true)}
        >
          <source src={src} type="video/mp4" />
        </video>

        {!started && (
          <button
            type="button"
            className={styles.overlay}
            onClick={handleStart}
            aria-label={`Play ${title} (${duration})`}
          >
            <span className={styles.playPill}>
              <span className={styles.playCircle} aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" focusable="false">
                  <path d="M8 5.14v13.72a1 1 0 0 0 1.53.85l11-6.86a1 1 0 0 0 0-1.7l-11-6.86A1 1 0 0 0 8 5.14Z" />
                </svg>
              </span>
              <span className={styles.playLabel}>Watch overview</span>
              <span className={styles.playDuration}>{duration}</span>
            </span>
          </button>
        )}
      </div>

      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  );
}

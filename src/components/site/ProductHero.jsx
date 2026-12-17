import React from 'react';
import {PageMetadata} from '@docusaurus/theme-common';
import styles from './ProductHero.module.css';

export default function ProductHero({title, subtitle, image, alt, artwork, imageWidth = 1200, children}) {
  const src = `/img/heroes/${image}`;
  return (
    <div className={`fx-wrap ${styles.layout}`}>
      <PageMetadata image={`${src}-social.png`}>
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="800" />
        <meta property="og:image:alt" content={alt} />
        <meta name="twitter:image:alt" content={alt} />
      </PageMetadata>
      <div className={styles.copy}>
        <h1 className={`fx-display ${styles.title}`}>
          {title}
          {subtitle && <span className={`fx-quiet ${styles.subtitle}`}> {subtitle}</span>}
        </h1>
        <div className={styles.details}>{children}</div>
      </div>
      <div className={styles.art} data-hero-art={image}>
        {artwork ?? (
          <img
            src={`${src}-600.webp`}
            srcSet={`${src}-600.webp 600w, ${src}-${imageWidth}.webp ${imageWidth}w`}
            sizes="(max-width: 760px) min(92vw, 30rem), (max-width: 1280px) 44vw, 560px"
            width="600"
            height="400"
            alt={alt}
            fetchPriority="high"
          />
        )}
      </div>
    </div>
  );
}

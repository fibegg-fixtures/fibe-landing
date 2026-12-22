import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import {PageMetadata} from '@docusaurus/theme-common';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import GuideVideo from './EditionVideo';
import PageSeo from './site/PageSeo';
import styles from './Videos.module.css';

export default function VideoPage({video}) {
  const {siteConfig} = useDocusaurusContext();
  const {title, description, file, watchPath, guideTitle, guidePath, duration, seconds} = video;
  const media = `${siteConfig.url}/video/${file}`;
  return (
    <Layout title={title} description={description}>
      <PageSeo
        path={watchPath}
        title={title}
        description={description}
        breadcrumbs={[
          {name: 'Video walkthroughs', path: '/videos/'},
          {name: title, path: watchPath},
        ]}
      />
      <PageMetadata image={`${media}.jpg`}>
        <meta property="og:type" content="video.other" />
        <meta property="og:video" content={`${media}.mp4`} />
        <meta property="og:video:type" content="video/mp4" />
        <meta property="og:video:width" content="1920" />
        <meta property="og:video:height" content="1080" />
        <meta property="video:duration" content={seconds} />
        <meta property="og:image:width" content="1440" />
        <meta property="og:image:height" content="810" />
        <meta property="og:image:alt" content={title} />
        <meta name="twitter:image:alt" content={title} />
      </PageMetadata>
      <main className={styles.watch}>
        <nav className={styles.navigation} aria-label="Related guides">
          <Link to="/videos/">All video walkthroughs</Link>
          <Link to={guidePath}>Read the guide · {guideTitle}</Link>
        </nav>
        <h1 className="fx-title">{title}</h1>
        <div className={styles.info}>
          <time dateTime={`PT${seconds}S`}>{duration}</time> · English captions ·{' '}
          <a href="#transcript">Transcript</a>
        </div>
        <GuideVideo {...video} />
      </main>
    </Layout>
  );
}

import React from 'react';
import Layout from '@theme/Layout';
import {PageMetadata} from '@docusaurus/theme-common';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import GuideVideo from './EditionVideo';
import {ActionLink, ShowcaseCredits} from './ShowcaseReel';
import MoreLink from './site/MoreLink';
import PageSeo from './site/PageSeo';
import styles from './Videos.module.css';

export default function VideoPage({video}) {
  const {siteConfig} = useDocusaurusContext();
  const {id, title, description, file, watchPath, guideTitle, guidePath, seconds} = video;
  const showcase = !guidePath;
  const media = `${siteConfig.url}/video/${file}`;
  const pageTitle = `${title} (video)`;
  return (
    <Layout title={pageTitle} description={description}>
      <PageSeo
        path={watchPath}
        title={pageTitle}
        description={description}
        mainEntity={{'@id': `${siteConfig.url}${watchPath}#video`}}
        breadcrumbs={[
          {name: 'Videos', path: '/videos/'},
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
        <meta property="og:image:width" content={showcase ? '1920' : '1440'} />
        <meta property="og:image:height" content={showcase ? '1080' : '810'} />
        <meta property="og:image:alt" content={title} />
        <meta name="twitter:image:alt" content={title} />
      </PageMetadata>
      <main className={styles.watch} aria-labelledby="video-title">
        <GuideVideo {...video} isWatchPage>
          <h1 id="video-title" className="fx-title">{title}</h1>
          {!showcase && (
            <div className={styles.info}>
              Includes English captions · <a href="#transcript">Read the transcript</a>
            </div>
          )}
          <p>{description}</p>
          <nav className={styles.navigation} aria-label="Related guides">
            {showcase ? video.links.map(link => (
              <ActionLink key={link.label} link={link} />
            )) : (
              <MoreLink to={guidePath}>Read the guide · {guideTitle}</MoreLink>
            )}
            <MoreLink to="/videos/">All videos</MoreLink>
          </nav>
        </GuideVideo>
        {showcase && <ShowcaseCredits filmId={id} />}
      </main>
    </Layout>
  );
}

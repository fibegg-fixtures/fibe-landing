import React from 'react';
import Layout from '@theme/Layout';
import MoreLink from '@site/src/components/site/MoreLink';
import PageSeo from '@site/src/components/site/PageSeo';
import {ROADMAP} from '@site/src/data/roadmap';
import styles from './roadmap.module.css';

const title = 'Roadmap 2027';
const description =
  'See what’s planned for Fibe in 2027, including Playground SSO, push notifications in Fibe Agents, reusable skills and prompts, Template files and Host permissions.';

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
      <main className={`fx-band ${styles.band}`}>
        <div className="fx-wrap">
          <header className={styles.header}>
            <h1 id="roadmap-heading" className="fx-display">
              Roadmap <span className="fx-quiet">2027</span>
            </h1>
            <MoreLink to="/early-access/">Get release updates</MoreLink>
          </header>

          <table className={styles.roadmap} aria-labelledby="roadmap-heading">
            <thead>
              <tr>
                <th scope="col">Feature</th>
                <th scope="col">Today</th>
                <th scope="col">Planned for 2027</th>
              </tr>
            </thead>
            <tbody>
              {ROADMAP.map(({title, today, planned}) => (
                <tr key={title}>
                  <th scope="row"><h2>{title}</h2></th>
                  <td className={styles.today}>{today}</td>
                  <td>{planned}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className={styles.more}>
            <h2 className="fx-title">More to come.</h2>
            <MoreLink href="mailto:support@fibe.gg?subject=Fibe%20roadmap">Suggest a feature</MoreLink>
          </div>
        </div>
      </main>
    </Layout>
  );
}

import React from 'react';
import Layout from '@theme/Layout';
import EarlyAccessBand from '@site/src/components/site/EarlyAccessBand';
import PageSeo from '@site/src/components/site/PageSeo';
import styles from './questions.module.css';
import {QUESTIONS} from '@site/src/data/questions';

const stripHtml = (html) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

const faqJsonLd = {
  '@type': 'FAQPage',
  '@id': 'https://whats.fibe.gg/questions/#faq',
  mainEntity: QUESTIONS.map(({q, a}) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: {'@type': 'Answer', text: stripHtml(a)},
  })),
};

// A drawn plus that turns into a close mark when its answer opens.
function PlusIcon() {
  return (
    <svg className={styles.plus} viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path d="M8 2.5v11M2.5 8h11" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function ArrowOut() {
  return (
    <svg viewBox="0 0 12 12" aria-hidden="true" focusable="false">
      <path
        d="M3.25 8.75 8.75 3.25M4.25 3.25h4.5v4.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Questions() {
  return (
    <Layout
      title="Questions"
      description="Quick answers to common questions about Fibe—pricing, self-hosting, privacy, and how to get started."
    >
      <PageSeo
        path="/questions/"
        title="Questions"
        description="Quick answers to common questions about Fibe—pricing, self-hosting, privacy, and how to get started."
        breadcrumbs={[
          {name: 'Home', path: '/'},
          {name: 'Questions', path: '/questions/'},
        ]}
        jsonLd={faqJsonLd}
      />
      <main>
        <section className={`fx-band ${styles.band}`} aria-labelledby="faq-heading">
          <div className={styles.wrap}>
            <h1 id="faq-heading" className={`fx-display ${styles.title}`}>
              Questions.
            </h1>
            <p className={`fx-lede ${styles.lede}`}>
              Quick answers to the most common questions—what Fibe is, pricing, self-hosting, privacy, and how to get
              started.
            </p>

            <div className={styles.list}>
              {QUESTIONS.map(({q, a}, index) => (
                <details key={q} className={styles.item} open={index === 0}>
                  <summary className={styles.summary}>
                    <h2 className={styles.question}>{q}</h2>
                    <PlusIcon />
                  </summary>
                  <div className={styles.answer} dangerouslySetInnerHTML={{__html: a}} />
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className={`fx-band ${styles.contactBand}`} aria-labelledby="contact-heading">
          <div className="fx-wrap">
            <EarlyAccessBand
              id="contact-heading"
              title="Ready for early access or still have a question?"
              lede="Leave your email for Apple app invites, hands-on access, and updates—or reach out directly."
              links={[
                {label: 'Email support@fibe.gg', href: 'mailto:support@fibe.gg'},
                {label: 'Open an issue on GitHub', href: 'https://github.com/fibegg'},
              ]}
            />
          </div>
        </section>
      </main>
    </Layout>
  );
}

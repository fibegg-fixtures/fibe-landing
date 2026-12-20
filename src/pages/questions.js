import React from 'react';
import Layout from '@theme/Layout';
import EarlyAccessBand from '@site/src/components/site/EarlyAccessBand';
import PageSeo from '@site/src/components/site/PageSeo';
import ProductHero from '@site/src/components/site/ProductHero';
import MoreLink from '@site/src/components/site/MoreLink';
import styles from './questions.module.css';
import {QUESTIONS} from '@site/src/data/questions';

const stripHtml = (html) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

const faqJsonLd = {
  '@type': 'FAQPage',
  '@id': 'https://fibe.gg/questions/#faq',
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
        <header className="fx-band fx-hero">
          <ProductHero
            title="Questions"
            subtitle="about Fibe?"
            image="questions"
            alt="An indigo Ethernet cable curls into a question mark with a matching blue dot."
          >
            <p className="fx-lede">
              Find out what’s free, what you’ll need to run Fibe and where your data goes.
            </p>
            <div className="fx-actions">
              <a className="button button--primary" href="#answers">Browse answers</a>
              <MoreLink href="#contact-heading">Ask a question</MoreLink>
            </div>
          </ProductHero>
        </header>
        <section id="answers" className={`fx-band fx-band--alt ${styles.band}`} aria-label="Frequently asked questions">
          <div className={styles.wrap}>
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
              title="Still have a question?"
              lede="Contact us directly for help, or sign up for mobile and desktop app beta invites, hands-on previews and release news."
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

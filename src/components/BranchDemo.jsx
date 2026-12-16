import React, {useState} from 'react';
import {Choices, Facts, Flow, Heading} from './WorkflowDemo';
import styles from './WorkflowDemo.module.css';

export default function BranchDemo() {
  const [web, setWeb] = useState('new-cart');
  const [api, setApi] = useState('main');
  const [preview, setPreview] = useState({web, api});
  const changed = web !== preview.web || api !== preview.api;
  return (
    <section className={styles.demo} aria-labelledby="preview-heading">
      <h2 className="fx-title" id="preview-heading">Which branches should QA test together?</h2>
      <p className={styles.hint}>
        Choose a branch for each Repository in this sample Spec. Launch the pair in one Playground.
      </p>
      <Flow
        setup={
          <>
            <Heading icon="specs">Checkout Spec</Heading>
            <p>Web · checkout-web</p>
            <Choices label="Web branch" options={['main', 'new-cart']} value={web} onChange={setWeb} />
            <p>API · checkout-api</p>
            <Choices label="API branch" options={['main', 'tax-fix']} value={api} onChange={setApi} />
            <button type="button" className={styles.action} aria-disabled={!changed} onClick={() => changed && setPreview({web, api})}>
              {changed ? 'Launch preview' : 'Preview up to date'}
            </button>
          </>
        }
        note="Set fibe.gg/repo_url and fibe.gg/branch per service. Only the web service needs a public address."
        to="/authoring/service-labels/"
        guide="See the Compose labels"
      >
        <Heading icon="playgrounds" status="Running">checkout-qa</Heading>
        <div className={styles.reply} key={preview.web + preview.api}>
          <Facts rows={[
            ['Web', <code>checkout-web @ {preview.web}</code>],
            ['API', <code>checkout-api @ {preview.api}</code>],
            ['QA link', 'https://qa.preview.example.com'],
          ]} />
          <p>{changed
            ? 'Launch the preview to apply your branch choices. QA still sees the versions above.'
            : 'QA can test this combination without merging either branch or changing the production Playground.'}</p>
          <button type="button" className={styles.action} data-fibe-demo="service"
            data-web={preview.web} data-api={preview.api} aria-haspopup="dialog">
            Explore checkout-qa
          </button>
        </div>
      </Flow>
    </section>
  );
}

import React, {useCallback, useEffect, useRef, useState} from 'react';
import {useLocation} from '@docusaurus/router';
import {destination, entryFor, entryFromSearch} from './explorer/entry.mjs';
import styles from './DemoDialog.module.css';

export default function DemoDialog() {
  const {pathname, search} = useLocation();
  const dialog = useRef(null);
  const [session, setSession] = useState({id: 0});
  const [Explorer, setExplorer] = useState(null);
  const [failed, setFailed] = useState(false);

  const open = useCallback(entry => {
    setSession(previous => ({id: previous.id + 1, entry}));
    setFailed(false);
    if (!dialog.current.open) dialog.current.showModal();
    import('./explorer/Explorer').then(
      module => setExplorer(() => module.default),
      () => setFailed(true),
    );
  }, []);
  const close = () => dialog.current.close();

  useEffect(() => {
    const entry = pathname === '/' && entryFromSearch(search);
    if (entry) open(entry);
    else if (dialog.current.open) close();
  }, [pathname, search, open]);

  useEffect(() => {
    // Marketing pages and MDX guides share the same product captures.
    const enhance = img => {
      if (img.closest('a, button, dialog, [data-no-zoom], [data-fibe-action]')) return;
      const demo = destination(img);
      if (!demo && !img.closest('article figure.screenshot')) return;
      img.dataset.fibeAction = demo ? 'demo' : 'original';
      img.tabIndex = 0;
      img.setAttribute('role', demo ? 'button' : 'link');
      if (demo) img.setAttribute('aria-haspopup', 'dialog');
      img.title = demo ? 'Explore the interactive demo' : 'Open full-size image in a new tab';
      img.setAttribute('aria-label', img.title + '. ' + img.alt);
    };
    const selector = 'img[src*="/img/screens/"], img[src*="/img/ecosystem/"], img[data-screen]';
    document.querySelectorAll(selector).forEach(enhance);
    const observer = new MutationObserver(records => {
      for (const record of records) {
        for (const node of record.addedNodes) {
          if (!(node instanceof Element) || dialog.current?.contains(node)) continue;
          if (node.matches(selector)) enhance(node);
          node.querySelectorAll(selector).forEach(enhance);
        }
      }
    });
    observer.observe(document.body, {subtree: true, childList: true});

    const activate = e => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !(e.target instanceof Element)) return;
      const button = e.target.closest('button[data-fibe-demo]');
      const img = button
        ? document.querySelector('img[data-screen="' + button.dataset.fibeDemo + '"]')
        : e.target.closest('img[data-fibe-action]');
      if (!img) return;
      if (e.type === 'keydown' && (button || !['Enter', ' '].includes(e.key))) return;
      e.preventDefault();
      const entry = entryFor(img, !button && e.type === 'click' ? e : null);
      if (!entry) {
        window.open(img.src, '_blank', 'noopener');
        return;
      }
      if (button?.dataset.web) entry.preview = {web: button.dataset.web, api: button.dataset.api};
      open(entry);
    };
    document.addEventListener('click', activate);
    document.addEventListener('keydown', activate);
    return () => {
      observer.disconnect();
      document.removeEventListener('click', activate);
      document.removeEventListener('keydown', activate);
    };
  }, [open]);

  return (
    <dialog ref={dialog} className={styles.dialog} aria-label="Fibe Enterprise interactive demo"
      {...{closedby: 'any'}} onClose={() => {
        if (!dialog.current.open) setSession(previous => ({id: previous.id}));
      }}>
      {session.entry && Explorer
        ? <Explorer key={session.id} entry={session.entry} close={close} />
        : <div className={styles.wait}>
            <span role="status">{failed ? 'Unable to load the demo. Check your connection and try again.' : 'Opening demo…'}</span>
            <button onClick={close}>Close</button>
          </div>}
    </dialog>
  );
}

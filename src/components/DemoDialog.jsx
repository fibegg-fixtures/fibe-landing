import React, {useCallback, useEffect, useRef, useState} from 'react';
import {useLocation} from '@docusaurus/router';
import {entryFor, entryFromSearch} from './explorer/entry.mjs';
import styles from './DemoDialog.module.css';

export default function DemoDialog() {
  const {pathname, search} = useLocation();
  const pathnameRef = useRef(pathname);
  pathnameRef.current = pathname;
  const dialog = useRef(null);
  const [session, setSession] = useState({id: 0});
  const [Explorer, setExplorer] = useState(null);
  const [CloudBridgeDemo, setCloudBridgeDemo] = useState(null);
  const [failed, setFailed] = useState(false);

  const open = useCallback(entry => {
    setSession(previous => ({id: previous.id + 1, entry}));
    setFailed(false);
    if (!dialog.current.open) dialog.current.showModal();
    if (entry.variant === 'cloud-agents') {
      import('./CloudWorkforceDemo').then(
        module => setCloudBridgeDemo(() => module.default),
        () => setFailed(true),
      );
      return;
    }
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
    const selector = 'article figure.screenshot img';
    const enhance = img => {
      if (img.closest('a, button, dialog, [data-no-zoom], [data-fibe-action], [data-fibe-demo]')) return;
      img.dataset.fibeAction = 'original';
      img.tabIndex = 0;
      img.setAttribute('role', 'link');
      img.title = 'Open full-size image in a new tab';
      img.setAttribute('aria-label', img.title + '. ' + img.alt);
    };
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
      const target = e.target.closest('button[data-fibe-demo], img[data-fibe-demo], img[data-fibe-action="original"]');
      if (!target) return;
      const image = target instanceof HTMLImageElement;
      if (e.type === 'keydown' && (!image || !['Enter', ' '].includes(e.key))) return;
      e.preventDefault();
      if (target.dataset.fibeAction === 'original') {
        window.open(target.src, '_blank', 'noopener');
        return;
      }
      const entry = entryFor(target, image && e.type === 'click' ? e : null);
      if (!entry) return;
      if (target.dataset.fibeDemo === 'agent' && pathnameRef.current.startsWith('/cloud-agents')) {
        entry.variant = 'cloud-agents';
      }
      if (target.dataset.web) entry.preview = {web: target.dataset.web, api: target.dataset.api};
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

  const isCloudAgents = session.entry?.variant === 'cloud-agents';
  const ActiveDemo = isCloudAgents ? CloudBridgeDemo : Explorer;

  return (
    <dialog ref={dialog} className={styles.dialog}
      aria-label={isCloudAgents ? 'Fibe Cloud Agents Bridge interactive demo' : 'Fibe Enterprise interactive demo'}
      {...{closedby: 'any'}} onClose={() => {
        if (!dialog.current.open) setSession(previous => ({id: previous.id}));
      }}>
      {session.entry && ActiveDemo
        ? isCloudAgents
          ? <ActiveDemo key={session.id} mode="dialog" onClose={close} />
          : <ActiveDemo key={session.id} entry={session.entry} close={close} />
        : <div className={styles.wait}>
            <span role="status">{failed ? 'Unable to load the demo. Check your connection and try again.' : 'Opening demo…'}</span>
            <button onClick={close}>Close</button>
          </div>}
    </dialog>
  );
}

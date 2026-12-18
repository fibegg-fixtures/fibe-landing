import React, {useCallback, useEffect, useRef, useState} from 'react';
import {useLocation} from '@docusaurus/router';
import styles from './ScreenshotLightbox.module.css';

const ZOOM_SELECTOR = [
  'article figure.screenshot img',
  'main img[src*="/img/screens/"]',
  'main img[src*="/img/ecosystem/"]',
  'header img[src*="/img/screens/"]',
  'header img[src*="/img/ecosystem/"]',
].join(', ');

function getScreenshotCaption(img) {
  const explicit = img.dataset.caption?.trim();
  if (explicit) return explicit;
  const figcaption = img.closest('figure')?.querySelector('figcaption')?.textContent?.trim();
  if (figcaption) return figcaption;
  return img.alt?.trim() || '';
}

function isZoomable(img) {
  if (!(img instanceof HTMLImageElement)) return false;
  if (img.closest('a, button, dialog, [data-no-zoom], [data-fibe-demo], [data-fibe-action]')) return false;
  return true;
}

export default function ScreenshotLightbox() {
  const {pathname} = useLocation();
  const dialogRef = useRef(null);
  const [active, setActive] = useState(null);

  const open = useCallback(img => {
    const src = img.currentSrc || img.src;
    if (!src) return;
    setActive({
      src,
      alt: img.alt || 'Screenshot preview',
      caption: getScreenshotCaption(img),
    });
    const el = dialogRef.current;
    if (el && !el.open) el.showModal();
  }, []);

  const close = useCallback(() => {
    const el = dialogRef.current;
    if (el?.open) el.close();
  }, []);

  useEffect(() => {
    if (dialogRef.current?.open) dialogRef.current.close();
  }, [pathname]);

  // Fallback light-dismiss for browsers without native <dialog closedby="any"> (e.g., Safari).
  useEffect(() => {
    const el = dialogRef.current;
    if (!el || 'closedBy' in HTMLDialogElement.prototype) return undefined;
    const onBackdropClick = event => {
      if (event.target !== el) return;
      const rect = el.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) el.close();
    };
    el.addEventListener('click', onBackdropClick);
    return () => el.removeEventListener('click', onBackdropClick);
  }, []);

  useEffect(() => {
    const enhance = img => {
      if (!isZoomable(img)) return;
      if (img.dataset.fibeZoom === 'true') return;
      img.dataset.fibeZoom = 'true';
      img.tabIndex = 0;
      img.setAttribute('role', 'button');
      img.setAttribute('aria-haspopup', 'dialog');
      img.title = 'Click to zoom screenshot';
      const labelBase = getScreenshotCaption(img) || img.alt || 'Screenshot';
      img.setAttribute('aria-label', `Zoom screenshot. ${labelBase}`);
    };

    document.querySelectorAll(ZOOM_SELECTOR).forEach(enhance);

    const observer = new MutationObserver(records => {
      for (const record of records) {
        for (const node of record.addedNodes) {
          if (!(node instanceof Element) || dialogRef.current?.contains(node)) continue;
          if (node.matches(ZOOM_SELECTOR)) enhance(node);
          node.querySelectorAll(ZOOM_SELECTOR).forEach(enhance);
        }
      }
    });
    observer.observe(document.body, {subtree: true, childList: true});

    const activate = e => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !(e.target instanceof Element)) return;
      const target = e.target.closest('img[data-fibe-zoom="true"]');
      if (!target || !isZoomable(target)) return;
      if (e.type === 'keydown' && !['Enter', ' '].includes(e.key)) return;
      e.preventDefault();
      open(target);
    };

    document.addEventListener('click', activate);
    document.addEventListener('keydown', activate);
    return () => {
      observer.disconnect();
      document.removeEventListener('click', activate);
      document.removeEventListener('keydown', activate);
    };
  }, [open, pathname]);

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-label={active ? `Zoomed screenshot: ${active.alt}` : 'Zoomed screenshot'}
      {...{closedby: 'any'}}
      onClose={() => {
        if (!dialogRef.current?.open) setActive(null);
      }}
    >
      {active && (
        <div className={styles.content}>
          <div className={styles.topBar}>
            <button
              type="button"
              className={styles.closeBtn}
              onClick={close}
              aria-label="Close screenshot"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" focusable="false">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
          <figure className={styles.figure}>
            <img
              src={active.src}
              alt={active.alt}
              className={styles.image}
              onClick={close}
              title="Click to close"
            />
            {active.caption && <figcaption className={styles.caption}>{active.caption}</figcaption>}
          </figure>
        </div>
      )}
    </dialog>
  );
}

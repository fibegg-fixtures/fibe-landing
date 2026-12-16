import React, {useCallback, useEffect, useId, useRef, useState} from 'react';
import {useLocation} from '@docusaurus/router';
import {destination, entryFor} from './explorer/entry.mjs';
import styles from './ImageGalleryLightbox.module.css';

const MIN_SCALE = 1;
const MAX_SCALE = 4;
const ZOOM_STEP = 0.5;
const MIN_ZOOMABLE_PX = 80;

function pickBestSrc(img) {
  const srcSet = img.getAttribute('srcset');
  if (srcSet) {
    let bestUrl = null;
    let bestWidth = 0;
    for (const part of srcSet.split(',')) {
      const tokens = part.trim().split(/\s+/);
      if (!tokens[0]) continue;
      const wMatch = tokens[1]?.match(/^(\d+)w$/);
      const w = wMatch ? Number(wMatch[1]) : 0;
      if (w > bestWidth) {
        bestWidth = w;
        bestUrl = tokens[0];
      }
    }
    if (bestUrl) return bestUrl;
  }
  return img.currentSrc || img.getAttribute('src') || '';
}

function getCaption(img) {
  const figure = img.closest('figure');
  const figcaption = figure?.querySelector('figcaption');
  if (figcaption && figcaption.textContent?.trim()) {
    return figcaption.textContent.trim();
  }
  return img.getAttribute('alt')?.trim() || '';
}

function isZoomableImage(img) {
  if (!(img instanceof HTMLImageElement)) return false;
  if (img.hasAttribute('data-no-zoom')) return false;
  if (img.closest('dialog, nav, .navbar, footer, .footer, [data-no-zoom]')) return false;
  if (img.closest('a[href]')) return false;
  if (!img.closest('main, header.fx-band, article, .markdown')) return false;

  const rect = img.getBoundingClientRect();
  const width = rect.width || Number(img.getAttribute('width')) || img.naturalWidth || 0;
  const height = rect.height || Number(img.getAttribute('height')) || img.naturalHeight || 0;
  return width >= MIN_ZOOMABLE_PX && height >= MIN_ZOOMABLE_PX;
}

function collectPageImages() {
  const nodes = Array.from(document.querySelectorAll('main img, header.fx-band img, article img'));
  const seen = new Set();
  const eligible = [];
  for (const img of nodes) {
    if (seen.has(img)) continue;
    seen.add(img);
    if (isZoomableImage(img)) {
      eligible.push(img);
    }
  }
  return eligible;
}

export default function ImageGalleryLightbox() {
  const {pathname, search} = useLocation();
  const dialogRef = useRef(null);
  const stageRef = useRef(null);
  const closeBtnRef = useRef(null);
  const titleId = useId();
  const [opening, setOpening] = useState(0);

  const [items, setItems] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [demo, setDemo] = useState(null);
  const [Explorer, setExplorer] = useState(null);
  const [loadError, setLoadError] = useState(false);
  const exploring = demo?.visible;
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({x: 0, y: 0});
  const [dragging, setDragging] = useState(false);

  const dragState = useRef({
    active: false,
    moved: false,
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0,
  });

  const resetZoom = useCallback(() => {
    setScale(1);
    setOffset({x: 0, y: 0});
  }, []);

  const openAtElement = useCallback(
    (targetImg, entry) => {
      const eligible = collectPageImages();
      if (eligible.length === 0) return;

      const idx = eligible.indexOf(targetImg);
      const startIndex = idx >= 0 ? idx : 0;
      const galleryItems = eligible.map((img) => ({
        src: pickBestSrc(img),
        entry: entryFor(img),
        thumbSrc: img.currentSrc || img.getAttribute('src') || '',
        alt: img.getAttribute('alt')?.trim() || 'Product screenshot',
        caption: getCaption(img),
      }));

      setOpening(n => n + 1);
      setItems(galleryItems);
      setActiveIndex(startIndex);
      resetZoom();
      setDemo(entry ? {entry, index: startIndex, visible: true} : null);
      setIsOpen(true);
      // A second activation can precede the previous native close event.
      if (!dialogRef.current.open) dialogRef.current.showModal();
    },
    [resetZoom],
  );

  useEffect(() => {
    if (!exploring || Explorer) return;
    setLoadError(false);
    import('./explorer/Explorer').then(
      module => setExplorer(() => module.default),
      () => setLoadError(true),
    );
  }, [exploring, Explorer]);

  useEffect(() => {
    if (pathname === '/' && new URLSearchParams(search).get('demo') === 'playgrounds') {
      const img = document.querySelector('img[data-screen="playgrounds"]');
      if (img) openAtElement(img, entryFor(img));
    }
  }, [pathname, search, openAtElement]);

  const closeGallery = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
  }, []);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (items.length > 0 ? (prev - 1 + items.length) % items.length : 0));
    resetZoom();
  }, [items.length, resetZoom]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (items.length > 0 ? (prev + 1) % items.length : 0));
    resetZoom();
  }, [items.length, resetZoom]);

  const zoomIn = useCallback(() => {
    setScale((s) => Math.min(MAX_SCALE, Math.round((s + ZOOM_STEP) * 100) / 100));
  }, []);

  const zoomOut = useCallback(() => {
    setScale((s) => {
      const next = Math.max(MIN_SCALE, Math.round((s - ZOOM_STEP) * 100) / 100);
      if (next <= 1) setOffset({x: 0, y: 0});
      return next;
    });
  }, []);

  const toggleZoom = useCallback(() => {
    setScale((s) => {
      if (s > 1) {
        setOffset({x: 0, y: 0});
        return 1;
      }
      return 2;
    });
  }, []);

  // Mark zoomable images on the current page and wire click / keyboard activation.
  useEffect(() => {
    if (typeof document === 'undefined') return undefined;

    const enhance = () => {
      const eligible = collectPageImages();
      for (const img of eligible) {
        if (img.dataset.fibeZoomable !== 'true') {
          img.dataset.fibeZoomable = 'true';
          if (destination(img)) {
            img.dataset.interactive = 'true';
            img.setAttribute('role', 'button');
            img.setAttribute('aria-label', 'Explore interactive demo. ' + img.alt);
          }
          if (!img.hasAttribute('tabindex')) {
            img.setAttribute('tabindex', '0');
          }
          if (!img.hasAttribute('aria-haspopup')) {
            img.setAttribute('aria-haspopup', 'dialog');
          }
          if (!img.hasAttribute('title')) {
            img.setAttribute('title', destination(img) ? 'Explore interactive demo' : 'Click to zoom');
          }
        }
      }
    };

    enhance();
    const rafId = window.requestAnimationFrame(enhance);
    const observer = new MutationObserver(() => enhance());
    observer.observe(document.body, {childList: true, subtree: true});

    const onClick = (e) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (!(e.target instanceof Element)) return;
      const trigger = e.target.closest('button[data-fibe-demo]');
      const img = trigger
        ? document.querySelector('img[data-screen="' + trigger.dataset.fibeDemo + '"]')
        : e.target.closest('img[data-fibe-zoomable="true"]');
      if (!img || !isZoomableImage(img)) return;
      e.preventDefault();
      const entry = entryFor(img, trigger ? null : e);
      if (entry && trigger?.dataset.web) {
        entry.preview = {web: trigger.dataset.web, api: trigger.dataset.api};
      }
      openAtElement(img, entry);
    };

    const onKeyDown = (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const active = document.activeElement;
      if (!(active instanceof HTMLImageElement) || active.dataset.fibeZoomable !== 'true') return;
      if (!isZoomableImage(active)) return;
      e.preventDefault();
      openAtElement(active, entryFor(active));
    };

    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKeyDown);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [pathname, openAtElement]);

  // Sync React state when native <dialog> closes (via Esc, closedby="any", or close button).
  // Also install the light-dismiss fallback for browsers lacking HTMLDialogElement.prototype.closedBy.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    const handleClose = () => {
      if (dialog.open) return;
      dialog.returnValue = '';
      setIsOpen(false);
      setDemo(null);
      setItems([]);
      resetZoom();
    };
    dialog.addEventListener('close', handleClose);

    let cleanupFallback;
    if (typeof HTMLDialogElement !== 'undefined' && !('closedBy' in HTMLDialogElement.prototype)) {
      const isOutside = (e) => {
        const rect = dialog.getBoundingClientRect();
        return e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom;
      };
      let pressedOutside = false;
      const onPointerDown = (e) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e) => {
        if (pressedOutside && isOutside(e)) {
          dialog.close();
        }
        pressedOutside = false;
      };
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
      cleanupFallback = () => {
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      if (cleanupFallback) cleanupFallback();
    };
  }, [resetZoom]);

  // Keyboard navigation & zoom shortcuts while gallery is open (Esc is handled natively by <dialog>).
  useEffect(() => {
    if (!isOpen || exploring) return undefined;

    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft' && items.length > 1) {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'ArrowRight' && items.length > 1) {
        e.preventDefault();
        goNext();
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        zoomIn();
      } else if (e.key === '-' || e.key === '_') {
        e.preventDefault();
        zoomOut();
      } else if (e.key === '0') {
        e.preventDefault();
        resetZoom();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, exploring, items.length, goPrev, goNext, zoomIn, zoomOut, resetZoom]);

  const handleWheel = (e) => {
    e.preventDefault();
    if (e.deltaY < 0) {
      zoomIn();
    } else if (e.deltaY > 0) {
      zoomOut();
    }
  };

  const handlePointerDown = (e) => {
    if (e.button !== 0) return;
    if (scale <= 1) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragState.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      originX: offset.x,
      originY: offset.y,
    };
    setDragging(true);
  };

  const handlePointerMove = (e) => {
    if (!dragState.current.active) return;
    const dx = e.clientX - dragState.current.startX;
    const dy = e.clientY - dragState.current.startY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      dragState.current.moved = true;
    }
    setOffset({
      x: dragState.current.originX + dx,
      y: dragState.current.originY + dy,
    });
  };

  const handlePointerUp = () => {
    dragState.current.active = false;
    setDragging(false);
  };

  const handleImageClick = (e) => {
    e.stopPropagation();
    if (dragState.current.moved) {
      dragState.current.moved = false;
      return;
    }
    toggleZoom();
  };

  const handleStageClick = (e) => {
    if (e.target === stageRef.current) {
      closeGallery();
    }
  };

  const current = items[activeIndex];
  const hasMultiple = items.length > 1;
  const zoomPercent = Math.round(scale * 100);

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      data-exploring={exploring || undefined}
      aria-labelledby={titleId}
      {...{closedby: 'any'}}
    >
      <div className={styles.shell}>
        <div className={styles.toolbar}>
          <div className={styles.meta}>
            <h1 id={titleId} className={styles.title}>
              {exploring ? 'Interactive demo' : current?.alt || 'Image gallery'}
            </h1>
            {exploring && <span className={styles.sample}>Sample data<span> · Changes reset when you close</span></span>}
            {!exploring && hasMultiple && (
              <span className={styles.counter} aria-live="polite">
                {activeIndex + 1} / {items.length}
              </span>
            )}
          </div>

          <div className={styles.controls}>
            {current?.entry && (
              <button
                type="button"
                className={styles.modeBtn}
                onClick={() => {
                  resetZoom();
                  setDemo(previous => previous?.index === activeIndex
                    ? {...previous, visible: !previous.visible}
                    : {entry: current.entry, index: activeIndex, visible: true});
                }}
              >
                {exploring ? 'View screenshot' : 'Try demo'}
              </button>
            )}
            {!exploring && (
              <>
                <button
                  type="button"
                  className={styles.toolBtn}
                  onClick={zoomOut}
                  disabled={scale <= MIN_SCALE}
                  aria-label="Zoom out"
                  title="Zoom out (-)"
                >
                  <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
                    <circle cx="9" cy="9" r="6" fill="none" stroke="currentColor" strokeWidth="1.6" />
                    <path d="M6.5 9h5M13.5 13.5 17 17" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </button>
                <button
                  type="button"
                  className={styles.zoomReadout}
                  onClick={resetZoom}
                  disabled={scale === 1 && offset.x === 0 && offset.y === 0}
                  aria-label={`Reset zoom (${zoomPercent}%)`}
                  title="Reset zoom (0)"
                >
                  {zoomPercent}%
                </button>
                <button
                  type="button"
                  className={styles.toolBtn}
                  onClick={zoomIn}
                  disabled={scale >= MAX_SCALE}
                  aria-label="Zoom in"
                  title="Zoom in (+)"
                >
                  <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
                    <circle cx="9" cy="9" r="6" fill="none" stroke="currentColor" strokeWidth="1.6" />
                    <path d="M9 6.5v5M6.5 9h5M13.5 13.5 17 17" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </button>
              </>
            )}
            <button
              ref={closeBtnRef}
              type="button"
              className={`${styles.toolBtn} ${styles.closeBtn}`}
              onClick={closeGallery}
              aria-label={exploring ? 'Close demo' : 'Close gallery'}
              title="Close (Esc)"
              autoFocus
            >
              <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
                <path d="M5 5l10 10M15 5 5 15" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>

        {demo && (
          <div className={styles.explorer} hidden={!exploring}>
            {Explorer
              ? <Explorer key={opening + '-' + demo.index} entry={demo.entry} />
              : <p role="status">{loadError ? 'Demo unavailable. Reload the page to try again.' : 'Opening demo…'}</p>}
          </div>
        )}
        {!exploring && (
          <>
            <div
              ref={stageRef}
              className={styles.stage}
              onClick={handleStageClick}
              onWheel={handleWheel}
            >
              {hasMultiple && (
                <button
                  type="button"
                  className={`${styles.navBtn} ${styles.navPrev}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    goPrev();
                  }}
                  aria-label="Previous image"
                  title="Previous image (Left arrow)"
                >
                  <svg viewBox="0 0 20 20" width="22" height="22" aria-hidden="true">
                    <path d="M12.5 4.5 7 10l5.5 5.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              )}

              {current && (
                <img
                  key={`${current.src}-${activeIndex}`}
                  src={current.src}
                  alt={current.alt}
                  className={`${styles.image} ${scale > 1 ? styles.imageZoomed : ''} ${dragging ? styles.imageDragging : ''}`}
                  style={{
                    transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${scale})`,
                  }}
                  draggable={false}
                  onClick={handleImageClick}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                />
              )}

              {hasMultiple && (
                <button
                  type="button"
                  className={`${styles.navBtn} ${styles.navNext}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    goNext();
                  }}
                  aria-label="Next image"
                  title="Next image (Right arrow)"
                >
                  <svg viewBox="0 0 20 20" width="22" height="22" aria-hidden="true">
                    <path d="M7.5 4.5 13 10l-5.5 5.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              )}
            </div>

            <div className={styles.footer}>
              {current?.caption && <p className={styles.caption}>{current.caption}</p>}

              {hasMultiple && (
                <div className={styles.thumbs} role="list" aria-label="Page images">
                  {items.map((item, idx) => (
                    <button
                      key={`${item.src}-${idx}`}
                      type="button"
                      role="listitem"
                      className={`${styles.thumbBtn} ${idx === activeIndex ? styles.thumbActive : ''}`}
                      onClick={() => {
                        setActiveIndex(idx);
                        resetZoom();
                      }}
                      aria-label={`View image ${idx + 1} of ${items.length}: ${item.alt}`}
                      aria-current={idx === activeIndex ? 'true' : undefined}
                    >
                      <img src={item.thumbSrc || item.src} alt={item.alt} className={styles.thumbImg} loading="lazy" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}

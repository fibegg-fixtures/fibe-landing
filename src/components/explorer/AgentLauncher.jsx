import React, {useRef, useState} from 'react';
import {Icon, useDemo} from './UI';
import {Agents} from './Bridge';
import styles from './Explorer.module.css';
import bridge from './Bridge.module.css';

// The demo lives in a resizable dialog. Anchor to its content area so the
// launcher stays above the phone shortcuts and below the demo controls.
export default function AgentLauncher() {
  const {state, go, route} = useDemo();
  const drag = useRef(null);
  const popup = useRef(null);
  const suppressClick = useRef(false);
  const [position, move] = useState(null);
  const [expanded, expand] = useState(false);
  const isLeft = position?.left;
  const isTop = position?.top;
  const edge = isTop ? 'top' : 'bottom';
  const inset = route.section === 'Bridge' ? 128 : 16;
  const offset = Math.max(position?.offset ?? 0, isTop ? 16 : inset);
  const style = {
    [isLeft ? 'left' : 'right']: 16,
    [edge]: `clamp(8px, ${offset}px, 100% - 64px)`,
  };

  function track(event) {
    const start = drag.current;
    if (!start || event.pointerId !== start.id) return;
    if (!start.moved && Math.hypot(event.clientX - start.x, event.clientY - start.y) < 6) return;
    start.moved = true;
    const rect = event.currentTarget.parentElement.getBoundingClientRect();
    const y = event.clientY - rect.top;
    const top = y < rect.height / 2;
    move({
      left: event.clientX < rect.left + rect.width / 2,
      top,
      offset: Math.max(16, (top ? y : rect.height - y) - 28),
    });
  }

  function visit(tab) {
    popup.current.close();
    go('Bridge', {tab});
  }

  return <>
    <button className={styles.launcher} style={style} aria-haspopup="dialog"
      aria-label="Agent launcher" title="Open Agents or drag to move" aria-expanded={expanded}
      onPointerDown={event => {
        if (!event.isPrimary || event.button !== 0) return;
        suppressClick.current = false;
        event.currentTarget.setPointerCapture(event.pointerId);
        drag.current = {id: event.pointerId, x: event.clientX, y: event.clientY};
      }}
      onPointerMove={track}
      onPointerUp={event => {
        if (drag.current?.id !== event.pointerId) return;
        suppressClick.current = drag.current.moved;
        drag.current = null;
      }}
      onLostPointerCapture={() => {drag.current = null;}}
      onClick={event => {
        if (event.detail && suppressClick.current) return;
        popup.current.showModal();
        expand(true);
      }}>
      <Icon name="agents" />
      {state.notices.length > 0 && <span>{state.notices.length}</span>}
    </button>
    <dialog ref={popup} className={styles.switcher} aria-label="Switch Agents or open Inbox"
      onClose={() => expand(false)}
      onClick={event => {if (event.target === event.currentTarget) popup.current.close();}}>
      <div className={bridge.bridge}>
        <header><strong>Agents</strong>
          <button onClick={() => visit('inbox')}>Inbox ({state.notices.length})</button>
          <button aria-label="Close Agents" onClick={() => popup.current.close()}><Icon name="Close" /></button>
        </header>
        <Agents show={visit} />
      </div>
    </dialog>
  </>;
}

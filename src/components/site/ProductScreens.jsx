import React from 'react';
import {listRow, rowTop} from '../explorer/entry.mjs';
import styles from './ProductScreens.module.css';

const screens = {
  playgrounds: {
    src: '/img/heroes/playgrounds-960.webp',
    srcSet: '/img/heroes/playgrounds-960.webp 960w, /img/heroes/playgrounds-1600.webp 1600w',
    sizes: '(max-width: 760px) 125vw, (max-width: 1280px) 60vw, 750px',
    width: 1600, height: 786,
    alt: 'Checkout QA and main running alongside seven other Playgrounds in Fibe Community',
  },
  spec: {
    src: '/img/screens/community/spec-mobile.jpg',
    srcSet: '/img/screens/community/spec-mobile.jpg 1120w, /img/screens/community/spec.jpg 2100w',
    sizes: '(max-width: 760px) 125vw, (max-width: 1280px) 60vw, 750px',
    width: 2100, height: 1490,
    alt: 'Checkout Spec with checkout-web and checkout-api ready to launch together',
  },
  service: {
    src: '/img/screens/community/open-service.jpg',
    width: 2205, height: 1146,
    alt: 'Running checkout-qa Playground with five connected services and a password-protected web address',
  },
  agent: {
    src: '/img/screens/community/checkout-agent.jpg',
    width: 2016, height: 1230,
    alt: 'System prompt for checkout-agent asking Codex to check the QA Playground and run the checkout tests',
  },
  machines: {
    width: 460, height: 1000,
    src: '/img/ecosystem/hosts-machines.jpg',
    alt: 'Virtual machines in Fibe Hosts on iPhone',
  },
  report: {
    width: 460, height: 1000,
    src: '/img/ecosystem/agents-rich.jpg',
    alt: 'Fibe Agents on iPhone reporting two healthy checkout previews and one stopped cart',
  },
  directory: {
    width: 460, height: 1000,
    src: '/img/ecosystem/agents-list.jpg',
    alt: 'Fibe Agents on iPhone with checkout-agent, release-checks and five other Agents',
  },
};

// Only the image carrying the visible demo badge is interactive.
export default function ProductScreens({back, front}) {
  const demo = front === 'service' ? front : back === 'machines' ? null : back;
  const [hovered, setHovered] = React.useState(null);
  return (
    <div className={styles.devices}>
      {[back, front].map((id, index) => {
        const phone = screens[id].src.startsWith('/img/ecosystem/');
        return (
          <img
            key={id}
            data-screen={id}
            {...(id === demo && {
              'data-fibe-demo': id, role: 'button', tabIndex: 0, 'aria-haspopup': 'dialog',
              'aria-label': 'Try the demo. ' + screens[id].alt,
            })}
            onPointerMove={id === 'playgrounds' ? e => setHovered(listRow(e.currentTarget, e.nativeEvent)) : undefined}
            onPointerLeave={id === 'playgrounds' ? () => setHovered(null) : undefined}
            className={`${phone ? styles.phone : styles.screen} ${styles[id] || ''}`}
            fetchPriority={index === 0 ? 'high' : 'auto'}
            {...screens[id]}
          />
        );
      })}
      {hovered !== null && (
        <div className={styles.highlight} aria-hidden="true">
          <div style={{top: rowTop(hovered)}} />
        </div>
      )}
      {demo && (
        <button type="button" className={styles.tryDemo} data-fibe-demo={demo} aria-haspopup="dialog">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
            <path d="M4 3.3a1 1 0 0 1 1.53-.85l9 5.7a1 1 0 0 1 0 1.7l-9 5.7A1 1 0 0 1 4 14.7Z" />
          </svg>
          Try the demo
        </button>
      )}
    </div>
  );
}

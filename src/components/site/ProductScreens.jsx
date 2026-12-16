import React from 'react';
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

// Keep both captures available to the gallery, including the parts outside the viewport.
export default function ProductScreens({back, front}) {
  return (
    <div className={styles.devices}>
      {[back, front].map((id, index) => {
        const phone = screens[id].src.startsWith('/img/ecosystem/');
        return (
          <img
            key={id}
            className={`${phone ? styles.phone : styles.screen} ${styles[id] || ''}`}
            fetchPriority={index === 0 ? 'high' : 'auto'}
            {...screens[id]}
          />
        );
      })}
    </div>
  );
}

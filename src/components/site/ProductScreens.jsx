import React from 'react';
import styles from './ProductScreens.module.css';

const screens = {
  playgrounds: {
    src: '/img/heroes/playgrounds-960.webp',
    srcSet: '/img/heroes/playgrounds-960.webp 960w, /img/heroes/playgrounds-1600.webp 1600w',
    sizes: '(max-width: 760px) 125vw, (max-width: 1280px) 60vw, 750px',
    width: 1600, height: 622,
    alt: 'A running Playground in Fibe Community',
  },
  launch: {
    src: '/img/screens/community/launch.jpg',
    alt: 'Launching a web service from Docker Compose on a Community Host',
  },
  service: {
    src: '/img/screens/community/open-service.jpg',
    alt: 'The running Playground with its web service and rollout controls',
  },
  provider: {
    src: '/img/screens/community/configure-agent.jpg',
    alt: 'Configure an AI Agent with a provider and a Fibe API key',
  },
  machines: {
    src: '/img/ecosystem/hosts-machines.jpg',
    alt: 'Virtual machines in Fibe Hosts on iPhone',
  },
  report: {
    src: '/img/ecosystem/agents-rich.jpg',
    alt: 'Fibe Agents on iPhone reporting Playground health checks and disk usage',
  },
  controls: {
    src: '/img/ecosystem/agents-manage.jpg',
    alt: 'Agent settings and runtime controls on iPhone',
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
            width={phone ? 460 : 1440}
            height="1000"
            fetchPriority={index === 0 ? 'high' : 'auto'}
            {...screens[id]}
          />
        );
      })}
    </div>
  );
}

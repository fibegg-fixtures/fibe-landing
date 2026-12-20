import React from 'react';
import EarlyAccessForm from './EarlyAccessForm';
import MoreLink from './MoreLink';
import styles from './EarlyAccessBand.module.css';

// Night Shell (#1B1B42) closing conversion panel shared across product pages.
// Captures Early Access emails inline without forcing a page hop.
export default function EarlyAccessBand({
  id = 'early-access-close',
  title = 'Join early access.',
  lede = 'Get beta invites for Fibe Hosts and Fibe Agents across iPhone, iPad, Mac, Android, Windows, and Linux, plus hands-on previews and release news. Apple Watch and Wear OS support are coming soon.',
  links = [
    {label: 'Get started self-hosting', to: '/getting-started/'},
    {label: 'Explore Enterprise', to: '/enterprise/'},
  ],
}) {
  return (
    <div className={styles.panel} aria-labelledby={id}>
      <div className={styles.copy}>
        <h2 id={id} className={`fx-title ${styles.title}`}>
          {title}
        </h2>
        <p className={styles.lede}>{lede}</p>
        {links?.length > 0 && (
          <div className={styles.links}>
            {links.map((link) =>
              link.href ? (
                <a key={link.label} href={link.href} className="fx-more">
                  {link.label}
                </a>
              ) : (
                <MoreLink key={link.to} to={link.to}>
                  {link.label}
                </MoreLink>
              ),
            )}
          </div>
        )}
      </div>
      <div className={styles.formCol}>
        <EarlyAccessForm variant="dark" />
      </div>
    </div>
  );
}

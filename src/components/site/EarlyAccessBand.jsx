import React from 'react';
import EarlyAccessForm from './EarlyAccessForm';
import MoreLink from './MoreLink';
import styles from './EarlyAccessBand.module.css';

// Night Shell (#1B1B42) closing conversion panel shared across product pages.
// Captures Early Access emails inline without forcing a page hop.
export default function EarlyAccessBand({
  id = 'early-access-close',
  title = 'Join early access.',
  lede = 'Request a personal Fibe Community environment and a Fibe Agents beta invite.',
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

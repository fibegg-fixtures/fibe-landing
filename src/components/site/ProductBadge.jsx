import React from 'react';
import styles from './ProductBadge.module.css';

// Standalone files keep gradient IDs isolated when several badges share a page.
const PRODUCTS = {
  community: {icon: 'fibe-community', label: 'COMMUNITY'},
  enterprise: {icon: 'fibe-enterprise', label: 'ENTERPRISE'},
  hosts: {icon: 'fibe-hosts', label: 'FIBE HOSTS'},
  agents: {icon: 'fibe-agents', label: 'FIBE AGENTS'},
  unscoped: {icon: 'fibe', label: 'FIBE'},
};

export default function ProductBadge({product = 'unscoped', label, size = 28, className = ''}) {
  const entry = PRODUCTS[product] || PRODUCTS.unscoped;
  const text = label || entry.label;

  return (
    <span className={`${styles.badge} ${className}`.trim()}>
      <img
        src={`/img/${entry.icon}.svg`}
        width={size}
        height={size}
        alt={`${entry.label} Flourish logo`}
        aria-hidden="true"
        className={styles.tile}
      />
      <span className={styles.label}>{text}</span>
    </span>
  );
}

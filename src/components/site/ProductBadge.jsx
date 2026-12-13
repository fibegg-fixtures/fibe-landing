import React from 'react';
import styles from './ProductBadge.module.css';

// Identity colors strictly per Fibe Brand Book §4.6 (identity surfaces only, never actions or status).
// Glyph paths are verbatim from static/img/fibe.svg (Brand Book §3.1).
const PRODUCTS = {
  community: {color: '#2853ad', label: 'COMMUNITY'},
  enterprise: {color: '#623c99', label: 'ENTERPRISE'},
  hosts: {color: '#175a47', label: 'FIBE HOSTS'},
  agents: {color: '#9d432e', label: 'FIBE AGENTS'},
  unscoped: {color: '#19191c', label: 'FIBE'},
};

export default function ProductBadge({product = 'unscoped', label, size = 28, className = ''}) {
  const entry = PRODUCTS[product] || PRODUCTS.unscoped;
  const text = label || entry.label;

  return (
    <span className={`${styles.badge} ${className}`.trim()}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 256 256"
        aria-hidden="true"
        focusable="false"
        className={styles.tile}
      >
        <rect width="256" height="256" rx="56" fill={entry.color} />
        <g fill="#ffffff" transform="translate(33.84 52.4) scale(1.08)">
          <path d="M1 75 C7 59 15 48 29 48 C41 48 50 54 58 60 C66 66 70 70 75 70 C79 70 82 64 85 57 L103 65 C97 81 89 92 75 92 C63 92 54 86 46 80 C38 74 34 70 29 70 C25 70 22 76 19 83 Z" />
          <path transform="translate(79 0)" d="M4 140 L67 0 H94 L31 140 Z" />
        </g>
      </svg>
      <span className={styles.label}>{text}</span>
    </span>
  );
}

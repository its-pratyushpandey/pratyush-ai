'use client';

import React from 'react';
import styles from './RollingText.module.scss';

export default function RollingText({ children, className = '', italicHover = false }) {
  return (
    <span className={`${styles.rollWrap} ${className}`}>
      <span className={styles.rollInner}>
        <span className={styles.rollPrimary}>{children}</span>
        <span
          className={`${styles.rollSecondary} ${italicHover ? styles.rollItalic : ''}`}
          aria-hidden="true"
        >
          {children}
        </span>
      </span>
    </span>
  );
}

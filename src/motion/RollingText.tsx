'use client';

import React from 'react';
import styles from './RollingText.module.scss';

interface RollingTextProps {
  children: React.ReactNode;
  className?: string;
  italicHover?: boolean;
}

export default function RollingText({
  children,
  className = '',
  italicHover = false,
}: RollingTextProps) {
  return (
    <span className={`${styles.wrap} ${className}`}>
      <span className={styles.inner}>
        <span className={styles.primary}>{children}</span>
        <span
          className={`${styles.secondary} ${italicHover ? styles.italic : ''}`}
          aria-hidden="true"
        >
          {children}
        </span>
      </span>
    </span>
  );
}

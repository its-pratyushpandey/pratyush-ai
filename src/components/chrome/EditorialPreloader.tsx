'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { MOTION_EASE } from '@/motion/motionConfig';
import styles from './EditorialPreloader.module.scss';

interface EditorialPreloaderProps {
  onComplete: () => void;
}

const BEATS = ['Monograph', 'Systems', 'Intelligence', 'Pratyush.'];

export default function EditorialPreloader({ onComplete }: EditorialPreloaderProps) {
  const [pct, setPct] = useState(0);
  const [exiting, setExiting] = useState(false);
  const doneRef = useRef(false);

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    setExiting(true);
    window.setTimeout(() => onComplete(), 520);
  };

  useEffect(() => {
    const start = performance.now();
    const duration = 920;
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setPct(Math.round(eased * 100));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        window.setTimeout(finish, 120);
      }
    };

    rafId = requestAnimationFrame(tick);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        finish();
      }
    };
    window.addEventListener('keydown', onKey);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const beatIdx = Math.min(BEATS.length - 1, Math.floor((pct / 100) * BEATS.length));

  return (
    <motion.div
      className={styles.curtain}
      initial={{ y: 0 }}
      animate={exiting ? { y: '-105%', opacity: 0.96 } : { y: 0 }}
      transition={{ duration: 0.52, ease: MOTION_EASE.curtain }}
      onClick={finish}
      role="button"
      tabIndex={0}
      aria-label="Skip introduction"
    >
      <div className={styles.topRow}>
        <span>EDITION 2026</span>
        <span>VIJAYAWADA, IN</span>
      </div>

      <div className={styles.center}>
        <span className={styles.kicker}>PK · MONOGRAPH</span>
        <div className={styles.wordMask}>
          <motion.span
            key={beatIdx}
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{ duration: 0.24, ease: MOTION_EASE.editorial }}
            className={`${styles.word} ${beatIdx === 2 || beatIdx === 3 ? styles.serif : ''}`}
          >
            {BEATS[beatIdx]}
          </motion.span>
        </div>
      </div>

      <div className={styles.bottomRow}>
        <div className={styles.progressWrap}>
          <div className={styles.track}>
            <div
              className={styles.fill}
              style={{ transform: `scaleX(${(pct / 100).toFixed(3)})` }}
            />
          </div>
          <span className={styles.skip}>Click or press any key to skip</span>
        </div>
        <strong className={styles.counter}>{String(pct).padStart(3, '0')}</strong>
      </div>
    </motion.div>
  );
}

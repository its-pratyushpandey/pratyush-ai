'use client';

import styles from './style.module.scss';
import { useEffect, useState, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { opacity, slideUp } from './anim';

const words = [
  { text: 'Namaste', tag: 'WELCOME' },
  { text: 'Architect', tag: 'SYSTEMS & SCALE' },
  { text: 'Intelligence', tag: 'AI & AGENTS' },
  { text: 'Pratyush.', tag: "PORTFOLIO '26" },
];

const wordDelays = [240, 220, 240, 320];

export default function Preloader({ onFinish }) {
  const [index, setIndex] = useState(0);
  const [dimension, setDimension] = useState({ width: 0, height: 0 });
  const finishedRef = useRef(false);

  const handleSkip = useCallback(() => {
    if (!finishedRef.current) {
      finishedRef.current = true;
      onFinish?.();
    }
  }, [onFinish]);

  useEffect(() => {
    const updateDimension = () => {
      setDimension({ width: window.innerWidth, height: window.innerHeight });
    };
    updateDimension();
    window.addEventListener('resize', updateDimension, { passive: true });
    return () => window.removeEventListener('resize', updateDimension);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === 'Space' || e.key === 'Escape' || e.key === 'Enter') {
        handleSkip();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleSkip]);

  useEffect(() => {
    const delay = wordDelays[index] || 240;
    const timeout = setTimeout(() => {
      if (index === words.length - 1) {
        handleSkip();
      } else {
        setIndex((prev) => prev + 1);
      }
    }, delay);
    return () => clearTimeout(timeout);
  }, [index, handleSkip]);

  const progressRatio = (index + 1) / words.length;
  const progressPct = Math.round(progressRatio * 100);

  return (
    <motion.div
      variants={slideUp}
      initial="initial"
      exit="exit"
      className={styles.introduction}
      onClick={handleSkip}
      title="Click anywhere to skip"
      role="button"
      tabIndex={0}
      aria-label="Skip introduction animation"
    >
      <div className={styles.ambientGlow} aria-hidden="true" />
      <div className={styles.ambientVignette} aria-hidden="true" />
      <div className={styles.gridOverlay} aria-hidden="true" />

      {dimension.width > 0 && (
        <>
          <motion.div
            variants={opacity}
            initial="initial"
            animate="enter"
            exit="exit"
            className={styles.topBar}
          >
            <div className={styles.topIdentity}>
              <span className={styles.topStatusDot} />
              <span className={styles.topNameDesktop}>PRATYUSH KUMAR PANDEY</span>
              <span className={styles.topNameMobile}>PRATYUSH PANDEY</span>
            </div>
            <div className={styles.topMeta}>
              <span className={styles.topMetaInit}>SYS.INIT</span>
              <span className={styles.topDivider}>{'//'}</span>
              <span>EDITION 2026</span>
            </div>
          </motion.div>

          <motion.div
            variants={opacity}
            initial="initial"
            animate="enter"
            exit="exit"
            className={styles.centerStage}
          >
            <div className={styles.tagPill}>
              <span className={styles.pulseDot} />
              <motion.span
                key={`tag-${index}`}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.14, ease: 'easeOut' }}
                className={styles.tagText}
              >
                {words[index].tag}
              </motion.span>
            </div>

            <div className={styles.wordWrapper}>
              <span className={styles.bullet} />
              <motion.span
                key={`word-${index}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className={`${styles.wordText} ${index === 2 ? styles.wordSerif : ''}`}
              >
                {words[index].text}
              </motion.span>
            </div>
          </motion.div>

          <motion.div
            variants={opacity}
            initial="initial"
            animate="enter"
            exit="exit"
            className={styles.bottomBar}
          >
            <div className={styles.progressTrack}>
              <motion.div
                className={styles.progressFill}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: progressRatio }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: 'left center', width: '100%' }}
              />
            </div>
            <div className={styles.bottomMeta}>
              <div className={styles.metaStatus}>
                <span>INITIALIZING EXPERIENCE</span>
                <span className={styles.skipPrompt}>[ CLICK OR PRESS ANY KEY TO SKIP ]</span>
              </div>
              <strong className={styles.percentage}>
                {String(progressPct).padStart(3, '0')}%
              </strong>
            </div>
          </motion.div>
        </>
      )}
    </motion.div>
  );
}

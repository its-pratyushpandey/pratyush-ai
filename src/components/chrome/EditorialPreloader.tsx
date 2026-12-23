'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import styles from './EditorialPreloader.module.scss';

interface EditorialPreloaderProps {
  onComplete: () => void;
}

const STEPS = [
  { tag: 'WELCOME', word: 'Namaste', duration: 380 },
  { tag: 'ARCHITECTURE', word: 'Code', duration: 300 },
  { tag: 'FULL-STACK', word: 'Build', duration: 300 },
  { tag: 'AI & AGENTS', word: 'Intelligence', duration: 340 },
  { tag: 'INTERACTION', word: 'Design', duration: 300 },
  { tag: 'CLOUD SCALE', word: 'Deploy', duration: 300 },
  { tag: 'CRAFT', word: 'Innovate', duration: 300 },
  { tag: "PORTFOLIO '26", word: 'Pratyush.', duration: 360 },
] as const;

const CURTAIN_EASE = [0.76, 0, 0.24, 1] as const;
const TEXT_EASE = [0.22, 1, 0.36, 1] as const;

export default function EditorialPreloader({ onComplete }: EditorialPreloaderProps) {
  const [index, setIndex] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [dimension, setDimension] = useState({ width: 0, height: 0 });
  const doneRef = useRef(false);
  const exitTimerRef = useRef<number | null>(null);

  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    setExiting(true);
    exitTimerRef.current = window.setTimeout(() => {
      onComplete();
    }, 1020);
  }, [onComplete]);

  // Track viewport size for curved SVG exit path
  useEffect(() => {
    const updateSize = () => {
      setDimension({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  // Step sequencer
  useEffect(() => {
    if (exiting || doneRef.current) return undefined;
    const currentStep = STEPS[index];
    const isLast = index === STEPS.length - 1;

    const timer = window.setTimeout(() => {
      if (isLast) {
        finish();
      } else {
        setIndex((prev) => prev + 1);
      }
    }, currentStep.duration);

    return () => window.clearTimeout(timer);
  }, [index, exiting, finish]);

  // Keyboard skip + cleanup exit timer
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        finish();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
      }
    };
  }, [finish]);

  const current = STEPS[index];
  const pct = Math.round(((index + 1) / STEPS.length) * 100);
  const w = dimension.width;
  const h = dimension.height;
  const curveDepth = Math.min(300, Math.max(120, h * 0.34));

  const initialPath = `M0 0 L${w} 0 L${w} ${h} Q${w / 2} ${h + curveDepth} 0 ${h} L0 0`;
  const targetPath = `M0 0 L${w} 0 L${w} ${h} Q${w / 2} ${h} 0 ${h} L0 0`;

  return (
    <motion.div
      className={styles.introduction}
      initial={{ y: '0vh' }}
      animate={{ y: exiting ? '-105vh' : '0vh' }}
      transition={{ duration: 0.8, ease: CURTAIN_EASE, delay: 0.2 }}
      onClick={finish}
      role="button"
      tabIndex={0}
      aria-label="Skip introduction animation"
      title="Click anywhere to skip"
    >
      {/* Ambient Layers */}
      <div className={styles.ambientGlow} aria-hidden="true" />
      <div className={styles.gridOverlay} aria-hidden="true" />
      <div className={styles.ambientVignette} aria-hidden="true" />

      {/* Curved SVG Exit Skirt */}
      {w > 0 && h > 0 && (
        <svg className={styles.curveSvg} aria-hidden="true">
          <motion.path
            fill="#000000"
            initial={{ d: initialPath }}
            animate={{ d: exiting ? targetPath : initialPath }}
            transition={{ duration: 0.7, ease: CURTAIN_EASE, delay: 0.15 }}
          />
        </svg>
      )}

      {/* Main Content */}
      <motion.div
        className={styles.content}
        animate={{ opacity: exiting ? 0 : 1 }}
        transition={{ duration: 0.26, ease: TEXT_EASE }}
      >
        <div className={styles.topBar}>
          <div className={styles.identity}>
            <span className={styles.statusDot} aria-hidden="true" />
            <span className={styles.nameDesktop}>PRATYUSH KUMAR PANDEY</span>
            <span className={styles.nameMobile}>PRATYUSH PANDEY</span>
          </div>
          <span className={styles.sysTag}>SYS.INIT // EDITION 2026</span>
        </div>

        <div className={styles.centerStage}>
          <div className={styles.tagPill}>
            <span className={styles.tagDot} aria-hidden="true" />
            <motion.span
              key={`tag-${index}`}
              className={styles.tagText}
              initial={index === 0 ? { opacity: 1, y: 0 } : { opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.14, ease: TEXT_EASE }}
            >
              {current.tag}
            </motion.span>
          </div>

          <div className={styles.wordWrapper}>
            <span className={styles.wordBullet} aria-hidden="true" />
            <motion.span
              key={`word-${index}`}
              className={styles.word}
              initial={index === 0 ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.16, ease: TEXT_EASE }}
            >
              {current.word}
            </motion.span>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <div className={styles.progressTrack}>
            <motion.div
              className={styles.progressFill}
              initial={{ scaleX: 1 / STEPS.length }}
              animate={{ scaleX: pct / 100 }}
              transition={{ duration: 0.28, ease: TEXT_EASE }}
            />
          </div>

          <div className={styles.metaRow}>
            <div className={styles.metaLeft}>
              <span className={styles.initLabel}>INITIALIZING EXPERIENCE</span>
              <span className={styles.skipHint}>[ CLICK ANYWHERE TO SKIP ]</span>
            </div>
            <strong className={styles.counter}>
              {String(pct).padStart(3, '0')}
              <span>%</span>
            </strong>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

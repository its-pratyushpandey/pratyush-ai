'use client';

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, MotionStyle } from 'framer-motion';
import {
  FiArrowUp,
  FiArrowUpRight,
  FiCheck,
  FiCode,
  FiCopy,
  FiGithub,
  FiLinkedin,
  FiX,
} from 'react-icons/fi';
import { MOTION_EASE, scrollToChapter } from '@/motion/motionConfig';
import { PROFILE, ProjectItem } from '@/data/portfolio';
import styles from './CommandPalette.module.scss';

interface CommandPaletteProps {
  open: boolean;
  activeChapter?: string;
  onClose: () => void;
  onOpenProject?: (project: ProjectItem) => void;
}

const ORBIT_SECTIONS = [
  {
    id: 'about',
    code: '01',
    label: 'About',
    preview: 'AI Engineer · B.Tech CSE @ KLEF · Vijayawada',
    arcOffset: 0,
  },
  {
    id: 'skills',
    code: '02',
    label: 'Skills',
    preview: 'Next.js, Spring Boot, LLMs, RAG, Docker & Cloud',
    arcOffset: 10,
  },
  {
    id: 'work',
    code: '03',
    label: 'Work',
    preview: 'Cogniview, NextHire, CodeSync & AI Systems',
    arcOffset: 18,
  },
  {
    id: 'journey',
    code: '04',
    label: 'Journey',
    preview: 'Calibo AI, EtharaAI, Adobe & National Hackathons',
    arcOffset: 18,
  },
  {
    id: 'credentials',
    code: '05',
    label: 'Credentials',
    preview: '15+ Verified Cloud, API, Database & Industry Badges',
    arcOffset: 10,
  },
  {
    id: 'contact',
    code: '06',
    label: 'Contact',
    preview: 'Direct Email, Résumé PDF & Collaboration Inquiry',
    arcOffset: 0,
  },
] as const;

export default function CommandPalette({
  open,
  activeChapter = 'about',
  onClose,
}: CommandPaletteProps) {
  const [mounted, setMounted] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number>(2);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Sync highlighted pill to active chapter when opened
  useEffect(() => {
    if (!open) return undefined;
    const matchIdx = ORBIT_SECTIONS.findIndex((s) => s.id === activeChapter);
    setHoveredIdx(matchIdx >= 0 ? matchIdx : 0);
    document.body.classList.add('is-locked');
    return () => {
      document.body.classList.remove('is-locked');
    };
  }, [open, activeChapter]);

  // Keyboard navigation
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        setHoveredIdx((prev) => (prev + 1) % ORBIT_SECTIONS.length);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        setHoveredIdx((prev) => (prev - 1 + ORBIT_SECTIONS.length) % ORBIT_SECTIONS.length);
      } else if (e.key === 'Enter') {
        const target = ORBIT_SECTIONS[hoveredIdx];
        if (target) {
          e.preventDefault();
          onClose();
          window.setTimeout(() => scrollToChapter(target.id), 70);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, hoveredIdx, onClose]);

  const handleNavigate = (id: string) => {
    onClose();
    window.setTimeout(() => scrollToChapter(id), 70);
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  if (!mounted) return null;

  const activePreview = ORBIT_SECTIONS[hoveredIdx] ?? ORBIT_SECTIONS[0];

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className={styles.backdrop}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Orbit navigator"
        >
          <motion.div
            className={styles.dome}
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: -24, scale: 0.88 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.92 }}
            transition={{ duration: 0.36, ease: MOTION_EASE.editorial }}
          >
            {/* Internal ambient glow */}
            <div className={styles.domeGlow} aria-hidden="true" />

            {/* Curved SVG Rim Arc */}
            <svg
              className={styles.rimArc}
              viewBox="0 0 700 220"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="orbitArcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(129, 140, 248, 0)" />
                  <stop offset="28%" stopColor="rgba(129, 140, 248, 0.38)" />
                  <stop offset="50%" stopColor="rgba(128, 232, 224, 0.62)" />
                  <stop offset="72%" stopColor="rgba(129, 140, 248, 0.38)" />
                  <stop offset="100%" stopColor="rgba(129, 140, 248, 0)" />
                </linearGradient>
              </defs>
              <path
                d="M 18 18 Q 350 388 682 18"
                fill="none"
                stroke="url(#orbitArcGrad)"
                strokeWidth="1.5"
              />
            </svg>

            {/* Dome Header */}
            <div className={styles.headerRow}>
              <div className={styles.brandTag}>
                <span className={styles.orbitDot} aria-hidden="true" />
                <span>ORBIT // NAV</span>
              </div>

              <div className={styles.headerRight}>
                <span className={styles.shortcutHint}>
                  <kbd>⌘K</kbd> · <kbd>ESC</kbd>
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  className={styles.closeBtn}
                  aria-label="Close orbit navigator"
                >
                  <FiX />
                </button>
              </div>
            </div>

            {/* Curved Arc Section Navigation */}
            <nav className={styles.arcNav} aria-label="Orbit chapter navigation">
              {ORBIT_SECTIONS.map((sec, idx) => {
                const isHovered = hoveredIdx === idx;
                const isCurrent = activeChapter === sec.id;
                return (
                  <motion.button
                    key={sec.id}
                    type="button"
                    className={`${styles.arcPill} ${isCurrent ? styles.arcPillCurrent : ''}`}
                    style={{ '--arc-offset': `${sec.arcOffset}px` } as MotionStyle}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.04 + idx * 0.025,
                      duration: 0.3,
                      ease: MOTION_EASE.editorial,
                    }}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onFocus={() => setHoveredIdx(idx)}
                    onClick={() => handleNavigate(sec.id)}
                  >
                    {isHovered && (
                      <motion.span
                        layoutId="arcPillHover"
                        className={styles.arcPillBg}
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        aria-hidden="true"
                      />
                    )}
                    <span className={styles.pillCode}>{sec.code}</span>
                    <span className={styles.pillLabel}>{sec.label}</span>
                  </motion.button>
                );
              })}
            </nav>

            {/* Live Preview Line */}
            <div className={styles.previewWrap}>
              <AnimatePresence mode="wait">
                <motion.p
                  key={activePreview.id}
                  className={styles.previewLine}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16, ease: MOTION_EASE.editorial }}
                >
                  <span className={styles.previewCode}>{activePreview.code}</span>
                  <span className={styles.previewSep}>·</span>
                  <span>{activePreview.preview}</span>
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Bottom Micro-Action Row */}
            <div className={styles.actionRow}>
              <div className={styles.quickActions}>
                <a
                  href={PROFILE.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.actionBtn}
                >
                  <span>Résumé</span>
                  <FiArrowUpRight aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`${styles.actionBtn} ${copied ? styles.actionBtnCopied : ''}`}
                >
                  {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
                  <span>{copied ? 'Copied!' : 'Copy Email'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleNavigate('hero')}
                  className={styles.actionBtn}
                >
                  <FiArrowUp aria-hidden="true" />
                  <span>Top</span>
                </button>
              </div>

              <div className={styles.socials}>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className={styles.socialBtn}
                >
                  <FiGithub aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className={styles.socialBtn}
                >
                  <FiLinkedin aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LeetCode"
                  className={styles.socialBtn}
                >
                  <FiCode aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FiArrowUp,
  FiArrowUpRight,
  FiCheck,
  FiCopy,
  FiGithub,
  FiLinkedin,
  FiX,
} from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';
import styles from './CommandDrawer.module.scss';

const EASE = [0.22, 1, 0.36, 1];

const NAV_SECTIONS = [
  {
    id: 'about',
    code: '01',
    label: 'About',
    desc: "KLEF CSE '27 · CGPA 8.62 · Background",
    arcClass: 'arc0',
  },
  {
    id: 'skills',
    code: '02',
    label: 'Skills',
    desc: 'LLMs, RAG, Python, Next.js & Spring Boot',
    arcClass: 'arc1',
  },
  {
    id: 'work',
    code: '03',
    label: 'Work',
    desc: 'Cogniview, NextHire, CodeSync & AI Systems',
    arcClass: 'arc2',
  },
  {
    id: 'experience',
    code: '04',
    label: 'Journey',
    desc: 'Calibo Runner-Up, EtharaAI, SIH & Adobe',
    arcClass: 'arc3',
  },
  {
    id: 'credentials',
    code: '05',
    label: 'Credentials',
    desc: '15+ Verified Cloud, AI & Language Certs',
    arcClass: 'arc4',
  },
  {
    id: 'contact',
    code: '06',
    label: 'Contact',
    desc: 'Direct Email, Links & Availability',
    arcClass: 'arc5',
  },
];

/**
 * Compact Horizontal Semi-Circle Arc Navigator (`ORBIT // NAV`).
 * Drops gently from top-center in a dark frosted half-dome profile with
 * shallow-arc section pills, live 1-line micro-preview, and compact actions.
 */
export default function CommandDrawer({
  open = false,
  onClose,
  onToggle,
  profile = {},
  activeId = 'home',
  enableShortcut = false,
}) {
  const [mounted, setMounted] = useState(false);
  const [hoveredId, setHoveredId] = useState(null);
  const [copied, setCopied] = useState(false);

  const email = profile.email || 'pratyush.me.ai@gmail.com';
  const resume = profile.resume || '/presume.pdf';
  const github = profile.github || 'https://github.com/its-pratyushpandey';
  const linkedin = profile.linkedin || 'https://www.linkedin.com/in/pratyush-pandey1/';
  const leetcode = profile.leetcode || 'https://leetcode.com/u/mNJTujizno3/';

  useEffect(() => {
    setMounted(true);
  }, []);

  // Global ⌘K / Ctrl+K shortcut toggle (enabled on NovaHero instance)
  useEffect(() => {
    if (!enableShortcut || typeof window === 'undefined') return undefined;
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onToggle?.();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [enableShortcut, onToggle]);

  // Escape to close & clean hover state
  useEffect(() => {
    if (!open) {
      setHoveredId(null);
      return undefined;
    }
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose?.();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const jumpTo = useCallback(
    (id) => {
      onClose?.();
      window.setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 70);
    },
    [onClose]
  );

  const copyEmail = useCallback(
    (e) => {
      e?.stopPropagation?.();
      if (navigator?.clipboard?.writeText) {
        navigator.clipboard.writeText(email).catch(() => {
          /* fallback handled below */
        });
      }
      try {
        const ta = document.createElement('textarea');
        ta.value = email;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      } catch (err) {
        /* noop */
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    },
    [email]
  );

  const previewSection =
    NAV_SECTIONS.find((s) => s.id === hoveredId) ||
    NAV_SECTIONS.find((s) => s.id === activeId) ||
    null;

  const arcOverlay = (
    <AnimatePresence>
      {open && (
        <motion.div
          className={styles.backdrop}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          onClick={() => onClose?.()}
          role="dialog"
          aria-modal="true"
          aria-label="Orbit navigator"
        >
          <motion.div
            className={styles.dome}
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: -24, scale: 0.88 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -18, scale: 0.92 }}
            transition={{ duration: 0.36, ease: EASE }}
          >
            {/* Subtle top nebula wash */}
            <div className={styles.domeGlow} aria-hidden="true" />

            {/* Delicate SVG semi-circle rim arc tracing the lower curve */}
            <svg
              className={styles.rimArc}
              viewBox="0 0 700 220"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M 18 18 Q 350 388 682 18"
                stroke="url(#orbitArcGrad)"
                strokeWidth="1"
                strokeOpacity="0.55"
              />
              <defs>
                <linearGradient id="orbitArcGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="rgba(129,140,248,0)" />
                  <stop offset="28%" stopColor="rgba(129,140,248,0.34)" />
                  <stop offset="50%" stopColor="rgba(128,232,224,0.5)" />
                  <stop offset="72%" stopColor="rgba(129,140,248,0.34)" />
                  <stop offset="100%" stopColor="rgba(129,140,248,0)" />
                </linearGradient>
              </defs>
            </svg>

            {/* Compact Top Bar */}
            <div className={styles.topRow}>
              <div className={styles.brand}>
                <span className={styles.mark}>PK</span>
                <span className={styles.metaLabel}>ORBIT // NAV</span>
              </div>

              <div className={styles.topRight}>
                <kbd className={styles.escKey}>ESC</kbd>
                <button
                  type="button"
                  className={styles.closeBtn}
                  onClick={() => onClose?.()}
                  aria-label="Close navigator"
                >
                  <FiX />
                </button>
              </div>
            </div>

            {/* 6 Horizontal Section Pills in a Shallow Semi-Circle Arc */}
            <nav
              className={styles.arcNav}
              aria-label="Quick section navigation"
              onMouseLeave={() => setHoveredId(null)}
            >
              {NAV_SECTIONS.map((sec, idx) => {
                const isActive = activeId === sec.id;
                const isHovered = hoveredId === sec.id;

                return (
                  <motion.button
                    key={sec.id}
                    type="button"
                    className={`${styles.arcPill} ${styles[sec.arcClass]} ${isActive ? styles.arcPillCurrent : ''}`}
                    onClick={() => jumpTo(sec.id)}
                    onMouseEnter={() => setHoveredId(sec.id)}
                    onFocus={() => setHoveredId(sec.id)}
                    onBlur={() => setHoveredId(null)}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28, delay: 0.04 + idx * 0.025, ease: EASE }}
                  >
                    {isHovered && (
                      <motion.span
                        layoutId="arcPillHover"
                        className={styles.arcPillHoverBg}
                        transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                        aria-hidden="true"
                      />
                    )}
                    <span className={styles.pillCode}>{sec.code}</span>
                    <span className={styles.pillLabel}>{sec.label}</span>
                  </motion.button>
                );
              })}
            </nav>

            {/* Live 1-line Contextual Preview */}
            <p className={styles.previewLine} aria-live="polite">
              {previewSection ? (
                <>
                  <span className={styles.previewCode}>{previewSection.code}</span>
                  <span className={styles.previewSep}>·</span>
                  <span>{previewSection.desc}</span>
                </>
              ) : (
                <span></span>
              )}
            </p>

            {/* Compact Nested Bottom Micro-Actions */}
            <div className={styles.actionRow}>
              <a
                href={resume}
                target="_blank"
                rel="noreferrer"
                className={styles.microChip}
                onClick={() => onClose?.()}
              >
                <span>Résumé</span>
                <FiArrowUpRight aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={copyEmail}
                className={`${styles.microChip} ${copied ? styles.microChipCopied : ''}`}
                data-copied={copied ? 'true' : 'false'}
              >
                {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
                <span>{copied ? 'Copied!' : 'Copy Email'}</span>
              </button>

              <button
                type="button"
                onClick={() => jumpTo('home')}
                className={styles.microChip}
              >
                <FiArrowUp aria-hidden="true" />
                <span>Top</span>
              </button>

              <span className={styles.chipDivider} aria-hidden="true" />

              <div className={styles.miniSocials}>
                <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub">
                  <FiGithub />
                </a>
                <a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <FiLinkedin />
                </a>
                <a href={leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode">
                  <SiLeetcode />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (!mounted) return null;
  return createPortal(arcOverlay, document.body);
}

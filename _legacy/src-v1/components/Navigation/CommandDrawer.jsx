'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FiArrowUp,
  FiArrowUpRight,
  FiCheck,
  FiCopy,
  FiCornerDownLeft,
  FiGithub,
  FiLayers,
  FiLinkedin,
  FiSearch,
  FiX,
} from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';
import { PROJECTS } from '../../data/portfolioData';
import styles from './CommandDrawer.module.scss';

const EASE = [0.22, 1, 0.36, 1];

const NAV_SECTIONS = [
  {
    id: 'about',
    code: '01',
    label: 'About',
    desc: "KLEF CSE '27 · CGPA 8.62 · Background",
    category: 'Navigate',
    arcClass: 'arc0',
  },
  {
    id: 'skills',
    code: '02',
    label: 'Skills',
    desc: 'LLMs, RAG, Python, Next.js & Spring Boot',
    category: 'Navigate',
    arcClass: 'arc1',
  },
  {
    id: 'work',
    code: '03',
    label: 'Work',
    desc: 'Cogniview, NextHire, CodeSync & AI Systems',
    category: 'Navigate',
    arcClass: 'arc2',
  },
  {
    id: 'experience',
    code: '04',
    label: 'Journey',
    desc: 'Calibo Runner-Up, EtharaAI, SIH & Adobe',
    category: 'Navigate',
    arcClass: 'arc3',
  },
  {
    id: 'credentials',
    code: '05',
    label: 'Credentials',
    desc: '15+ Verified Cloud, AI & Language Certs',
    category: 'Navigate',
    arcClass: 'arc4',
  },
  {
    id: 'contact',
    code: '06',
    label: 'Contact',
    desc: 'Direct Email, Links & Availability',
    category: 'Navigate',
    arcClass: 'arc5',
  },
];

export default function CommandDrawer({
  open = false,
  onClose,
  onToggle,
  profile = {},
  activeId = 'home',
  enableShortcut = false,
  onOpenCaseStudy,
}) {
  const [mounted, setMounted] = useState(false);
  const [hoveredId, setHoveredId] = useState(null);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef(null);

  const email = profile.email || 'pratyush.me.ai@gmail.com';
  const resume = profile.resume || '/presume.pdf';
  const github = profile.github || 'https://github.com/its-pratyushpandey';
  const linkedin = profile.linkedin || 'https://www.linkedin.com/in/pratyush-pandey1/';
  const leetcode = profile.leetcode || 'https://leetcode.com/u/mNJTujizno3/';

  useEffect(() => {
    setMounted(true);
  }, []);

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

  useEffect(() => {
    if (!open) {
      setHoveredId(null);
      setQuery('');
      setSelectedIndex(0);
      return undefined;
    }
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
    window.__pauseScroll?.(true);
    return () => {
      window.clearTimeout(timer);
      window.__pauseScroll?.(false);
    };
  }, [open]);

  const jumpTo = useCallback(
    (id) => {
      onClose?.();
      window.setTimeout(() => {
        if (typeof window.__scrollToSection === 'function') {
          window.__scrollToSection(id);
        } else {
          const el = document.getElementById(id);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 70);
    },
    [onClose]
  );

  const copyEmail = useCallback(
    (e) => {
      e?.stopPropagation?.();
      if (navigator?.clipboard?.writeText) {
        navigator.clipboard.writeText(email).catch(() => {});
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

  const searchItems = useMemo(() => {
    const sections = NAV_SECTIONS.map((s) => ({
      id: `sec-${s.id}`,
      code: s.code,
      label: s.label,
      desc: s.desc,
      category: 'Section',
      action: () => jumpTo(s.id),
    }));
    const projectEntries = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      code: p.number,
      label: p.name,
      desc: `${p.kicker} · Case Study`,
      category: 'Case Study',
      action: () => {
        onClose?.();
        window.setTimeout(() => {
          if (onOpenCaseStudy) onOpenCaseStudy(p);
          else jumpTo('work');
        }, 70);
      },
    }));
    const actions = [
      {
        id: 'act-copy-email',
        code: 'ACT',
        label: copied ? 'Email Copied!' : 'Copy Email Address',
        desc: email,
        category: 'Action',
        action: () => copyEmail(),
      },
      {
        id: 'act-resume',
        code: 'PDF',
        label: 'Download Résumé',
        desc: 'Opens latest PDF in a new tab',
        category: 'Action',
        action: () => {
          window.open(resume, '_blank', 'noopener,noreferrer');
          onClose?.();
        },
      },
      {
        id: 'act-top',
        code: 'TOP',
        label: 'Back to Hero',
        desc: 'Scroll smoothly to the top',
        category: 'Action',
        action: () => jumpTo('home'),
      },
    ];
    return [...sections, ...projectEntries, ...actions];
  }, [copied, copyEmail, email, jumpTo, onClose, onOpenCaseStudy, resume]);

  const filteredResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return searchItems;
    return searchItems.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [query, searchItems]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose?.();
      } else if (e.key === 'ArrowDown' && query.trim()) {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filteredResults.length ? (prev + 1) % filteredResults.length : 0
        );
      } else if (e.key === 'ArrowUp' && query.trim()) {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filteredResults.length
            ? (prev - 1 + filteredResults.length) % filteredResults.length
            : 0
        );
      } else if (e.key === 'Enter' && query.trim() && filteredResults[selectedIndex]) {
        e.preventDefault();
        filteredResults[selectedIndex].action();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose, query, filteredResults, selectedIndex]);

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
          transition={{ duration: 0.22 }}
          onClick={() => onClose?.()}
          role="dialog"
          aria-modal="true"
          aria-label="Orbit command navigator"
        >
          <motion.div
            className={styles.dome}
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: -24, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -18, scale: 0.94 }}
            transition={{ duration: 0.34, ease: EASE }}
          >
            <div className={styles.domeGlow} aria-hidden="true" />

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

            {/* Top Bar */}
            <div className={styles.topRow}>
              <div className={styles.brand}>
                <span className={styles.mark}>PK</span>
                <span className={styles.metaLabel}>ORBIT // COMMAND</span>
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

            {/* Instant Search Bar */}
            <div className={styles.searchWrap}>
              <FiSearch className={styles.searchIcon} aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a section, project case study, or action..."
                aria-label="Search sections, projects, and actions"
                className={styles.searchInput}
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className={styles.clearSearchBtn}
                  aria-label="Clear search"
                >
                  <FiX />
                </button>
              )}
            </div>

            {/* Live Search Results OR Arc Pills */}
            {query.trim() ? (
              <div className={styles.resultsList} role="listbox" aria-label="Search results">
                {filteredResults.length > 0 ? (
                  filteredResults.slice(0, 7).map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      role="option"
                      aria-selected={idx === selectedIndex}
                      className={`${styles.resultRow} ${idx === selectedIndex ? styles.resultRowActive : ''}`}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => item.action()}
                    >
                      <span className={styles.resultCode}>{item.code}</span>
                      <span className={styles.resultText}>
                        <strong>{item.label}</strong>
                        <small>{item.desc}</small>
                      </span>
                      <span className={styles.resultMeta}>
                        {item.category === 'Case Study' && <FiLayers aria-hidden="true" />}
                        <span>{item.category}</span>
                        <FiCornerDownLeft aria-hidden="true" />
                      </span>
                    </button>
                  ))
                ) : (
                  <p className={styles.noResults}>No matches for &ldquo;{query}&rdquo;.</p>
                )}
              </div>
            ) : (
              <>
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
                        className={`${styles.arcPill} ${styles[sec.arcClass]} ${
                          isActive ? styles.arcPillCurrent : ''
                        }`}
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

                <p className={styles.previewLine} aria-live="polite">
                  {previewSection ? (
                    <>
                      <span className={styles.previewCode}>{previewSection.code}</span>
                      <span className={styles.previewSep}>·</span>
                      <span>{previewSection.desc}</span>
                    </>
                  ) : (
                    <span>Type to search sections, projects &amp; actions</span>
                  )}
                </p>
              </>
            )}

            {/* Quick Bottom Micro-Actions */}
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

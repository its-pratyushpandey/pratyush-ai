'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FiArrowUp,
  FiArrowUpRight,
  FiCheck,
  FiCopy,
  FiCornerDownLeft,
  FiSearch,
  FiX,
} from 'react-icons/fi';
import { CHAPTERS, MOTION_EASE, scrollToChapter } from '@/motion/motionConfig';
import { PROFILE, PROJECTS, ProjectItem } from '@/data/portfolio';
import styles from './CommandPalette.module.scss';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpenProject: (project: ProjectItem) => void;
}

export default function CommandPalette({ open, onClose, onOpenProject }: CommandPaletteProps) {
  const [mounted, setMounted] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) {
      setQuery('');
      setActiveIdx(0);
      return undefined;
    }
    const t = window.setTimeout(() => inputRef.current?.focus(), 40);
    document.body.classList.add('is-locked');
    return () => {
      window.clearTimeout(t);
      document.body.classList.remove('is-locked');
    };
  }, [open]);

  const items = useMemo(() => {
    const ch = CHAPTERS.map((c) => ({
      id: `ch-${c.id}`,
      code: c.code,
      label: c.label,
      group: 'Chapter',
      desc: `Scroll to ${c.label} section`,
      run: () => {
        onClose();
        window.setTimeout(() => scrollToChapter(c.id), 60);
      },
    }));

    const projs = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      code: p.number,
      label: p.name,
      group: 'Case Study',
      desc: p.tagline,
      run: () => {
        onClose();
        window.setTimeout(() => onOpenProject(p), 60);
      },
    }));

    const acts = [
      {
        id: 'act-email',
        code: 'ACT',
        label: copied ? 'Email Copied!' : 'Copy Email Address',
        group: 'Action',
        desc: PROFILE.email,
        run: () => {
          navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1800);
        },
      },
      {
        id: 'act-resume',
        code: 'PDF',
        label: 'Download Résumé',
        group: 'Action',
        desc: 'Opens PDF in a new tab',
        run: () => {
          window.open(PROFILE.resume, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'act-top',
        code: 'TOP',
        label: 'Back to Top',
        group: 'Action',
        desc: 'Return to Chapter 01',
        run: () => {
          onClose();
          window.setTimeout(() => scrollToChapter('hero'), 60);
        },
      },
    ];

    return [...ch, ...projs, ...acts];
  }, [copied, onClose, onOpenProject]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (it) =>
        it.label.toLowerCase().includes(q) ||
        it.desc.toLowerCase().includes(q) ||
        it.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIdx((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[activeIdx]) {
        e.preventDefault();
        filtered[activeIdx].run();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose, filtered, activeIdx]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className={styles.backdrop}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            className={styles.panel}
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.26, ease: MOTION_EASE.editorial }}
          >
            <div className={styles.inputRow}>
              <FiSearch className={styles.searchIcon} aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search chapters, case studies, or actions..."
                aria-label="Search portfolio"
              />
              <button
                type="button"
                onClick={onClose}
                className={styles.closeBtn}
                aria-label="Close command palette"
              >
                <FiX />
              </button>
            </div>

            <div className={styles.list} role="listbox">
              {filtered.length ? (
                filtered.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    role="option"
                    aria-selected={idx === activeIdx}
                    className={`${styles.row} ${idx === activeIdx ? styles.rowActive : ''}`}
                    onMouseEnter={() => setActiveIdx(idx)}
                    onClick={item.run}
                  >
                    <span className={styles.code}>{item.code}</span>
                    <span className={styles.text}>
                      <strong>{item.label}</strong>
                      <small>{item.desc}</small>
                    </span>
                    <span className={styles.meta}>
                      {item.id === 'act-email' && copied ? (
                        <FiCheck aria-hidden="true" />
                      ) : item.id === 'act-email' ? (
                        <FiCopy aria-hidden="true" />
                      ) : item.id === 'act-top' ? (
                        <FiArrowUp aria-hidden="true" />
                      ) : item.id === 'act-resume' ? (
                        <FiArrowUpRight aria-hidden="true" />
                      ) : (
                        <FiCornerDownLeft aria-hidden="true" />
                      )}
                      <span>{item.group}</span>
                    </span>
                  </button>
                ))
              ) : (
                <p className={styles.empty}>No results for &ldquo;{query}&rdquo;</p>
              )}
            </div>

            <div className={styles.footer}>
              <span>↑↓ Navigate</span>
              <span>↵ Select</span>
              <span>Esc Close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

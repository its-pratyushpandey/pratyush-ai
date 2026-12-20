'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import CommandDrawer from './CommandDrawer';
import styles from './AdaptiveDock.module.scss';

const EASE = [0.22, 1, 0.36, 1];

const SECTIONS = [
  { id: 'about', label: 'About', code: '01' },
  { id: 'skills', label: 'Skills', code: '02' },
  { id: 'work', label: 'Work', code: '03' },
  { id: 'experience', label: 'Journey', code: '04' },
  { id: 'credentials', label: 'Credentials', code: '05' },
  { id: 'contact', label: 'Contact', code: '06' },
];

export default function AdaptiveDock({ profile = {} }) {
  const [showDock, setShowDock] = useState(false);
  const [activeId, setActiveId] = useState('about');
  const [isDark, setIsDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const email = profile.email || 'pratyush.me.ai@gmail.com';

  // Show dock only after scrolling past the hero (#home)
  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return undefined;
    const homeEl = document.getElementById('home');
    if (!homeEl) return undefined;

    const heroObserver = new IntersectionObserver(
      ([entry]) => {
        setShowDock(!entry.isIntersecting);
      },
      { threshold: 0.14 }
    );
    heroObserver.observe(homeEl);
    return () => heroObserver.disconnect();
  }, []);

  // Track active section cleanly via IntersectionObserver
  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return undefined;
    const elements = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean);
    if (!elements.length) return undefined;

    const secObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: '-38% 0px -48% 0px', threshold: 0 }
    );
    elements.forEach((el) => secObserver.observe(el));
    return () => secObserver.disconnect();
  }, []);

  // Sync light/dark polarity with [data-snap-theme]
  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    const snapZone = document.querySelector('[data-snap-theme]');
    if (!snapZone) return undefined;

    const sync = () => {
      const theme = snapZone.getAttribute('data-snap-theme') || 'hero';
      setIsDark(theme === 'work' || theme === 'hero');
    };
    sync();

    const mo = new MutationObserver(sync);
    mo.observe(snapZone, { attributes: true, attributeFilter: ['data-snap-theme'] });
    return () => mo.disconnect();
  }, []);

  const scrollTo = useCallback((e, id) => {
    e?.preventDefault?.();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const activeSection = SECTIONS.find((s) => s.id === activeId) || SECTIONS[0];

  return (
    <>
      <AnimatePresence>
        {showDock && (
          <motion.header
            className={`${styles.dockWrap} ${isDark ? styles.dark : styles.light}`}
            initial={{ y: -72, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -72, opacity: 0 }}
            transition={{ duration: 0.42, ease: EASE }}
            aria-label="Floating section navigation"
          >
            <div className={styles.dock}>
              <a
                href="#home"
                onClick={(e) => scrollTo(e, 'home')}
                className={styles.dockBrand}
                aria-label="Back to top"
              >
                <span className={styles.dockMark}>PK</span>
              </a>

              <nav className={styles.dockLinks} aria-label="Sections">
                {SECTIONS.map((sec) => {
                  const active = activeId === sec.id;
                  return (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      onClick={(e) => scrollTo(e, sec.id)}
                      className={`${styles.dockLink} ${active ? styles.dockLinkActive : ''}`}
                    >
                      {active && (
                        <motion.span
                          layoutId="adaptiveDockActive"
                          className={styles.dockActivePill}
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        />
                      )}
                      <span className={styles.dockLinkText}>{sec.label}</span>
                    </a>
                  );
                })}
              </nav>

              <span className={styles.mobileSectionBadge}>
                {activeSection.code} / {activeSection.label.toUpperCase()}
              </span>

              <div className={styles.dockRight}>
                <a
                  href={`mailto:${email}`}
                  className={styles.dockTalk}
                  data-cursor="arrow"
                >
                  Let&apos;s talk
                </a>
                <button
                  type="button"
                  className={styles.dockMenuBtn}
                  onClick={() => setMenuOpen(true)}
                  aria-label="Open command navigator"
                  aria-expanded={menuOpen}
                >
                  <span className={styles.nodeGrid} aria-hidden="true">
                    <i className={styles.nodeA} />
                    <i className={styles.nodeB} />
                    <i className={styles.nodeC} />
                    <i className={styles.nodeD} />
                  </span>
                </button>
              </div>
            </div>
          </motion.header>
        )}
      </AnimatePresence>

      <CommandDrawer
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        profile={profile}
        activeId={activeId}
      />
    </>
  );
}

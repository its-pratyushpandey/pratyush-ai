'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiSearch } from 'react-icons/fi';
import CommandDrawer from './CommandDrawer';
import RollingText from '../Motion/RollingText';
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

export default function AdaptiveDock({ profile = {}, onOpenCaseStudy }) {
  const [pastHero, setPastHero] = useState(false);
  const [isHiddenByScroll, setIsHiddenByScroll] = useState(false);
  const [activeId, setActiveId] = useState('about');
  const [isDark, setIsDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastScrollYRef = useRef(0);

  const email = profile.email || 'pratyush.me.ai@gmail.com';

  // Show dock only after scrolling past the hero (#home)
  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return undefined;
    const homeEl = document.getElementById('home');
    if (!homeEl) return undefined;

    const heroObserver = new IntersectionObserver(
      ([entry]) => {
        const outside = !entry.isIntersecting;
        setPastHero(outside);
        if (!outside) setIsHiddenByScroll(false);
      },
      { threshold: 0.14 }
    );
    heroObserver.observe(homeEl);
    return () => heroObserver.disconnect();
  }, []);

  // Scroll-direction hysteresis: hide on scroll-down so dock never overlaps headers; reveal on scroll-up
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    lastScrollYRef.current = window.scrollY;
    let rafId = 0;

    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const y = window.scrollY;
        const delta = y - lastScrollYRef.current;

        if (y < 140) {
          setIsHiddenByScroll(false);
        } else if (delta > 12) {
          setIsHiddenByScroll(true);
        } else if (delta < -10) {
          setIsHiddenByScroll(false);
        }
        lastScrollYRef.current = y;
      });
    };

    const onPointerNearTop = (e) => {
      if (e.pointerType === 'touch') return;
      if (e.clientY <= 52 && pastHero) {
        setIsHiddenByScroll(false);
      }
    };

    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setMenuOpen((prev) => !prev);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerNearTop, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerNearTop);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [pastHero]);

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
      setIsDark(theme === 'work' || theme === 'hero' || theme === 'contact');
    };
    sync();

    const mo = new MutationObserver(sync);
    mo.observe(snapZone, { attributes: true, attributeFilter: ['data-snap-theme'] });
    return () => mo.disconnect();
  }, []);

  const scrollTo = useCallback((e, id) => {
    e?.preventDefault?.();
    if (typeof window !== 'undefined' && typeof window.__scrollToSection === 'function') {
      window.__scrollToSection(id);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const activeSection = SECTIONS.find((s) => s.id === activeId) || SECTIONS[0];
  const visible = pastHero && (!isHiddenByScroll || menuOpen);

  return (
    <>
      <AnimatePresence>
        {visible && (
          <motion.header
            className={`${styles.dockWrap} ${isDark ? styles.dark : styles.light}`}
            initial={{ y: -88, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -88, opacity: 0 }}
            transition={{ duration: 0.34, ease: EASE }}
            onFocusCapture={() => setIsHiddenByScroll(false)}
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
                      <span className={styles.dockLinkText}>
                        <RollingText>{sec.label}</RollingText>
                      </span>
                    </a>
                  );
                })}
              </nav>

              <span className={styles.mobileSectionBadge}>
                {activeSection.code} / {activeSection.label.toUpperCase()}
              </span>

              <div className={styles.dockRight}>
                <button
                  type="button"
                  className={styles.dockCmdBtn}
                  onClick={() => setMenuOpen(true)}
                  aria-label="Open command search (Cmd+K)"
                  title="Search & jump (⌘K)"
                >
                  <FiSearch aria-hidden="true" />
                  <kbd>⌘K</kbd>
                </button>
                <a
                  href={`mailto:${email}`}
                  className={styles.dockTalk}
                  data-cursor="arrow"
                >
                  <RollingText>Let&apos;s talk</RollingText>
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
        onOpenCaseStudy={onOpenCaseStudy}
      />
    </>
  );
}

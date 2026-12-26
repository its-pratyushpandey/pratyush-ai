'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiArrowUpRight, FiMenu, FiX } from 'react-icons/fi';
import { CHAPTERS, MOTION_EASE, scrollToChapter } from '@/motion/motionConfig';
import RollingText from '@/motion/RollingText';
import { PROFILE } from '@/data/portfolio';
import styles from './HeaderNav.module.scss';

interface HeaderNavProps {
  activeChapter: string;
  theme: 'light' | 'dark';
  paletteOpen?: boolean;
  onOpenPalette: () => void;
}

export default React.memo(function HeaderNav({
  activeChapter,
  theme,
  paletteOpen = false,
  onOpenPalette,
}: HeaderNavProps) {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const lastYRef = useRef(0);
  const scrolledRef = useRef(false);
  const hiddenRef = useRef(false);

  useEffect(() => {
    lastYRef.current = window.scrollY;
    let raf = 0;

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY;
        const delta = y - lastYRef.current;

        const nextScrolled = y > 32;
        if (nextScrolled !== scrolledRef.current) {
          scrolledRef.current = nextScrolled;
          setScrolled(nextScrolled);
        }

        let nextHidden = hiddenRef.current;
        if (y < 120) {
          nextHidden = false;
        } else if (delta > 12) {
          nextHidden = true;
        } else if (delta < -8) {
          nextHidden = false;
        }
        if (nextHidden !== hiddenRef.current) {
          hiddenRef.current = nextHidden;
          setHidden(nextHidden);
        }

        lastYRef.current = y;
      });
    };

    const onTopHover = (e: PointerEvent) => {
      if (!hiddenRef.current) return;
      if (e.pointerType !== 'touch' && e.clientY <= 48) {
        hiddenRef.current = false;
        setHidden(false);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onTopHover, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onTopHover);
    };
  }, []);

  useEffect(() => {
    if (!drawerOpen) return undefined;
    document.body.classList.add('is-locked');
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('is-locked');
      window.removeEventListener('keydown', onKey);
    };
  }, [drawerOpen]);

  const navItems = CHAPTERS.filter((c) => c.id !== 'hero');

  const handleJump = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setDrawerOpen(false);
    scrollToChapter(id);
  };

  return (
    <>
      <header
        className={`${styles.header} ${theme === 'dark' ? styles.dark : styles.light} ${
          scrolled ? styles.scrolled : ''
        } ${hidden && !drawerOpen && !paletteOpen ? styles.hidden : ''}`}
      >
        <div className={styles.inner}>
          <a
            href="#hero"
            onClick={(e) => handleJump(e, 'hero')}
            className={styles.brand}
            aria-label="Pratyush Pandey — back to top"
          >
            <span className={styles.monogram}>PK.</span>
            <span className={styles.brandMeta}>
              <strong>Pratyush</strong>
              <em>Edition &apos;26</em>
            </span>
          </a>

          <nav className={styles.nav} aria-label="Primary chapters">
            {navItems.map((ch) => {
              const active = activeChapter === ch.id;
              return (
                <a
                  key={ch.id}
                  href={`#${ch.id}`}
                  onClick={(e) => handleJump(e, ch.id)}
                  className={`${styles.navLink} ${active ? styles.active : ''}`}
                >
                  <RollingText italicHover>{ch.label}</RollingText>
                </a>
              );
            })}
          </nav>

          <div className={styles.actions}>
            <a
              href={PROFILE.resume}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.resumeLink}
              data-cursor="arrow"
            >
              <RollingText>Résumé</RollingText>
              <FiArrowUpRight aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onOpenPalette}
              className={`${styles.orbitBtn} ${paletteOpen ? styles.orbitBtnOpen : ''}`}
              aria-label="Open command navigator"
              aria-expanded={paletteOpen}
              title="Open Orbit Navigator (⌘K)"
            >
              <span className={styles.nodeGrid} aria-hidden="true">
                <i className={styles.nodeA} />
                <i className={styles.nodeB} />
                <i className={styles.nodeC} />
                <i className={styles.nodeD} />
              </span>
            </button>

            <button
              type="button"
              className={styles.menuBtn}
              onClick={() => setDrawerOpen((v) => !v)}
              aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={drawerOpen}
            >
              {drawerOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Editorial Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            className={styles.mobileDrawer}
            initial={{ opacity: 0, y: '-6%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-4%' }}
            transition={{ duration: 0.34, ease: MOTION_EASE.editorial }}
            role="dialog"
            aria-modal="true"
            aria-label="Chapter navigation"
          >
            <div className={styles.drawerTop}>
              <span className={styles.drawerLabel}>INDEX // 01–07</span>
              <button
                type="button"
                className={styles.drawerClose}
                onClick={() => setDrawerOpen(false)}
                aria-label="Close menu"
              >
                <FiX />
              </button>
            </div>

            <nav className={styles.drawerLinks} aria-label="Mobile chapters">
              {CHAPTERS.map((ch, idx) => (
                <motion.a
                  key={ch.id}
                  href={`#${ch.id}`}
                  onClick={(e) => handleJump(e, ch.id)}
                  className={`${styles.drawerLink} ${
                    activeChapter === ch.id ? styles.drawerLinkActive : ''
                  }`}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.04 + idx * 0.04,
                    duration: 0.32,
                    ease: MOTION_EASE.editorial,
                  }}
                >
                  <span className={styles.drawerCode}>{ch.code}</span>
                  <span className={styles.drawerTitle}>{ch.label}</span>
                  <FiArrowUpRight aria-hidden="true" />
                </motion.a>
              ))}
            </nav>

            <div className={styles.drawerFooter}>
              <a
                href={PROFILE.resume}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.drawerCta}
              >
                Download Résumé <FiArrowUpRight aria-hidden="true" />
              </a>
              <a href={`mailto:${PROFILE.email}`} className={styles.drawerEmail}>
                {PROFILE.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
});

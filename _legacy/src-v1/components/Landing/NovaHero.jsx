'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import {
  FiArrowUpRight,
  FiCheck,
  FiCopy,
  FiDownload,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiSearch,
} from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';
import Magnetic from '../../common/Magnetic';
import RollingText from '../Motion/RollingText';
import CommandDrawer from '../Navigation/CommandDrawer';
import NeuralFieldCanvas from './NeuralFieldCanvas';
import NeuralOrbCanvas from './NeuralOrbCanvas';
import styles from './NovaHero.module.scss';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const EASE = [0.22, 1, 0.36, 1];
const MODE_DURATION_MS = 3800;

const NAV_LINKS = [
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Work', id: 'work' },
  { label: 'Experience', id: 'experience' },
  { label: 'Credentials', id: 'credentials' },
  { label: 'Contact', id: 'contact' },
];

const FOCUS_MODES = [
  {
    index: '01',
    code: 'APPLIED AI',
    label: 'Building Production RAG & Multi-Agent AI',
    hex: '#818cf8',
  },
  {
    index: '02',
    code: 'FULL-STACK',
    label: 'Architecting High-Throughput Full-Stack Systems',
    hex: '#80e8e0',
  },
  {
    index: '03',
    code: 'INTERFACES',
    label: 'Crafting Fast, Tactile Web Interfaces',
    hex: '#55abf5',
  },
];

const TELEMETRY_ITEMS = [
  "CGPA 8.62 · KLEF '27",
  '1,200+ GitHub',
  '15+ Certifications',
  'Calibo AI Runner-Up',
];

const FIRST_CHARS = Array.from('Pratyush');
const LAST_CHARS = Array.from('Pandey');

/** Isolated 1-second IST clock so ticks never re-render the Hero or canvases. */
const HeroLiveClock = React.memo(function HeroLiveClock({ paused = false }) {
  const [clock, setClock] = useState('');

  useEffect(() => {
    const update = () => {
      try {
        setClock(
          new Date().toLocaleTimeString('en-GB', {
            timeZone: 'Asia/Kolkata',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
          })
        );
      } catch (e) {
        setClock('');
      }
    };
    update();
    if (paused) return undefined;
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <span className={styles.clock} suppressHydrationWarning>
      {clock || '--:--:--'} <em>IST</em>
    </span>
  );
});

export default function NovaHero({ profile = {}, isLoading = false, heroSectionRef, onOpenCaseStudy }) {
  const sectionRef = useRef(null);
  const backdropRef = useRef(null);
  const copyColRef = useRef(null);
  const orbColRef = useRef(null);
  const bottomRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0, rawX: -1, rawY: -1 });
  const ripplesRef = useRef([]);
  const pulseSignalRef = useRef(0);

  const [reducedMotion, setReducedMotion] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [hoveredNav, setHoveredNav] = useState(null);
  const [activeMode, setActiveMode] = useState(0);
  const [modePaused, setModePaused] = useState(false);

  const ready = !isLoading;
  const email = profile.email || 'pratyush.me.ai@gmail.com';
  const resume = profile.resume || '/presume.pdf';
  const github = profile.github || 'https://github.com/its-pratyushpandey';
  const linkedin = profile.linkedin || 'https://www.linkedin.com/in/pratyush-pandey1/';
  const leetcode = profile.leetcode || 'https://leetcode.com/u/mNJTujizno3/';
  const currentMode = FOCUS_MODES[activeMode];

  const setRefs = useCallback(
    (el) => {
      sectionRef.current = el;
      if (!heroSectionRef) return;
      if (typeof heroSectionRef === 'function') heroSectionRef(el);
      else heroSectionRef.current = el;
    },
    [heroSectionRef]
  );

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  /* Auto-cycle domain modes cleanly while visible & unhovered */
  useEffect(() => {
    if (!isInView || reducedMotion || modePaused || !ready) return undefined;
    const id = window.setInterval(() => {
      setActiveMode((prev) => {
        pulseSignalRef.current += 1;
        return (prev + 1) % FOCUS_MODES.length;
      });
    }, MODE_DURATION_MS);
    return () => window.clearInterval(id);
  }, [isInView, reducedMotion, modePaused, ready]);

  const handleSelectMode = useCallback((index) => {
    setActiveMode(index);
    pulseSignalRef.current += 1;
  }, []);

  /* Pause canvases, clock & mode auto-cycle when hero scrolls offscreen */
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.04 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* Smooth pointer tracking shared across particle field, 3D globe, and spotlight */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return undefined;
    if (window.matchMedia('(pointer: coarse)').matches) return undefined;

    let raf = 0;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;

    const tick = () => {
      cx += (tx - cx) * 0.085;
      cy += (ty - cy) * 0.085;
      pointerRef.current.x = cx;
      pointerRef.current.y = cy;
      if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    const onMove = (e) => {
      const rect = section.getBoundingClientRect();
      const rawX = e.clientX - rect.left;
      const rawY = e.clientY - rect.top;
      const x = rawX / rect.width;
      const y = rawY / rect.height;
      tx = x * 2 - 1;
      ty = y * 2 - 1;
      pointerRef.current.rawX = rawX;
      pointerRef.current.rawY = rawY;
      section.style.setProperty('--mx', `${(x * 100).toFixed(2)}%`);
      section.style.setProperty('--my', `${(y * 100).toFixed(2)}%`);
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onLeave = () => {
      tx = 0;
      ty = 0;
      pointerRef.current.rawX = -1;
      pointerRef.current.rawY = -1;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    section.addEventListener('pointermove', onMove, { passive: true });
    section.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      section.removeEventListener('pointermove', onMove);
      section.removeEventListener('pointerleave', onLeave);
    };
  }, [reducedMotion]);

  /* GSAP ScrollTrigger depth choreography into 01 / ABOUT ME */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          desktop: '(min-width: 901px)',
          mobile: '(max-width: 900px)',
        },
        (context) => {
          const { desktop } = context.conditions;
          const tl = gsap.timeline({
            defaults: { ease: 'none', force3D: true },
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: desktop ? 'bottom 28%' : 'bottom 42%',
              scrub: true,
              invalidateOnRefresh: true,
            },
          });

          if (copyColRef.current) {
            tl.to(copyColRef.current, { y: desktop ? -54 : -26, opacity: 0.25 }, 0);
          }
          if (orbColRef.current) {
            tl.to(
              orbColRef.current,
              { y: desktop ? -78 : -30, scale: desktop ? 0.88 : 0.92, opacity: 0.28 },
              0
            );
          }
          if (bottomRef.current) {
            tl.to(bottomRef.current, { opacity: 0, y: 16 }, 0);
          }
          if (backdropRef.current) {
            gsap.fromTo(
              backdropRef.current,
              { opacity: 1 },
              {
                opacity: 0,
                ease: 'none',
                scrollTrigger: {
                  trigger: section,
                  start: 'bottom 94%',
                  end: 'bottom 56%',
                  scrub: true,
                  invalidateOnRefresh: true,
                },
              }
            );
          }
        }
      );
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleHeroClick = useCallback(
    (e) => {
      if (reducedMotion) return;
      if (e.target.closest('a, button, [role="dialog"], canvas')) return;
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      ripplesRef.current.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        t: performance.now(),
      });
      if (ripplesRef.current.length > 4) ripplesRef.current.shift();
    },
    [reducedMotion]
  );

  const scrollTo = useCallback((e, id) => {
    e?.preventDefault?.();
    setMenuOpen(false);
    if (typeof window !== 'undefined' && typeof window.__scrollToSection === 'function') {
      window.__scrollToSection(id);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = email;
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } catch (err) {
        /* noop */
      }
      document.body.removeChild(ta);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }, [email]);

  return (
    <section
      id="home"
      ref={setRefs}
      className={styles.hero}
      style={{ '--mode-accent': currentMode.hex }}
      onClick={handleHeroClick}
      aria-label="Introduction — Pratyush Kumar Pandey"
    >
      {/* Full-bleed Obsidian Backdrop + Fiber-Optic Constellation Field */}
      <div ref={backdropRef} className={styles.backdrop} aria-hidden="true">
        <div className={styles.orbTop} />
        <div className={styles.orbRight} />
        <div className={styles.orbBottom} />
        <div className={styles.grid} />
        <div className={styles.spotlight} />
        <NeuralFieldCanvas
          pointerRef={pointerRef}
          ripplesRef={ripplesRef}
          paused={!isInView}
          reducedMotion={reducedMotion}
          className={styles.fieldCanvas}
        />
      </div>

      {/* Minimalist Top Navigation Bar with Sliding-Pill Glass Capsule */}
      <motion.header
        className={styles.nav}
        initial={{ opacity: 0, y: -16 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: -16 }}
        transition={{ duration: 0.72, delay: 0.06, ease: EASE }}
      >
        <a href="#home" className={styles.brand} onClick={(e) => scrollTo(e, 'home')}>
          <span className={styles.brandMark}>PK</span>
          <span className={styles.brandText}>
            <strong>Pratyush Pandey</strong>
            <em>AI · Full-Stack</em>
          </span>
        </a>

        <div className={styles.navRight}>
          <nav
            className={styles.navCapsule}
            aria-label="Main navigation"
            onMouseLeave={() => setHoveredNav(null)}
          >
            {NAV_LINKS.map((item) => {
              const isActive = hoveredNav === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => scrollTo(e, item.id)}
                  onMouseEnter={() => setHoveredNav(item.id)}
                  onFocus={() => setHoveredNav(item.id)}
                  onBlur={() => setHoveredNav(null)}
                  className={`${styles.navLink} ${isActive ? styles.navLinkHovered : ''}`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="heroNavHoverPill"
                      className={styles.navHoverPill}
                      transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                      aria-hidden="true"
                    />
                  )}
                  <span className={styles.navLinkLabel}>
                    <RollingText>{item.label}</RollingText>
                  </span>
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className={styles.navCmd}
            aria-label="Open command search (Cmd+K)"
            title="Search & jump (⌘K)"
          >
            <FiSearch aria-hidden="true" />
            <kbd>⌘K</kbd>
          </button>

          <a
            href={resume}
            target="_blank"
            rel="noreferrer"
            className={styles.navResume}
            data-cursor="arrow"
          >
            <RollingText>Resume</RollingText> <FiArrowUpRight />
          </a>

          <a href={`mailto:${email}`} className={styles.navTalk} data-cursor="arrow">
            <RollingText>Let&apos;s talk</RollingText>
          </a>

          <button
            type="button"
            className={styles.menuBtn}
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
      </motion.header>

      {/* Main Asymmetric Editorial Split Stage */}
      <div className={styles.stage}>
        {/* Left Editorial Column */}
        <div ref={copyColRef} className={styles.copyCol}>
          <motion.div
            className={styles.eyebrowRow}
            initial={{ opacity: 0, y: 14 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.65, delay: 0.14, ease: EASE }}
          >
            <span className={styles.statusChip}>
              <span className={styles.statusDot} aria-hidden="true" />
              Available for 2026–27
            </span>
            <span className={styles.disciplineTag}>
              AI Engineer · Full-Stack Architect
            </span>
          </motion.div>

          {/* Kinetic Per-Letter Display Name */}
          <h1 className={styles.headline} aria-label="Pratyush Kumar Pandey">
            <span className={styles.lineMask} aria-hidden="true">
              <span className={styles.lineFirst}>
                {FIRST_CHARS.map((ch, idx) => (
                  <motion.span
                    key={`f-${idx}`}
                    className={styles.char}
                    initial={{ y: '112%', opacity: 0 }}
                    animate={ready ? { y: '0%', opacity: 1 } : { y: '112%', opacity: 0 }}
                    transition={{
                      duration: 0.72,
                      delay: 0.2 + idx * 0.03,
                      ease: EASE,
                    }}
                  >
                    {ch}
                  </motion.span>
                ))}
              </span>
            </span>
            <span className={styles.lineMask} aria-hidden="true">
              <motion.span
                className={styles.lineSecond}
                initial={{ y: '108%', opacity: 0 }}
                animate={ready ? { y: '0%', opacity: 1 } : { y: '108%', opacity: 0 }}
                transition={{ duration: 0.82, delay: 0.36, ease: EASE }}
              >
                <span className={styles.surname}>
                  {LAST_CHARS.map((ch, idx) => (
                    <span key={`l-${idx}`} className={styles.surnameChar}>
                      {ch}
                    </span>
                  ))}
                </span>
                <span className={styles.period}>.</span>
              </motion.span>
            </span>
          </h1>

          {/* Synchronized Interactive Domain Mode Switcher + Progress Hairline */}
          <motion.div
            className={styles.roleDeck}
            initial={{ opacity: 0, y: 14 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.65, delay: 0.48, ease: EASE }}
            onMouseEnter={() => setModePaused(true)}
            onMouseLeave={() => setModePaused(false)}
          >
            <div className={styles.roleTopRow}>
              <div className={styles.roleIndexBtns} role="tablist" aria-label="Focus area">
                {FOCUS_MODES.map((mode, idx) => {
                  const selected = idx === activeMode;
                  return (
                    <button
                      key={mode.index}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => handleSelectMode(idx)}
                      className={`${styles.roleIndexBtn} ${selected ? styles.roleIndexBtnActive : ''}`}
                    >
                      {mode.index}
                    </button>
                  );
                })}
              </div>

              <div className={styles.roleViewport} aria-live="polite">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={currentMode.index}
                    className={styles.roleLine}
                    style={{ color: currentMode.hex }}
                    initial={reducedMotion ? { opacity: 1 } : { y: '100%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    exit={reducedMotion ? { opacity: 0 } : { y: '-100%', opacity: 0 }}
                    transition={{ duration: 0.44, ease: EASE }}
                  >
                    {currentMode.label}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            <div className={styles.roleProgressTrack} aria-hidden="true">
              {!reducedMotion && (
                <span
                  key={activeMode}
                  className={`${styles.roleProgressFill} ${modePaused || !isInView ? styles.roleProgressPaused : ''}`}
                  style={{
                    background: `linear-gradient(90deg, ${currentMode.hex}, rgba(248, 250, 252, 0.9))`,
                  }}
                />
              )}
            </div>
          </motion.div>

          <motion.p
            className={styles.manifesto}
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.72, delay: 0.56, ease: EASE }}
          >
            B.Tech CSE undergraduate engineering{' '}
            <span className={styles.emPhrase}>scalable LLM pipelines</span>,{' '}
            <span className={styles.emPhrase}>full&#8209;stack cloud platforms</span>, and interfaces
            built for <span className={styles.emPhrase}>clarity and speed</span>.
          </motion.p>

          <motion.div
            className={styles.actionRow}
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.72, delay: 0.66, ease: EASE }}
          >
            <Magnetic>
              <a
                href="#work"
                onClick={(e) => scrollTo(e, 'work')}
                className={styles.ctaPrimary}
                data-cursor="view"
              >
                <span className={styles.ctaLabel}>
                  <RollingText>Explore Selected Work</RollingText>
                </span>
                <FiArrowUpRight className={styles.ctaArrow} aria-hidden="true" />
              </a>
            </Magnetic>

            <Magnetic>
              <a
                href={resume}
                target="_blank"
                rel="noreferrer"
                className={styles.ctaGhost}
                data-cursor="arrow"
              >
                <FiDownload aria-hidden="true" />
                <span>
                  <RollingText>Download Résumé</RollingText>
                </span>
              </a>
            </Magnetic>

            <button
              type="button"
              onClick={copyEmail}
              className={styles.emailPill}
              data-cursor="copy"
              aria-label="Copy email address"
            >
              <FiMail aria-hidden="true" />
              <span>{email}</span>
              <span className={styles.copyIcon}>
                {copied ? <FiCheck /> : <FiCopy />}
              </span>
              {copied && <span className={styles.copiedTag}>Copied!</span>}
            </button>
          </motion.div>
        </div>

        {/* Right Sculptural Column — Interactive 3D Neural Cortex Globe */}
        <div ref={orbColRef} className={styles.orbCol}>
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.88 }}
            transition={{ duration: 1.05, delay: 0.28, ease: EASE }}
          >
            <div className={styles.orbStage} data-cursor="drag">
            <div className={styles.orbHalo} aria-hidden="true" />

            {/* Razor-thin architectural corner ticks */}
            <span className={`${styles.tick} ${styles.tickTL}`} aria-hidden="true" />
            <span className={`${styles.tick} ${styles.tickTR}`} aria-hidden="true" />
            <span className={`${styles.tick} ${styles.tickBL}`} aria-hidden="true" />
            <span className={`${styles.tick} ${styles.tickBR}`} aria-hidden="true" />

            <span className={styles.orbMetaTopLeft} aria-hidden="true">
              00 // NEURAL CORE
            </span>
            <span className={styles.orbMetaTopRight} aria-hidden="true">
              <span
                className={styles.liveDot}
                style={{
                  background: currentMode.hex,
                  boxShadow: `0 0 8px ${currentMode.hex}`,
                }}
              />
              MODE // {currentMode.code}
            </span>
            <span className={styles.orbMetaBottomLeft} aria-hidden="true">
              LAT 16.50° N · 80.64° E
            </span>
            <span className={styles.orbMetaBottomRight} aria-hidden="true">
              <span className={styles.hintDesktop}>DRAG · CLICK TO PULSE</span>
              <span className={styles.hintMobile}>TAP TO PULSE</span>
            </span>

            <NeuralOrbCanvas
              pointerRef={pointerRef}
              pulseSignalRef={pulseSignalRef}
              paused={!isInView}
              reducedMotion={reducedMotion}
              className={styles.orbCanvas}
            />
          </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Perimeter Bar */}
      <div ref={bottomRef} className={styles.bottomBarWrap}>
        <motion.div
          className={styles.bottomBar}
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.72, delay: 0.78, ease: EASE }}
        >
        <div className={styles.localeLeft}>
          <span>Vijayawada, IN</span>
          <span className={styles.localeSep} />
          <HeroLiveClock paused={!isInView} />
        </div>

        <div className={styles.telemetryStrip} aria-label="Highlights">
          {TELEMETRY_ITEMS.map((item, i) => (
            <React.Fragment key={item}>
              {i > 0 && <span className={styles.telemetryDot} aria-hidden="true">·</span>}
              <span>{item}</span>
            </React.Fragment>
          ))}
        </div>

        <div className={styles.socialRow}>
          <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub" data-cursor="arrow">
            <FiGithub />
          </a>
          <a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" data-cursor="arrow">
            <FiLinkedin />
          </a>
          <a href={leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode" data-cursor="arrow">
            <SiLeetcode />
          </a>
        </div>
        </motion.div>
      </div>

      {/* Right-edge Vertical Scroll Indicator */}
      <a
        href="#about"
        onClick={(e) => scrollTo(e, 'about')}
        className={styles.verticalScroll}
        aria-label="Scroll to About section"
      >
        <span className={styles.verticalScrollText}>scroll</span>
        <span className={styles.verticalScrollLine}>
          <span className={styles.verticalScrollDot} />
        </span>
      </a>

      <CommandDrawer
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onToggle={() => setMenuOpen((v) => !v)}
        profile={profile}
        activeId="home"
        enableShortcut={false}
        onOpenCaseStudy={onOpenCaseStudy}
      />
    </section>
  );
}

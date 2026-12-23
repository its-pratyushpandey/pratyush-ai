'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { FiArrowDownRight, FiArrowUpRight, FiCheck, FiCopy } from 'react-icons/fi';
import { HERO_ROLES, PROFILE } from '@/data/portfolio';
import { MOTION_EASE, scrollToChapter } from '@/motion/motionConfig';
import Magnetic from '@/motion/Magnetic';
import RollingText from '@/motion/RollingText';
import NeuralFieldCanvas, { RippleState } from '@/components/visuals/NeuralFieldCanvas';
import NeuralOrbCanvas, { PointerState } from '@/components/visuals/NeuralOrbCanvas';
import styles from './HeroSection.module.scss';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface HeroSectionProps {
  ready: boolean;
}

const MODE_ACCENTS = ['#818cf8', '#5eead4', '#f97316'] as const;

const LiveClock = React.memo(function LiveClock({ paused }: { paused: boolean }) {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => {
      try {
        setTime(
          new Date().toLocaleTimeString('en-GB', {
            timeZone: 'Asia/Kolkata',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
          })
        );
      } catch {
        setTime('');
      }
    };
    update();
    if (paused) return undefined;
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <span className={styles.clock} suppressHydrationWarning>
      {time || '--:--:--'} <em>IST</em>
    </span>
  );
});

export default function HeroSection({ ready }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const copyColRef = useRef<HTMLDivElement | null>(null);
  const orbColRef = useRef<HTMLDivElement | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const pointerRef = useRef<PointerState>({ x: 0, y: 0, rawX: -1, rawY: -1 });
  const ripplesRef = useRef<RippleState[]>([]);
  const pulseSignalRef = useRef<number>(0);

  const [roleIdx, setRoleIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  // Pause canvases & clock when hero scrolls offscreen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(([entry]) => setIsInView(entry.isIntersecting), {
      threshold: 0.04,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Auto-cycle focus modes and pulse the 3D Neural Globe
  useEffect(() => {
    if (!ready || paused || !isInView || reducedMotion) return undefined;
    const id = window.setInterval(() => {
      setRoleIdx((i) => {
        pulseSignalRef.current += 1;
        return (i + 1) % HERO_ROLES.length;
      });
    }, 4200);
    return () => window.clearInterval(id);
  }, [ready, paused, isInView, reducedMotion]);

  // Smooth pointer tracking shared across starfield, globe, and spotlight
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

    const onMove = (e: PointerEvent) => {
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

  // Subtle GSAP ScrollTrigger exit choreography into 02 / About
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
          const desktop = Boolean(context.conditions?.desktop);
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
            tl.to(copyColRef.current, { y: desktop ? -48 : -22, opacity: 0.25 }, 0);
          }
          if (orbColRef.current) {
            tl.to(
              orbColRef.current,
              { y: desktop ? -68 : -26, scale: desktop ? 0.9 : 0.94, opacity: 0.25 },
              0
            );
          }
          if (bottomRef.current) {
            tl.to(bottomRef.current, { opacity: 0, y: 14 }, 0);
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
                  start: 'bottom 92%',
                  end: 'bottom 52%',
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

  const handleSelectRole = useCallback((idx: number) => {
    setRoleIdx(idx);
    pulseSignalRef.current += 1;
  }, []);

  const handleHeroClick = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (reducedMotion) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest('a, button, canvas')) return;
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

  const handleCopy = () => {
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const activeRole = HERO_ROLES[roleIdx];
  const modeAccent = MODE_ACCENTS[roleIdx] || MODE_ACCENTS[0];

  return (
    <section
      id="hero"
      ref={sectionRef}
      className={styles.hero}
      style={{ '--mode-accent': modeAccent } as React.CSSProperties}
      onClick={handleHeroClick}
      aria-label="Introduction — Pratyush Kumar Pandey"
    >
      {/* Full-bleed Constellation Starfield Backdrop (transparent so ScrollTrigger bg shines through) */}
      <div ref={backdropRef} className={styles.backdrop} aria-hidden="true">
        <div className={styles.orbTop} />
        <div className={styles.orbRight} />
        <div className={styles.gridLines} />
        <div className={styles.spotlight} />
        <NeuralFieldCanvas
          pointerRef={pointerRef}
          ripplesRef={ripplesRef}
          paused={!isInView}
          reducedMotion={reducedMotion}
          className={styles.fieldCanvas}
        />
        <span className={styles.crossTL}>+</span>
        <span className={styles.crossTR}>+</span>
        <span className={styles.crossBL}>+</span>
        <span className={styles.crossBR}>+</span>
      </div>

      <div className={styles.container}>
        {/* Top Metadata Strip */}
        <motion.div
          className={styles.metaStrip}
          initial={{ opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.55, delay: 0.05, ease: MOTION_EASE.editorial }}
        >
          <span className={styles.availability}>
            <i aria-hidden="true" />
            Available for 2026–27 Roles
          </span>
          <span className={styles.metaRight}>
            <span>Vijayawada, India</span>
            <span className={styles.sep}>/</span>
            <LiveClock paused={!isInView} />
          </span>
        </motion.div>

        {/* Main Asymmetric Editorial Spread */}
        <div className={styles.spread}>
          <div ref={copyColRef} className={styles.copyCol}>
            <motion.p
              className={styles.chapterTag}
              initial={{ opacity: 0, y: 10 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.5, delay: 0.12, ease: MOTION_EASE.editorial }}
            >
              01 / PORTFOLIO MONOGRAPH · B.TECH CSE &apos;27
            </motion.p>

            {/* Monumental Dual-Typeface Display Name */}
            <h1 className={styles.headline}>
              <span className={styles.maskLine}>
                <motion.span
                  className={styles.firstName}
                  initial={{ y: '108%' }}
                  animate={ready ? { y: '0%' } : { y: '108%' }}
                  transition={{ duration: 0.72, delay: 0.18, ease: MOTION_EASE.editorial }}
                >
                  PRATYUSH
                </motion.span>
              </span>
              <span className={styles.maskLine}>
                <motion.span
                  className={styles.lastName}
                  initial={{ y: '108%' }}
                  animate={ready ? { y: '0%' } : { y: '108%' }}
                  transition={{ duration: 0.78, delay: 0.28, ease: MOTION_EASE.editorial }}
                >
                  Pandey<span className={styles.period}>.</span>
                </motion.span>
              </span>
            </h1>

            {/* Animated Interactive Role Switcher synced with 3D Neural Globe */}
            <motion.div
              className={styles.roleDeck}
              initial={{ opacity: 0, y: 12 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.6, delay: 0.4, ease: MOTION_EASE.editorial }}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              <div className={styles.roleTabs} role="tablist" aria-label="Engineering discipline">
                {HERO_ROLES.map((r, i) => (
                  <button
                    key={r.index}
                    type="button"
                    role="tab"
                    aria-selected={i === roleIdx}
                    onClick={() => handleSelectRole(i)}
                    className={`${styles.roleTab} ${i === roleIdx ? styles.roleTabActive : ''}`}
                  >
                    {r.index} · {r.code}
                  </button>
                ))}
              </div>

              <div className={styles.roleViewport} aria-live="polite">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeRole.index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: MOTION_EASE.editorial }}
                  >
                    <strong className={styles.roleTitle}>{activeRole.title}</strong>
                    <p className={styles.roleSummary}>{activeRole.summary}</p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className={styles.roleProgressTrack} aria-hidden="true">
                {!reducedMotion && (
                  <span
                    key={roleIdx}
                    className={`${styles.roleProgressFill} ${
                      paused || !isInView || !ready ? styles.roleProgressPaused : ''
                    }`}
                  />
                )}
              </div>
            </motion.div>

            {/* Primary Calls to Action */}
            <motion.div
              className={styles.ctaRow}
              initial={{ opacity: 0, y: 14 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.6, delay: 0.5, ease: MOTION_EASE.editorial }}
            >
              <Magnetic>
                <a
                  href="#work"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToChapter('work');
                  }}
                  className={styles.ctaPrimary}
                  data-cursor="view"
                >
                  <RollingText>View Selected Work</RollingText>
                  <FiArrowDownRight aria-hidden="true" />
                </a>
              </Magnetic>

              <Magnetic>
                <a
                  href={PROFILE.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.ctaSecondary}
                  data-cursor="arrow"
                >
                  <RollingText>Résumé</RollingText>
                  <FiArrowUpRight aria-hidden="true" />
                </a>
              </Magnetic>

              <button
                type="button"
                onClick={handleCopy}
                className={styles.emailBtn}
                data-cursor="copy"
                aria-label="Copy email address"
              >
                {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
                <span>{copied ? 'Email Copied' : PROFILE.email}</span>
              </button>
            </motion.div>
          </div>

          {/* Right Sculptural Column — 3D Volumetric Interactive Neural Globe */}
          <div ref={orbColRef} className={styles.visualCol}>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.95, delay: 0.24, ease: MOTION_EASE.editorial }}
            >
              <div className={styles.orbStage} data-cursor="drag">
                <div className={styles.orbHalo} aria-hidden="true" />

                {/* Corner Brackets */}
                <span className={`${styles.tick} ${styles.tickTL}`} aria-hidden="true" />
                <span className={`${styles.tick} ${styles.tickTR}`} aria-hidden="true" />
                <span className={`${styles.tick} ${styles.tickBL}`} aria-hidden="true" />
                <span className={`${styles.tick} ${styles.tickBR}`} aria-hidden="true" />

                {/* Corner Telemetry Labels */}
                <span className={styles.orbMetaTopLeft} aria-hidden="true">
                  00 // NEURAL CORE
                </span>
                <span className={styles.orbMetaTopRight} aria-hidden="true">
                  <span
                    className={styles.liveDot}
                    style={{
                      background: modeAccent,
                      boxShadow: `0 0 8px ${modeAccent}`,
                    }}
                  />
                  MODE // {activeRole.code}
                </span>
                <span className={styles.orbMetaBottomLeft} aria-hidden="true">
                  LAT {PROFILE.coords}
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

        {/* Bottom Index Hairline Strip */}
        <div ref={bottomRef}>
          <motion.div
            className={styles.bottomBar}
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.65, delay: 0.62 }}
          >
            <div className={styles.keyStats}>
              <span>
                <strong>1,200+</strong> GitHub contributions
              </span>
              <span>
                <strong>15+</strong> Verified credentials
              </span>
              <span>
                <strong>Runner-Up</strong> Calibo AI Hackathon
              </span>
            </div>
            <button
              type="button"
              onClick={() => scrollToChapter('about')}
              className={styles.scrollCue}
            >
              <span>Scroll to explore</span>
              <FiArrowDownRight aria-hidden="true" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import {
  FiArrowDown,
  FiArrowUpRight,
  FiChevronRight,
  FiCloud,
  FiCode,
  FiCpu,
  FiDownload,
  FiGithub,
  FiLayers,
  FiLinkedin,
  FiPause,
  FiPlay,
} from 'react-icons/fi';
import Magnetic from '../../common/Magnetic';
import styles from './CinematicHero.module.scss';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

const SPECIALIZATIONS = [
  {
    label: 'Production AI & RAG Systems',
    tag: 'LLMs · Agents · Python',
  },
  {
    label: 'Full-Stack Next.js & Spring Boot',
    tag: 'TypeScript · Java · APIs',
  },
  {
    label: 'Interactive Web & Motion Systems',
    tag: 'GSAP · Framer · UI Craft',
  },
  {
    label: 'Cloud-Native Data & Architecture',
    tag: 'MongoDB · Docker · AWS/Azure',
  },
];

const DOMAINS = [
  {
    id: 'build',
    index: '01',
    label: 'Build',
    title: 'Full-Stack Systems',
    short: 'Next.js · Java · Spring Boot',
    summary: 'Fault-tolerant web apps, microservices, and fluid interfaces.',
    tags: ['Next.js', 'TypeScript', 'Java', 'Spring Boot'],
    accent: '#0284c7',
    glow: 'rgba(2, 132, 199, 0.22)',
    href: '#domain-build',
    icon: FiLayers,
    project: 'NextHire · Real-Time Hiring',
    nodeCoord: { xPct: 18.1, yPct: 25.3 },
    pathD: 'M 210 122 C 155 118, 120 82, 76 62',
  },
  {
    id: 'think',
    index: '02',
    label: 'Think',
    title: 'Applied AI & RAG',
    short: 'Python · LLMs · Agents',
    summary: 'Context-grounded RAG pipelines, voice AI, and autonomous workflows.',
    tags: ['Python', 'LLMs', 'RAG', 'Gemini AI'],
    accent: '#4f46e5',
    glow: 'rgba(79, 70, 229, 0.22)',
    href: '#domain-think',
    icon: FiCpu,
    project: 'Cogniview · AI Voice Interviews',
    nodeCoord: { xPct: 81.9, yPct: 25.3 },
    pathD: 'M 210 122 C 265 118, 300 82, 344 62',
  },
  {
    id: 'ship',
    index: '03',
    label: 'Ship',
    title: 'Data, Cloud & Scale',
    short: 'MongoDB · Docker · AWS',
    summary: 'Polyglot schemas, containerized CI/CD, and cloud deployments.',
    tags: ['MongoDB', 'Redis', 'Docker', 'AWS & Azure'],
    accent: '#059669',
    glow: 'rgba(5, 150, 105, 0.22)',
    href: '#domain-ship',
    icon: FiCloud,
    project: 'CodeSync · Collab Workspace',
    nodeCoord: { xPct: 50, yPct: 84.1 },
    pathD: 'M 210 122 C 228 158, 224 182, 210 206',
  },
];

const HERO_METRICS = [
  { value: '12+', label: 'Systems Shipped' },
  { value: '14+', label: 'Verified Certs' },
  { value: '02', label: 'AI Internships' },
];

const entranceVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      delay: 0.05 + i * 0.065,
      ease: EASE_EDITORIAL,
    },
  }),
};

const headlineMaskVariants = {
  hidden: {
    y: '115%',
    opacity: 0,
    filter: 'blur(6px)',
  },
  visible: (i = 0) => ({
    y: '0%',
    opacity: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 0.8,
      delay: 0.1 + i * 0.1,
      ease: EASE_EDITORIAL,
    },
  }),
};

/**
 * Masked editorial name line with subtle GSAP elastic character micro-lift on hover.
 */
function KineticNameLine({
  word,
  className = '',
  delayIndex = 0,
  isLoading = false,
  reducedMotion = false,
}) {
  const letters = useMemo(() => word.split(''), [word]);

  const handleCharEnter = useCallback(
    (e) => {
      if (reducedMotion || typeof window === 'undefined') return;
      if (window.matchMedia('(pointer: coarse)').matches) return;
      gsap.fromTo(
        e.currentTarget,
        { y: -7, scale: 1.09 },
        {
          y: 0,
          scale: 1,
          duration: 0.55,
          ease: 'elastic.out(1.2, 0.38)',
          overwrite: 'auto',
        }
      );
    },
    [reducedMotion]
  );

  return (
    <span className={styles.headlineMask} aria-hidden="true">
      <motion.span
        className={`${styles.headlineWord} ${className}`}
        variants={headlineMaskVariants}
        initial="hidden"
        animate={isLoading ? 'hidden' : 'visible'}
        custom={delayIndex}
      >
        {letters.map((char, idx) => (
          <span
            key={`${word}-${idx}`}
            className={styles.headlineChar}
            onMouseEnter={handleCharEnter}
          >
            {char}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

export default function CinematicHero({
  profile = {},
  isLoading = false,
  heroSectionRef,
}) {
  const containerRef = useRef(null);
  const watermarkRef = useRef(null);
  const stageRef = useRef(null);
  const leftColRef = useRef(null);
  const rightColRef = useRef(null);
  const cardRef = useRef(null);
  const floatingBadgeRef = useRef(null);
  const footerBarRef = useRef(null);

  const [reducedMotion, setReducedMotion] = useState(false);
  const [liveClock, setLiveClock] = useState('');

  // Left role ticker state
  const [roleIndex, setRoleIndex] = useState(0);
  const [rolePaused, setRolePaused] = useState(false);

  // Right architectural stage state (default 01 = Think / Applied AI)
  const [activeDomainIdx, setActiveDomainIdx] = useState(1);
  const [stageAutoPlay, setStageAutoPlay] = useState(true);
  const [isStageHovered, setIsStageHovered] = useState(false);

  const setContainerRef = useCallback(
    (el) => {
      containerRef.current = el;
      if (heroSectionRef) {
        if (typeof heroSectionRef === 'function') {
          heroSectionRef(el);
        } else {
          heroSectionRef.current = el;
        }
      }
    },
    [heroSectionRef]
  );

  const scrollToSection = useCallback((selector, block = 'start') => {
    if (typeof document === 'undefined') return;
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth', block });
  }, []);

  // Track prefers-reduced-motion dynamically
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  // Live IST clock (Asia/Kolkata)
  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Date().toLocaleTimeString('en-US', {
          timeZone: 'Asia/Kolkata',
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        });
        setLiveClock(`${formatted} IST`);
      } catch (err) {
        setLiveClock('IST');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  // Auto-cycle specializations ticker
  const cycleRole = useCallback(() => {
    setRoleIndex((prev) => (prev + 1) % SPECIALIZATIONS.length);
  }, []);

  useEffect(() => {
    if (rolePaused || isLoading || reducedMotion) return;
    const timer = setInterval(cycleRole, 3800);
    return () => clearInterval(timer);
  }, [cycleRole, rolePaused, isLoading, reducedMotion]);

  // Auto-orbit active architectural domain
  useEffect(() => {
    if (!stageAutoPlay || isStageHovered || isLoading || reducedMotion) return;
    const timer = setInterval(() => {
      setActiveDomainIdx((prev) => (prev + 1) % DOMAINS.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [stageAutoPlay, isStageHovered, isLoading, reducedMotion]);

  // Hardware-accelerated ambient spotlight (CSS variables only)
  const handleHeroPointerMove = useCallback((e) => {
    const hero = containerRef.current;
    if (
      !hero ||
      (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches)
    ) {
      return;
    }
    const rect = hero.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    hero.style.setProperty('--hero-spot-x', `${x.toFixed(1)}%`);
    hero.style.setProperty('--hero-spot-y', `${y.toFixed(1)}%`);
  }, []);

  // Subtle 3D tilt + specular sheen on architectural stage card (CSS variables only)
  const handleCardPointerMove = useCallback((e) => {
    const card = cardRef.current;
    if (
      !card ||
      (typeof window !== 'undefined' &&
        (window.matchMedia('(max-width: 1100px)').matches ||
          window.matchMedia('(pointer: coarse)').matches))
    ) {
      return;
    }
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    card.style.setProperty('--card-rx', `${((0.5 - py) * 4.5).toFixed(2)}deg`);
    card.style.setProperty('--card-ry', `${((px - 0.5) * 5.2).toFixed(2)}deg`);
    card.style.setProperty('--card-gx', `${(px * 100).toFixed(1)}%`);
    card.style.setProperty('--card-gy', `${(py * 100).toFixed(1)}%`);
  }, []);

  const handleCardPointerLeave = useCallback(() => {
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty('--card-rx', '0deg');
    card.style.setProperty('--card-ry', '0deg');
    card.style.setProperty('--card-gx', '50%');
    card.style.setProperty('--card-gy', '16%');
  }, []);

  // GSAP ScrollTrigger Exit Choreography into Section 01 / ABOUT ME
  useEffect(() => {
    if (typeof window === 'undefined' || reducedMotion) return;
    const heroEl = containerRef.current;
    if (!heroEl) return;

    const ctx = gsap.context(() => {
      if (watermarkRef.current) {
        gsap.to(watermarkRef.current, {
          yPercent: 22,
          ease: 'none',
          scrollTrigger: {
            trigger: heroEl,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.75,
            invalidateOnRefresh: true,
          },
        });
      }

      const exitTl = gsap.timeline({
        scrollTrigger: {
          trigger: heroEl,
          start: 'top top',
          end: 'bottom 20%',
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });

      if (leftColRef.current) {
        exitTl.to(leftColRef.current, { y: 44, opacity: 0.18, ease: 'none' }, 0);
      }

      if (rightColRef.current) {
        exitTl.to(
          rightColRef.current,
          { y: 72, opacity: 0.16, scale: 0.975, ease: 'none' },
          0
        );
      }

      if (floatingBadgeRef.current) {
        exitTl.to(floatingBadgeRef.current, { y: -28, opacity: 0, ease: 'none' }, 0);
      }

      if (footerBarRef.current) {
        exitTl.to(footerBarRef.current, { y: 18, opacity: 0, ease: 'none' }, 0);
      }
    }, heroEl);

    return () => ctx.revert();
  }, [reducedMotion]);

  const animationState = isLoading ? 'hidden' : 'visible';
  const activeRole = SPECIALIZATIONS[roleIndex] || SPECIALIZATIONS[0];
  const activeDomain = DOMAINS[activeDomainIdx] || DOMAINS[0];

  return (
    <section
      id="home"
      ref={setContainerRef}
      className={styles.cinematicHero}
      onPointerMove={handleHeroPointerMove}
      aria-label="Developer Portfolio Hero — Pratyush Kumar Pandey"
    >
      {/* 1. Atmospheric Backdrop & Architectural Blueprint Layer */}
      <div className={styles.heroGridBackdrop} aria-hidden="true" />
      <div ref={watermarkRef} className={styles.heroWatermark} aria-hidden="true">
        PRATYUSH
      </div>
      <div className={styles.ambientSpotlight} aria-hidden="true" />
      <div className={styles.ambientOrbPrimary} aria-hidden="true" />
      <div className={styles.ambientOrbSecondary} aria-hidden="true" />
      <div className={styles.ambientOrbRing} aria-hidden="true" />

      {/* 2. Top Precision Blueprint Coordinate Bar */}
      <motion.div
        className={styles.topBlueprintBar}
        variants={entranceVariants}
        initial="hidden"
        animate={animationState}
        custom={0}
      >
        <div className={styles.blueprintLeft}>
          <span className={styles.blueprintPlus} aria-hidden="true">
            +
          </span>
          <span className={styles.statusRadar} aria-hidden="true">
            <span className={styles.radarDot} />
            <span className={styles.radarPulseRing} />
          </span>
          <span className={styles.availabilityTag}>AVAILABLE FOR 2026</span>
          <span className={styles.blueprintSep} aria-hidden="true">
            /
          </span>
          <span className={styles.blueprintIndex}>00 // PORTFOLIO</span>
          <span className={`${styles.blueprintSep} ${styles.hideOnMobile}`} aria-hidden="true">
            /
          </span>
          <span className={`${styles.locationNode} ${styles.hideOnMobile}`}>
            KL UNIVERSITY CSE &apos;26
          </span>
        </div>

        <div className={styles.blueprintRight}>
          <span className={`${styles.blueprintCity} ${styles.hideOnMobile}`}>
            VIJAYAWADA, INDIA
          </span>
          <span className={`${styles.blueprintSep} ${styles.hideOnMobile}`} aria-hidden="true">
            /
          </span>
          <span className={styles.liveClockTag}>{liveClock || 'IST'}</span>
        </div>

        <motion.span
          className={styles.topBlueprintRule}
          initial={{ scaleX: 0 }}
          animate={isLoading ? { scaleX: 0 } : { scaleX: 1 }}
          transition={{ duration: 0.9, delay: 0.12, ease: EASE_EDITORIAL }}
          aria-hidden="true"
        />
      </motion.div>

      {/* 3. Main Asymmetric Two-Column Stage */}
      <div ref={stageRef} className={styles.heroStageGrid}>
        {/* =========================================================
            LEFT COLUMN: Minimal Editorial Command
            ========================================================= */}
        <div ref={leftColRef} className={styles.leftCol}>
          {/* Signature Eyebrow with Pulsing Coral Spark */}
          <motion.div
            className={styles.heroEyebrow}
            variants={entranceVariants}
            initial="hidden"
            animate={animationState}
            custom={1}
          >
            <span className={styles.eyebrowDot} aria-hidden="true" />
            <span className={styles.eyebrowText}>
              00 / AI ENGINEER &amp; FULL-STACK DEVELOPER
            </span>
            <motion.span
              className={styles.eyebrowRule}
              initial={{ scaleX: 0 }}
              animate={isLoading ? { scaleX: 0 } : { scaleX: 1 }}
              transition={{ duration: 0.75, delay: 0.2, ease: EASE_EDITORIAL }}
              aria-hidden="true"
            />
          </motion.div>

          {/* Monumental Kinetic Display Headline */}
          <h1 className={styles.heroHeadline} aria-label="Pratyush Kumar Pandey">
            <KineticNameLine
              word="Pratyush"
              className={styles.firstName}
              delayIndex={0}
              isLoading={isLoading}
              reducedMotion={reducedMotion}
            />
            <KineticNameLine
              word="Pandey"
              className={styles.lastName}
              delayIndex={1}
              isLoading={isLoading}
              reducedMotion={reducedMotion}
            />
          </h1>

          {/* Minimal Kinetic Vertical Masked Role Ticker */}
          <motion.button
            type="button"
            className={styles.roleTickerBtn}
            variants={entranceVariants}
            initial="hidden"
            animate={animationState}
            custom={2}
            onClick={cycleRole}
            onMouseEnter={() => setRolePaused(true)}
            onMouseLeave={() => setRolePaused(false)}
            aria-label={`Current specialization: ${activeRole.label}. Click to cycle specializations.`}
            title="Click to cycle engineering specializations"
          >
            <span className={styles.rolePrefix} aria-hidden="true">
              //
            </span>
            <div className={styles.roleMaskWindow}>
              <AnimatePresence mode="wait">
                <motion.span
                  key={roleIndex}
                  className={styles.roleAnimatedRow}
                  initial={
                    reducedMotion
                      ? { opacity: 0 }
                      : { y: 16, opacity: 0, filter: 'blur(4px)' }
                  }
                  animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                  exit={
                    reducedMotion
                      ? { opacity: 0 }
                      : { y: -16, opacity: 0, filter: 'blur(4px)' }
                  }
                  transition={{ duration: 0.34, ease: EASE_EDITORIAL }}
                >
                  <span className={styles.roleActiveLabel}>{activeRole.label}</span>
                  <span className={styles.roleStackTag}>{activeRole.tag}</span>
                </motion.span>
              </AnimatePresence>
            </div>
            <FiChevronRight className={styles.roleCycleArrow} aria-hidden="true" />
            <span
              key={`prog-${roleIndex}`}
              className={`${styles.roleProgressBar} ${
                rolePaused || reducedMotion ? styles.roleProgressPaused : ''
              }`}
              aria-hidden="true"
            />
          </motion.button>

          {/* Concise Editorial Narrative */}
          <motion.p
            className={styles.heroNarrative}
            variants={entranceVariants}
            initial="hidden"
            animate={animationState}
            custom={3}
          >
            Designing and shipping production{' '}
            <strong>AI applications</strong>, grounded{' '}
            <strong>RAG agent workflows</strong>, and resilient{' '}
            <strong>full-stack platforms</strong>—bridging Python, Next.js,
            TypeScript, and Java Spring Boot from clean schemas to fluid UI.
          </motion.p>

          {/* Magnetic Action Row (2 pills + 1 clean minimal link) */}
          <motion.div
            className={styles.actionRow}
            variants={entranceVariants}
            initial="hidden"
            animate={animationState}
            custom={4}
          >
            <Magnetic>
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#work');
                }}
                className={styles.primaryPill}
              >
                <span>Explore Selected Work</span>
                <FiArrowUpRight className={styles.btnArrow} aria-hidden="true" />
              </a>
            </Magnetic>

            <Magnetic>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#contact');
                }}
                className={styles.secondaryPill}
              >
                <span className={styles.btnLiveDot} aria-hidden="true" />
                <span>Get in Touch</span>
              </a>
            </Magnetic>

            <a
              href={profile.resume || '/presume.pdf'}
              target="_blank"
              rel="noreferrer"
              className={styles.resumeLink}
              aria-label="Open Technical Résumé PDF"
            >
              <FiDownload aria-hidden="true" />
              <span>View Résumé</span>
            </a>
          </motion.div>

          {/* Minimal Portfolio-Synced Craft Index */}
          <motion.div
            className={styles.domainIndexRow}
            variants={entranceVariants}
            initial="hidden"
            animate={animationState}
            custom={5}
            aria-label="Core capability domains"
          >
            {DOMAINS.map((domain, idx) => {
              const isSelected = activeDomainIdx === idx;
              return (
                <a
                  key={domain.id}
                  href={domain.href}
                  style={{ '--item-accent': domain.accent }}
                  className={`${styles.domainIndexItem} ${
                    isSelected ? styles.domainIndexItemActive : ''
                  }`}
                  onMouseEnter={() => {
                    setActiveDomainIdx(idx);
                    setIsStageHovered(true);
                  }}
                  onMouseLeave={() => setIsStageHovered(false)}
                  onFocus={() => setActiveDomainIdx(idx)}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(domain.href);
                  }}
                >
                  <span className={styles.domainIndexNum}>{domain.index}</span>
                  <span className={styles.domainIndexLabel}>{domain.label}</span>
                  <span className={styles.domainIndexBar} aria-hidden="true" />
                </a>
              );
            })}
          </motion.div>
        </div>

        {/* =========================================================
            RIGHT COLUMN: Sculptural Architectural Systems Stage
            ========================================================= */}
        <motion.div
          ref={rightColRef}
          className={styles.rightCol}
          variants={entranceVariants}
          initial="hidden"
          animate={animationState}
          custom={3}
        >
          <div
            className={styles.stageAuraGlow}
            style={{ '--active-glow': activeDomain.glow }}
            aria-hidden="true"
          />

          <div
            ref={cardRef}
            className={styles.architectStage}
            style={{
              '--active-accent': activeDomain.accent,
              '--active-glow': activeDomain.glow,
            }}
            onPointerMove={handleCardPointerMove}
            onPointerLeave={handleCardPointerLeave}
            onMouseEnter={() => setIsStageHovered(true)}
            onMouseLeave={() => setIsStageHovered(false)}
          >
            {/* Dynamic Top Accent Hairline & Specular Sheen */}
            <span className={styles.stageAccentLine} aria-hidden="true" />
            <div className={styles.cardSpecularSheen} aria-hidden="true" />

            {/* Signature Architectural Corner Brackets */}
            <span className={styles.cornerTL} aria-hidden="true" />
            <span className={styles.cornerTR} aria-hidden="true" />
            <span className={styles.cornerBL} aria-hidden="true" />
            <span className={styles.cornerBR} aria-hidden="true" />

            {/* Stage Top Header */}
            <div className={styles.stageHeader}>
              <div className={styles.stageIdentity}>
                <span className={styles.stageDot} aria-hidden="true" />
                <span className={styles.stageTitle}>SYSTEMS // ARCHITECTURE</span>
              </div>

              <div className={styles.stageControls}>
                <button
                  type="button"
                  onClick={() => setStageAutoPlay((prev) => !prev)}
                  className={styles.orbitToggleBtn}
                  aria-label={
                    stageAutoPlay
                      ? 'Pause architectural orbit'
                      : 'Resume architectural orbit'
                  }
                  title={stageAutoPlay ? 'Pause orbit' : 'Play orbit'}
                >
                  {stageAutoPlay ? (
                    <FiPause aria-hidden="true" />
                  ) : (
                    <FiPlay aria-hidden="true" />
                  )}
                  <span>{stageAutoPlay ? 'LIVE' : 'PAUSED'}</span>
                </button>
                <span className={styles.stageCountPill}>
                  {activeDomain.index} / 03
                </span>
              </div>
            </div>

            {/* Interactive Orbital & Signal SVG Canvas */}
            <div className={styles.orbitalCanvas}>
              <svg
                className={styles.orbitalSvg}
                viewBox="0 0 420 245"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <filter
                    id="heroSparkGlow"
                    x="-60%"
                    y="-60%"
                    width="220%"
                    height="220%"
                  >
                    <feGaussianBlur stdDeviation="3.2" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Subtle Blueprint Crosshair */}
                <line
                  x1="210"
                  y1="14"
                  x2="210"
                  y2="232"
                  stroke="rgba(79, 70, 229, 0.09)"
                  strokeDasharray="3 5"
                />
                <line
                  x1="24"
                  y1="122"
                  x2="396"
                  y2="122"
                  stroke="rgba(79, 70, 229, 0.09)"
                  strokeDasharray="3 5"
                />

                {/* Counter-Rotating Dashed Orbital Rings */}
                <g className={styles.orbitRingOuter}>
                  <circle
                    cx="210"
                    cy="122"
                    r="96"
                    stroke="rgba(79, 70, 229, 0.13)"
                    strokeWidth="1"
                    strokeDasharray="5 6"
                  />
                </g>
                <g className={styles.orbitRingInner}>
                  <circle
                    cx="210"
                    cy="122"
                    r="56"
                    stroke="rgba(2, 132, 199, 0.16)"
                    strokeWidth="1"
                    strokeDasharray="3 5"
                  />
                </g>

                {/* Signal Paths + Traveling Spark on Active Path */}
                {DOMAINS.map((domain, idx) => {
                  const isActive = activeDomainIdx === idx;
                  return (
                    <g key={domain.id}>
                      {/* Base Subtle Guide Path */}
                      <motion.path
                        d={domain.pathD}
                        stroke="rgba(100, 116, 139, 0.22)"
                        strokeWidth="1.25"
                        strokeDasharray="4 4"
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={
                          isLoading
                            ? { pathLength: 0, opacity: 0 }
                            : { pathLength: 1, opacity: 1 }
                        }
                        transition={{
                          duration: 0.9,
                          delay: 0.25 + idx * 0.1,
                          ease: EASE_EDITORIAL,
                        }}
                      />

                      {/* Active Highlighted Path + Animated Traveling Signal Spark */}
                      {isActive && (
                        <>
                          <motion.path
                            d={domain.pathD}
                            stroke={domain.accent}
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            initial={{ pathLength: 0, opacity: 0.35 }}
                            animate={{ pathLength: 1, opacity: 1 }}
                            transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
                          />
                          {!reducedMotion && (
                            <circle
                              key={`spark-${domain.id}`}
                              r="4"
                              fill={domain.accent}
                              filter="url(#heroSparkGlow)"
                            >
                              <animateMotion
                                dur="2.2s"
                                repeatCount="indefinite"
                                path={domain.pathD}
                              />
                            </circle>
                          )}
                        </>
                      )}
                    </g>
                  );
                })}
              </svg>

              {/* Central PK Core Hub */}
              <div className={styles.coreHub} aria-hidden="true">
                <span className={styles.corePulseRing} />
                <span className={styles.coreMonogram}>PK</span>
              </div>

              {/* Interactive Domain Nodes */}
              {DOMAINS.map((domain, idx) => {
                const Icon = domain.icon;
                const isActive = activeDomainIdx === idx;
                return (
                  <button
                    key={domain.id}
                    type="button"
                    className={`${styles.orbitalNode} ${
                      isActive ? styles.orbitalNodeActive : ''
                    }`}
                    style={{
                      left: `${domain.nodeCoord.xPct}%`,
                      top: `${domain.nodeCoord.yPct}%`,
                      '--node-accent': domain.accent,
                      '--node-glow': domain.glow,
                    }}
                    onClick={() => {
                      setActiveDomainIdx(idx);
                      setStageAutoPlay(false);
                    }}
                    onMouseEnter={() => setActiveDomainIdx(idx)}
                    aria-pressed={isActive}
                    aria-label={`${domain.index} ${domain.label}: ${domain.title}`}
                  >
                    <span className={styles.nodeIconWrap} aria-hidden="true">
                      <Icon />
                    </span>
                    <span className={styles.nodeMeta}>
                      <span className={styles.nodeIdx}>{domain.index}</span>
                      <span className={styles.nodeName}>{domain.label}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Domain Readout (Crossfade Slide) */}
            <div className={styles.stageReadout}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeDomain.id}
                  initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                  className={styles.readoutInner}
                >
                  <div className={styles.readoutTop}>
                    <span className={styles.readoutKicker}>
                      {activeDomain.index} // {activeDomain.title}
                    </span>
                    <a
                      href="#work"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection('#work');
                      }}
                      className={styles.readoutProjectLink}
                    >
                      <span>{activeDomain.project}</span>
                      <FiArrowUpRight aria-hidden="true" />
                    </a>
                  </div>

                  <p className={styles.readoutSummary}>{activeDomain.summary}</p>

                  <div className={styles.readoutTags}>
                    {activeDomain.tags.map((tag) => (
                      <span key={tag} className={styles.readoutTag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Minimal Proof Metrics Strip */}
            <div className={styles.stageFooter}>
              {HERO_METRICS.map((metric) => (
                <div key={metric.label} className={styles.metricItem}>
                  <strong className={styles.metricValue}>{metric.value}</strong>
                  <span className={styles.metricLabel}>{metric.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Subtle Floating Depth Micro-Badge */}
          <div ref={floatingBadgeRef} className={styles.floatingBeacon} aria-hidden="true">
            <span className={styles.beaconDot} />
            <span className={styles.beaconText}>CALIBO · ETHARA AI</span>
          </div>
        </motion.div>
      </div>

      {/* 4. Bottom Navigation & Scroll Cue Rail */}
      <motion.div
        ref={footerBarRef}
        className={styles.heroFooterBar}
        aria-label="Hero navigation and social links"
        variants={entranceVariants}
        initial="hidden"
        animate={animationState}
        custom={6}
      >
        <div className={styles.footerBarLeft}>
          <span className={styles.footerCraftTag}>
            APPLIED AI · FULL-STACK SYSTEMS
          </span>
        </div>

        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('#about');
          }}
          className={styles.scrollLink}
          aria-label="Scroll to Section 01 About"
        >
          <span className={styles.scrollCapsule} aria-hidden="true">
            <span className={styles.scrollCapsuleDot} />
          </span>
          <span className={styles.scrollText}>SCROLL TO ABOUT</span>
          <FiArrowDown className={styles.scrollArrowIcon} aria-hidden="true" />
        </a>

        <div className={styles.footerBarRight}>
          <a
            href={profile.github || 'https://github.com/its-pratyushpandey'}
            target="_blank"
            rel="noreferrer"
            className={styles.socialIconBtn}
            aria-label="GitHub Profile"
            title="GitHub"
          >
            <FiGithub aria-hidden="true" />
          </a>
          <a
            href={profile.linkedin || 'https://www.linkedin.com/in/pratyush-pandey1/'}
            target="_blank"
            rel="noreferrer"
            className={styles.socialIconBtn}
            aria-label="LinkedIn Profile"
            title="LinkedIn"
          >
            <FiLinkedin aria-hidden="true" />
          </a>
          <a
            href={profile.leetcode || 'https://leetcode.com/u/mNJTujizno3/'}
            target="_blank"
            rel="noreferrer"
            className={styles.socialIconBtn}
            aria-label="LeetCode Profile"
            title="LeetCode"
          >
            <FiCode aria-hidden="true" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}

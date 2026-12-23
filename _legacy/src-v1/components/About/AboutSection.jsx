'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { FiArrowDown, FiAward, FiCheck, FiCode, FiDownload, FiMapPin } from 'react-icons/fi';
import Magnetic from '../../common/Magnetic';
import RollingText from '../Motion/RollingText';
import styles from './AboutSection.module.scss';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const LEAD_WORDS = [
  { text: 'Hello!', strong: false },
  { text: "I'm", strong: false },
  { text: 'Pratyush', strong: true },
  { text: 'Kumar', strong: true },
  { text: 'Pandey,', strong: true },
  { text: 'a', strong: false },
  { text: 'final-year', strong: false },
  { text: 'B.Tech', strong: false },
  { text: 'student', strong: false },
  { text: 'in', strong: false },
  { text: 'Computer', strong: false },
  { text: 'Science', strong: false },
  { text: '&', strong: false },
  { text: 'Engineering', strong: false },
  { text: 'at', strong: false },
  { text: 'KLEF', strong: true },
  { text: '(KL', strong: true },
  { text: 'University),', strong: true },
  { text: 'Guntur,', strong: false },
  { text: 'India', strong: false },
  { text: '—', strong: false },
  { text: 'graduating', strong: false },
  { text: 'Aug', strong: true },
  { text: '2027', strong: true },
  { text: 'with', strong: false },
  { text: 'an', strong: false },
  { text: '8.62/10', strong: true },
  { text: 'CGPA.', strong: true },
];

const STATS = [
  {
    target: 1200,
    suffix: '+',
    formatComma: true,
    decimals: 0,
    label: 'GitHub contributions across AI & full-stack',
  },
  {
    target: 8.62,
    suffix: '/10',
    formatComma: false,
    decimals: 2,
    label: 'B.Tech CSE CGPA at KLEF (KL University)',
  },
  {
    target: 15,
    suffix: '+',
    formatComma: false,
    decimals: 0,
    label: 'Verified industry certifications & training',
  },
  {
    target: 200,
    suffix: '+',
    formatComma: false,
    decimals: 0,
    label: 'Participants in coding contests & events led',
  },
];

const CHIPS = [
  'Calibo AI Hackathon Runner-Up',
  'Tata Imagination Challenge',
  'Cricket Enthusiast',
  'Marathon Runner',
];

function AnimatedCounter({ target, suffix = '', decimals = 0, formatComma = false }) {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  useEffect(() => {
    if (!isInView) return undefined;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplayValue(target);
      return undefined;
    }

    let rafId = 0;
    const startTime = performance.now();
    const durationMs = 920;

    const step = (now) => {
      const progress = Math.min((now - startTime) / durationMs, 1);
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const raw = target * ease;
      setDisplayValue(decimals > 0 ? Number(raw.toFixed(decimals)) : Math.round(raw));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setDisplayValue(target);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target, decimals]);

  const formatted =
    decimals > 0
      ? displayValue.toFixed(decimals)
      : formatComma
      ? displayValue.toLocaleString('en-US')
      : String(displayValue);

  return (
    <span ref={ref} className={styles.statNumber}>
      {`${formatted}${suffix}`}
    </span>
  );
}

const AboutSection = React.forwardRef(function AboutSection({ profile }, ref) {
  const watermarkRef = useRef(null);
  const bridgeLeftRef = useRef(null);
  const bridgeRightRef = useRef(null);
  const bridgePillRef = useRef(null);
  const portraitWrapRef = useRef(null);
  const portraitCardRef = useRef(null);
  const leadWordsRef = useRef([]);
  const leadBlockRef = useRef(null);

  const boundsRef = useRef(null);
  const rafRef = useRef(0);
  const pendingRef = useRef(null);

  const handleEnter = () => {
    if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) return;
    if (portraitCardRef.current) {
      boundsRef.current = portraitCardRef.current.getBoundingClientRect();
    }
  };

  const handleMove = (e) => {
    if (!portraitCardRef.current || !boundsRef.current) return;
    pendingRef.current = { x: e.clientX, y: e.clientY };
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0;
      const card = portraitCardRef.current;
      const b = boundsRef.current;
      const p = pendingRef.current;
      if (!card || !b || !p) return;
      const px = (p.x - b.left) / b.width;
      const py = (p.y - b.top) / b.height;
      card.style.setProperty('--tilt-x', `${((0.5 - py) * 6.5).toFixed(2)}deg`);
      card.style.setProperty('--tilt-y', `${((px - 0.5) * 7.5).toFixed(2)}deg`);
      card.style.setProperty('--spot-x', `${(px * 100).toFixed(1)}%`);
      card.style.setProperty('--spot-y', `${(py * 100).toFixed(1)}%`);
    });
  };

  const handleLeave = () => {
    boundsRef.current = null;
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    const card = portraitCardRef.current;
    if (!card) return;
    card.style.setProperty('--tilt-x', '0deg');
    card.style.setProperty('--tilt-y', '0deg');
    card.style.setProperty('--spot-x', '50%');
    card.style.setProperty('--spot-y', '50%');
  };

  useEffect(() => {
    const sectionEl = ref?.current;
    if (!sectionEl || typeof window === 'undefined') return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const words = leadWordsRef.current.filter(Boolean);

    if (prefersReduced) {
      gsap.set(words, { opacity: 1 });
      return undefined;
    }

    const ctx = gsap.context(() => {
      // Transition bridge expansion
      if (bridgePillRef.current && bridgeLeftRef.current && bridgeRightRef.current) {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: sectionEl,
              start: 'top 86%',
              once: true,
            },
          })
          .fromTo(
            bridgePillRef.current,
            { opacity: 0, scale: 0.9 },
            { opacity: 1, scale: 1, duration: 0.45, ease: 'power2.out' }
          )
          .fromTo(
            [bridgeLeftRef.current, bridgeRightRef.current],
            { scaleX: 0 },
            { scaleX: 1, duration: 0.65, ease: 'power3.out', stagger: 0.08 },
            '-=0.22'
          );
      }

      // Watermark subtle parallax
      if (watermarkRef.current) {
        gsap.to(watermarkRef.current, {
          yPercent: 22,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        });
      }

      // Portrait clip-path editorial reveal
      if (portraitWrapRef.current) {
        gsap.fromTo(
          portraitWrapRef.current,
          { clipPath: 'inset(9% 0% 9% 0% round 24px)', y: 24 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 24px)',
            y: 0,
            duration: 1.0,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: portraitWrapRef.current,
              start: 'top 85%',
              once: true,
            },
          }
        );
      }

      // Scroll-scrubbed word-by-word illumination (reversible on scroll up)
      if (leadBlockRef.current && words.length) {
        gsap.fromTo(
          words,
          { opacity: 0.28 },
          {
            opacity: 1,
            stagger: 0.055,
            ease: 'none',
            scrollTrigger: {
              trigger: leadBlockRef.current,
              start: 'top 86%',
              end: 'bottom 58%',
              scrub: 0.55,
            },
          }
        );
      }
    }, sectionEl);

    return () => ctx.revert();
  }, [ref]);

  const scrollToExperience = (e) => {
    e.preventDefault();
    if (typeof window.__scrollToSection === 'function') {
      window.__scrollToSection('experience');
    } else {
      document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="about" ref={ref} className={styles.about} aria-labelledby="about-heading">
      <div className={styles.bgGrid} aria-hidden="true" />

      {/* Architectural Transition Bridge */}
      <div className={styles.bridge}>
        <span ref={bridgeLeftRef} className={styles.bridgeLineLeft} />
        <div ref={bridgePillRef} className={styles.bridgePill}>
          <span className={styles.bridgeDot} />
          <span>00 / HERO → 01 / ABOUT</span>
        </div>
        <span ref={bridgeRightRef} className={styles.bridgeLineRight} />
      </div>

      <div className={styles.container}>
        {/* Editorial Header */}
        <div className={styles.headerWrap}>
          <div ref={watermarkRef} className={styles.watermark} aria-hidden="true">
            ABOUT
          </div>

          <motion.div
            className={styles.eyebrow}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            <span className={styles.eyebrowDot} />
            <span>01 / ABOUT ME</span>
          </motion.div>

          <h2 id="about-heading" className={styles.headline}>
            <span className={styles.headlineSans}>Engineering with intent.</span>
            <span className={styles.headlineSerif}>Driven by curiosity.</span>
          </h2>

          <p className={styles.intro}>
            Bridging the gap between tactile user interfaces and high-scale resilient backends.
          </p>
        </div>

        {/* Split Layout */}
        <div className={styles.grid}>
          {/* Left Portrait Frame */}
          <div className={styles.portraitCol}>
            <div className={styles.portraitBlueprint}>
              <span>[PORTRAIT.01 // ARCHIVE]</span>
              <span className={styles.blueprintRule} />
              <span>KLEF CSE &apos;27</span>
            </div>

            <div
              ref={portraitCardRef}
              className={styles.portraitCard}
              onMouseEnter={handleEnter}
              onMouseMove={handleMove}
              onMouseLeave={handleLeave}
            >
              <div ref={portraitWrapRef} className={styles.portraitFrame}>
                <Image
                  src="/images/pratyush-portrait.jpg"
                  alt="Pratyush Kumar Pandey — AI Engineer and Full-Stack Developer"
                  fill
                  sizes="(max-width: 768px) 92vw, (max-width: 1200px) 44vw, 480px"
                  className={styles.portraitImg}
                />
                <div className={styles.portraitShade} aria-hidden="true" />
                <div className={styles.portraitSpot} aria-hidden="true" />

                <span className={styles.cornerTL} aria-hidden="true" />
                <span className={styles.cornerTR} aria-hidden="true" />
                <span className={styles.cornerBL} aria-hidden="true" />
                <span className={styles.cornerBR} aria-hidden="true" />

                {/* Populated Status Pill */}
                <div className={styles.statusPill}>
                  <span className={styles.statusDot} />
                  <span>Open to 2026–27 Roles</span>
                </div>

                {/* Populated Bottom Info Pills */}
                <div className={styles.floatingMeta}>
                  <span className={styles.infoPill}>
                    <FiCode aria-hidden="true" />
                    <span>Full-Stack &amp; AI</span>
                  </span>
                  <span className={styles.infoPill}>
                    <FiAward aria-hidden="true" />
                    <span>CGPA 8.62 / 10</span>
                  </span>
                </div>
              </div>

              <div className={styles.metaBar}>
                <span className={styles.metaItem}>
                  <FiMapPin aria-hidden="true" /> Vijayawada, India
                </span>
                <span className={styles.metaDot} aria-hidden="true">·</span>
                <span className={styles.metaItem}>
                  <FiCheck aria-hidden="true" /> System Architecture &amp; LLMs
                </span>
              </div>
            </div>
          </div>

          {/* Right Narrative Column */}
          <div className={styles.contentCol}>
            <div className={styles.kicker}>
              <span className={styles.kickerDot} />
              <span>ENGINEERING PROFILE &amp; PHILOSOPHY</span>
            </div>

            <p ref={leadBlockRef} className={styles.lead}>
              {LEAD_WORDS.map((word, i) => (
                <React.Fragment key={`${word.text}-${i}`}>
                  <span
                    ref={(el) => {
                      leadWordsRef.current[i] = el;
                    }}
                    className={`${styles.leadWord} ${word.strong ? styles.leadStrong : ''}`}
                  >
                    {word.text}
                  </span>{' '}
                </React.Fragment>
              ))}
            </p>

            <p className={styles.story}>
              I build production-ready full-stack systems and AI-powered applications across{' '}
              <strong>Python, Java, JavaScript, TypeScript, and SQL</strong> — shipping with{' '}
              <strong>React.js, Next.js, Node.js, Express.js, WebSockets, MySQL, MongoDB, Firebase, JWT &amp; RBAC</strong>, plus hands-on work in{' '}
              <strong>Generative AI, Prompt Engineering, LLM Evaluation, RAG, Docker, AWS, and CI/CD</strong>.
            </p>

            <p className={styles.story}>
              From designing scalable RESTful APIs and real-time collaborative workspaces to evaluating large language models and leading coding events for 200+ participants, I focus on reliable, clean, high-impact engineering.
            </p>

            {/* Fast-settling animated stats */}
            <div className={styles.statsGrid}>
              {STATS.map((stat) => (
                <div key={stat.label} className={styles.statCard}>
                  <AnimatedCounter
                    target={stat.target}
                    suffix={stat.suffix}
                    decimals={stat.decimals}
                    formatComma={stat.formatComma}
                  />
                  <span className={styles.statLabel}>{stat.label}</span>
                </div>
              ))}
            </div>

            {/* Editorial hairline chips */}
            <div className={styles.chipsRow}>
              {CHIPS.map((chip) => (
                <span key={chip} className={styles.chip}>
                  {chip}
                </span>
              ))}
            </div>

            <div className={styles.actions}>
              <Magnetic>
                <a
                  href={profile.resume}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.btnPrimary}
                  data-cursor="arrow"
                >
                  <FiDownload aria-hidden="true" />
                  <RollingText>Download Résumé</RollingText>
                </a>
              </Magnetic>

              <Magnetic>
                <a
                  href="#experience"
                  onClick={scrollToExperience}
                  className={styles.btnGhost}
                  data-cursor="explore"
                >
                  <RollingText>Explore Journey</RollingText>
                  <FiArrowDown aria-hidden="true" />
                </a>
              </Magnetic>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

export default AboutSection;

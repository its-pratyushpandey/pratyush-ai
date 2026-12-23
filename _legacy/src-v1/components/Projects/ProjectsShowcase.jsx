'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  FiArrowUpRight,
  FiGithub,
  FiTerminal,
  FiMessageCircle,
  FiCheckCircle,
  FiActivity,
  FiZap,
  FiLock,
  FiGlobe,
} from 'react-icons/fi';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { PROJECTS } from '../../data/portfolioData';
import styles from './ProjectsShowcase.module.scss';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/* ==========================================================================
   StaggeredWordReveal Component
   Exact signature typography & animation system from 05 / CREDENTIALS:
   - Word-by-word mask (overflow: hidden)
   - Vertical upward slide (y: "120%" -> "0%")
   - Lightweight vertical slide and opacity reveal
   - Refined cubic-bezier easing [0.22, 1, 0.36, 1]
   - Restrained gradient emphasis per project theme
   ========================================================================== */
function StaggeredWordReveal({
  text,
  className = '',
  delay = 0,
  highlightWords = [],
  gradientWords = [],
  gradientTheme = 'default',
}) {
  const words = text.split(' ');
  return (
    <motion.span
      className={`${styles.staggeredWordWrapper} ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.045,
            delayChildren: delay,
          },
        },
      }}
    >
      {words.map((word, i) => {
        const cleanWord = word.replace(/[^a-zA-Z0-9]/g, '');
        const isHighlight =
          highlightWords.some((h) => h.toLowerCase() === cleanWord.toLowerCase()) ||
          highlightWords.includes(word);
        const isGradient =
          gradientWords.some((g) => g.toLowerCase() === cleanWord.toLowerCase()) ||
          gradientWords.includes(word);

        const gradientClass =
          gradientTheme === 'orange'
            ? styles.wordGradientOrange
            : gradientTheme === 'violet'
            ? styles.wordGradientViolet
            : gradientTheme === 'cyan'
            ? styles.wordGradientCyan
            : styles.wordGradient;

        return (
          <span key={`${word}-${i}`} className={styles.wordMask}>
            <motion.span
              className={`${styles.wordInner} ${isHighlight ? styles.wordHighlight : ''} ${
                isGradient ? gradientClass : ''
              }`}
              variants={{
                hidden: { y: '120%', opacity: 0 },
                visible: {
                  y: '0%',
                  opacity: 1,
                  transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
                },
              }}
            >
              {word}
            </motion.span>
            <span> </span>
          </span>
        );
      })}
    </motion.span>
  );
}

const cogniviewProject = {
  number: '01.',
  name: 'Cogniview',
  titleLine1: 'Cogniview:',
  titleLine2: 'AI Voice Interview Platform',
  gradientWords: ['Voice', 'Interview', 'Placement', 'Platform', 'AI'],
  kicker: 'Voice AI • Interview Practice',
  subtitle: 'Next.js · TypeScript · Firebase · Vapi · REST APIs · Vercel',
  description:
    'Built with Next.js and Vapi to conduct voice-based mock interviews and deployed on Vercel — featuring an LLM-based scoring system that evaluates technical accuracy and communication skills with role-tailored feedback.',
  year: '2026',
  tags: ['Next.js', 'TypeScript', 'Firebase', 'Vapi', 'REST APIs', 'Vercel'],
  accent: '#80e8e0',
  backdropImage: '/images/background.jpg',
  showcaseImage: '/images/projects/cogniview-showcase.png',
  liveUrl: 'https://cogniview-frontend.vercel.app/sign-in',
  githubUrl: 'https://github.com/its-pratyushpandey/cogniview-frontend-.git',
  urlBar: 'cogniview-frontend.vercel.app/sign-in',
  prompt: 'Evaluate candidate response on distributed consensus, system tradeoffs, and communication depth.',
  scores: [
    { label: 'Problem Solving', value: '96%', pct: 96 },
    { label: 'Technical Depth', value: '94%', pct: 94 },
    { label: 'Voice Response', value: '95%', pct: 95 },
  ],
};

const nexthireProject = {
  number: '02.',
  name: 'NextHire',
  titleLine1: 'NextHire:',
  titleLine2: 'AI Job Portal',
  gradientWords: ['Job', 'Portal', 'Recruitment', 'Workspace', 'AI'],
  kicker: 'AI Job Portal • Real-Time Systems',
  subtitle: 'React.js · Node.js · Express.js · MongoDB · JWT · WebSockets',
  description:
    'Designed Express.js REST APIs with optimized MongoDB queries, JWT authentication, and RBAC for recruiters and applicants — plus a resume parser, semantic job search, and real-time WebSockets messaging.',
  year: '2025',
  tags: ['React.js', 'Express.js', 'MongoDB', 'JWT / RBAC', 'WebSockets'],
  accent: '#9b8cff',
  backdropImage: '/images/background2.jpg',
  showcaseImage: '/images/projects/nexthire-showcase.png',
  liveUrl: 'https://nexthireap.netlify.app/',
  githubUrl: 'https://github.com/its-pratyushpandey/NextHire.git',
  urlBar: 'nexthireap.netlify.app',
  candidate: {
    name: 'Eren Yeager',
    role: 'Senior Full-Stack Engineer',
    location: 'Berlin, DE • Remote',
    score: '98% MATCH',
    badge: 'VERIFIED TALENT',
  },
  chat: 'Recruiter: "Your distributed systems architecture test was exceptional! Let\'s schedule the interview."',
  graphHeights: [38, 70, 52, 94, 76, 98, 82, 88],
};

const codesyncProject = {
  number: '03.',
  name: 'CodeSync',
  titleLine1: 'CodeSync:',
  titleLine2: 'Collaborative Code Editor',
  gradientWords: ['Collaborative', 'Code', 'Editor', 'Workspace', 'AI'],
  kicker: 'Collaborative Systems • AI Assistance',
  subtitle: 'Python · Django · MongoDB · Socket.IO · JWT',
  description:
    'A Django-powered shared coding editor with JWT authentication and Socket.IO multi-browser synchronization — integrated with chat, video calls, and AI code suggestions inside the workspace.',
  year: '2025',
  tags: ['Python', 'Django', 'MongoDB', 'Socket.IO', 'JWT'],
  accent: '#43e8b3',
  backdropImage: '/images/myprofile.png',
  liveUrl: 'mailto:pratyush.me.ai@gmail.com?subject=CodeSync%20Demo%20Request',
  githubUrl: 'https://github.com/its-pratyushpandey',
  urlBar: 'codesync.dev/workspace/collab',
  collaborators: [
    { name: 'Pratyush', role: 'Owner / Host', color: '#43e8b3' },
    { name: 'Alex K.', role: 'Collaborator', color: '#55abf5' },
    { name: 'Elena R.', role: 'Reviewer', color: '#ff9671' },
  ],
  latency: '18ms',
  aiSuggestion: 'LLM Copilot: Refactored async event handler to use Socket.IO non-blocking broadcast.',
};

export default function ProjectsShowcase({ onOpenCaseStudy }) {
  const sectionRef = useRef(null);
  const watermarkRef = useRef(null);
  const [hoveredIndexId, setHoveredIndexId] = React.useState(null);

  const openCase = (id) => {
    const found = PROJECTS.find((p) => p.id === id);
    if (found && onOpenCaseStudy) onOpenCaseStudy(found);
  };

  // Cogniview (Project 01) refs
  const cogniviewCardRef = useRef(null);
  const cogniviewViewportWrapRef = useRef(null);
  const cogniviewViewportRef = useRef(null);
  const cogniviewBackdropImgRef = useRef(null);
  const desktopWindowRef = useRef(null);
  const dashboardWindowRef = useRef(null);
  const mobileMockupRef = useRef(null);

  // NextHire (Project 02) refs
  const nexthireCardRef = useRef(null);
  const nexthireViewportWrapRef = useRef(null);
  const nexthireViewportRef = useRef(null);
  const nexthireBackdropImgRef = useRef(null);
  const nexthireNumberRef = useRef(null);

  // CodeSync (Project 03) refs
  const ariseCardRef = useRef(null);
  const ariseViewportWrapRef = useRef(null);
  const ariseViewportRef = useRef(null);
  const ariseBackdropImgRef = useRef(null);
  const ariseNumberRef = useRef(null);

  // Footer CTA ref
  const viewMoreRef = useRef(null);

  // 3D Tilt handlers (CSS Variables + rAF throttle + cached bounds to avoid forced layout)
  const tiltCacheRef = useRef({ rect: null, rafId: 0, target: null, x: 0, y: 0 });
  const handleMouseMove = (ref) => (e) => {
    const el = ref.current;
    if (!el || (typeof window !== 'undefined' && window.innerWidth <= 900)) return;
    const cache = tiltCacheRef.current;
    if (cache.target !== el || !cache.rect) {
      cache.target = el;
      cache.rect = el.getBoundingClientRect();
    }
    cache.x = e.clientX;
    cache.y = e.clientY;
    if (cache.rafId) return;
    cache.rafId = requestAnimationFrame(() => {
      cache.rafId = 0;
      const rect = cache.rect;
      if (!rect || !cache.target) return;
      const rotX = (0.5 - (cache.y - rect.top) / rect.height) * 8;
      const rotY = ((cache.x - rect.left) / rect.width - 0.5) * 8;
      cache.target.style.setProperty('--tilt-x', `${rotX.toFixed(2)}deg`);
      cache.target.style.setProperty('--tilt-y', `${rotY.toFixed(2)}deg`);
    });
  };

  const handleMouseLeave = (ref) => () => {
    const cache = tiltCacheRef.current;
    if (cache.rafId) {
      cancelAnimationFrame(cache.rafId);
      cache.rafId = 0;
    }
    cache.rect = null;
    cache.target = null;
    if (!ref.current) return;
    ref.current.style.setProperty('--tilt-x', '0deg');
    ref.current.style.setProperty('--tilt-y', '0deg');
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isReducedMotion) return;

    const ctx = gsap.context(() => {
      // 1. Watermark subtle scroll-linked parallax
      if (watermarkRef.current && sectionRef.current) {
        gsap.to(watermarkRef.current, {
          yPercent: 24,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      }

      // 2. Featured Project 01 — Cogniview
      if (cogniviewCardRef.current) {
        // Coordinated clip-path & scale reveal on viewport wrap
        const cogniviewTl = gsap.timeline({
          scrollTrigger: {
            trigger: cogniviewViewportWrapRef.current || cogniviewCardRef.current,
            start: 'top 82%',
            once: true,
          },
        });

        cogniviewTl
          .fromTo(
            cogniviewViewportWrapRef.current,
            { clipPath: 'inset(10% 0% 10% 0% round 24px)', opacity: 0.8 },
            { clipPath: 'inset(0% 0% 0% 0% round 32px)', opacity: 1, duration: 1.1, ease: 'power3.out' }
          )
          .fromTo(
            cogniviewBackdropImgRef.current,
            { scale: 1.05 },
            { scale: 1.0, duration: 1.25, ease: 'power2.out' },
            '<'
          );

        // Depth parallax across scroll
        if (desktopWindowRef.current) {
          gsap.to(desktopWindowRef.current, {
            y: -18,
            force3D: true,
            ease: 'none',
            scrollTrigger: {
              trigger: cogniviewCardRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          });
        }
        if (dashboardWindowRef.current) {
          gsap.to(dashboardWindowRef.current, {
            y: -38,
            force3D: true,
            ease: 'none',
            scrollTrigger: {
              trigger: cogniviewCardRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.2,
            },
          });
        }
        if (mobileMockupRef.current) {
          gsap.to(mobileMockupRef.current, {
            y: -54,
            force3D: true,
            ease: 'none',
            scrollTrigger: {
              trigger: cogniviewCardRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.4,
            },
          });
        }
      }

      // 3. Project 02 — NextHire
      if (nexthireCardRef.current) {
        gsap.fromTo(
          nexthireViewportWrapRef.current,
          { clipPath: 'inset(10% 0% 10% 0% round 20px)', opacity: 0.8 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 26px)',
            opacity: 1,
            duration: 1.05,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: nexthireViewportWrapRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        );

        gsap.fromTo(
          nexthireBackdropImgRef.current,
          { scale: 1.05 },
          {
            scale: 1.0,
            duration: 1.15,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: nexthireViewportWrapRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        );

        // Project number parallax scrub
        if (nexthireNumberRef.current) {
          gsap.to(nexthireNumberRef.current, {
            y: 32,
            ease: 'none',
            scrollTrigger: {
              trigger: nexthireCardRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          });
        }
      }

      // 4. Project 03 — CodeSync (Mint Teal Identity)
      if (ariseCardRef.current) {
        gsap.fromTo(
          ariseViewportWrapRef.current,
          { clipPath: 'inset(10% 0% 10% 0% round 20px)', opacity: 0.8 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 26px)',
            opacity: 1,
            duration: 1.05,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: ariseViewportWrapRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        );

        gsap.fromTo(
          ariseBackdropImgRef.current,
          { scale: 1.05 },
          {
            scale: 1.0,
            duration: 1.15,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: ariseViewportWrapRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        );

        // Project number parallax scrub
        if (ariseNumberRef.current) {
          gsap.to(ariseNumberRef.current, {
            y: 32,
            ease: 'none',
            scrollTrigger: {
              trigger: ariseCardRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          });
        }
      }

      // 5. Centered "View More Projects" CTA Reveal
      if (viewMoreRef.current) {
        gsap.fromTo(
          viewMoreRef.current,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: viewMoreRef.current,
              start: 'top 92%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={sectionRef}
      className={styles.projectsContainer}
      aria-label="Selected Production Projects Showcase"
    >
      {/* Ambient Lighting Spheres */}
      <div className={styles.ambientOrbTop} aria-hidden="true" />
      <div className={styles.ambientOrbBottom} aria-hidden="true" />

      {/* ====================================================================
          SECTION INTRODUCTION (EXACT SAME STYLE AS 05 / CREDENTIALS)
          - Giant Watermark: PROJECTS
          - Eyebrow: 03 / SELECTED WORK with pulsing dot
          - Multi-line headline with StaggeredWordReveal & gradient emphasis
          - Supporting Intro paragraph
          ==================================================================== */}
      <div className={styles.editorialHeaderWrap}>
        {/* Background Ghost Watermark Title */}
        <div ref={watermarkRef} className={styles.sectionWatermark} aria-hidden="true">
          PROJECTS
        </div>

        {/* Eyebrow Badge with Glowing Dot */}
        <motion.div
          className={styles.editorialEyebrow}
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <span className={styles.editorialEyebrowDot} />
          <span>03 / SELECTED WORK</span>
        </motion.div>

        {/* Staggered Multi-Line Animated Headline */}
        <h2 className={styles.editorialHeadline}>
          <span className={styles.editorialHeadlineLine1}>
            <StaggeredWordReveal text="Selected Work" />
          </span>
          <span className={styles.editorialHeadlineLine2}>
            <StaggeredWordReveal
              text="Products I've built to solve real problems."
              delay={0.15}
              gradientWords={['solve', 'real', 'problems.']}
            />
          </span>
        </h2>

        {/* Subtitle / Intro paragraph */}
        <motion.p
          className={styles.editorialIntro}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.2 }}
        >
          A selection of production systems where product thinking meets engineering craft.
        </motion.p>

        {/* Scope & Category Badges */}
        <motion.div
          className={styles.sectionChipsRow}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.28 }}
        >
          <span className={styles.categoryChip}>
            <span className={styles.chipDot} /> 03 Production Deployments
          </span>
          <span className={styles.categoryChip}>
            <span className={styles.chipDot} /> Speech AI &amp; LLM Systems
          </span>
          <span className={styles.categoryChip}>
            <span className={styles.chipDot} /> Sub-50ms Real-Time Sockets
          </span>
          <span className={styles.categoryChip}>
            <span className={styles.chipDot} /> 2025 — 2026
          </span>
        </motion.div>
      </div>

      {/* Signature Split-Title Editorial Index Ribbon */}
      <div className={styles.indexRibbon} aria-label="Project quick index">
        {PROJECTS.map((proj) => {
          const isHovered = hoveredIndexId === proj.id;
          return (
            <button
              key={proj.id}
              type="button"
              className={`${styles.indexRow} ${isHovered ? styles.indexRowHovered : ''}`}
              style={{ '--row-accent': proj.accent }}
              onMouseEnter={() => setHoveredIndexId(proj.id)}
              onMouseLeave={() => setHoveredIndexId(null)}
              onClick={() => openCase(proj.id)}
              data-cursor="case"
            >
              <span className={styles.indexNum}>{proj.number}</span>
              <span className={styles.indexTitleGroup}>
                <span className={styles.indexTitlePart}>{proj.name}</span>
                <span className={styles.indexThumbWrap} aria-hidden="true">
                  {proj.showcaseImage ? (
                    <Image
                      src={proj.showcaseImage}
                      alt=""
                      width={120}
                      height={68}
                      className={styles.indexThumbImg}
                    />
                  ) : (
                    <span className={styles.indexThumbIde}>
                      <i />
                      <i />
                      <i />
                    </span>
                  )}
                </span>
                <span className={styles.indexTitleSerif}>
                  {proj.id === 'cogniview'
                    ? 'Voice AI'
                    : proj.id === 'nexthire'
                    ? 'Hiring OS'
                    : 'Live IDE'}
                </span>
              </span>
              <span className={styles.indexRight}>
                <span className={styles.indexYear}>{proj.year}</span>
                <span className={styles.indexArrow}>
                  Case Study <FiArrowUpRight aria-hidden="true" />
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* ====================================================================
          STAGE LIST (PROJECTS 01, 02, 03)
          ==================================================================== */}
      <div className={styles.stageList}>
        {/* ------------------------------------------------------------------
            PROJECT 01 — COGNIVIEW (Big Screen Multi-Layered Showcase)
            ------------------------------------------------------------------ */}
        <article
          ref={cogniviewCardRef}
          className={styles.bigScreenProject}
          style={{ '--stage-accent': cogniviewProject.accent }}
        >
          {/* Big Screen Viewport with Clip-Path Wrap */}
          <div
            ref={cogniviewViewportWrapRef}
            className={styles.bigScreenViewportWrap}
            data-cursor="case"
            onClick={() => openCase('cogniview')}
            role="button"
            tabIndex={0}
            aria-label="Open Cogniview case study"
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openCase('cogniview');
              }
            }}
          >
            <div
              ref={cogniviewViewportRef}
              className={styles.bigScreenViewport}
              onMouseMove={handleMouseMove(cogniviewViewportRef)}
              onMouseLeave={handleMouseLeave(cogniviewViewportRef)}
            >
              {/* Photorealistic Backdrop */}
              <div ref={cogniviewBackdropImgRef} className={styles.bigScreenBackdrop}>
                <Image
                  src={cogniviewProject.backdropImage}
                  alt=""
                  fill
                  sizes="100vw"
                />
              </div>
              <div className={styles.bigScreenLighting} aria-hidden="true" />
              <div className={styles.studioAuraCyan} aria-hidden="true" />
              <div className={styles.studioAuraViolet} aria-hidden="true" />

              {/* Floating Top-Right Circular Arrow Button */}
              <a
                href={cogniviewProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.bigScreenArrowBtn}
                aria-label={`Open ${cogniviewProject.name} live project in new tab`}
                title={`Open ${cogniviewProject.name} live project`}
              >
                <FiArrowUpRight />
              </a>

              {/* Multi-Layered 3D Stage */}
              <div className={styles.multiLayerStage}>
                {/* Hero Desktop Browser Window */}
                <div ref={desktopWindowRef} className={styles.masterDesktopWindow}>
                  <div className={styles.windowTopBar}>
                    <div className={styles.windowDots}>
                      <span />
                      <span />
                      <span />
                    </div>
                    <a
                      href={cogniviewProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.windowUrlPill}
                      title="Open Cogniview Live Platform"
                    >
                      <FiLock className={styles.lockIcon} />
                      <span>https://{cogniviewProject.urlBar}</span>
                      <FiArrowUpRight className={styles.urlExternalIcon} />
                    </a>
                    <div className={styles.windowRightActions}>
                      <span className={styles.activePillDot}>
                        <span className={styles.recDot} />
                        <span>Live Platform</span>
                      </span>
                    </div>
                  </div>

                  <a
                    href={cogniviewProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.screenshotFrameLink}
                    aria-label="View Cogniview live application"
                  >
                    <div className={styles.screenshotFrame}>
                      <Image
                        src={cogniviewProject.showcaseImage}
                        alt="Cogniview - AI Voice Interview & Placement Prep Platform"
                        width={1024}
                        height={520}
                        className={styles.showcaseScreenshot}
                      />
                      <div className={styles.screenshotHoverOverlay}>
                        <span className={styles.screenshotHoverPill}>
                          <span>Open Live Application</span>
                          <FiArrowUpRight />
                        </span>
                      </div>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Details Below Viewport — With Rich Text Animations */}
          <div className={styles.bigScreenMeta}>
            <div className={styles.metaTopCapsuleRow}>
              <span className={styles.yearPillFilled}>{cogniviewProject.year}</span>
              <span className={styles.projectCategoryPill}>
                <span className={styles.projectCategoryDot} />
                {cogniviewProject.kicker}
              </span>
              <motion.div
                className={styles.pillsRow}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: 0.04 } },
                }}
              >
                {cogniviewProject.tags.map((tag) => (
                  <motion.span
                    key={tag}
                    className={styles.tagPill}
                    variants={{
                      hidden: { opacity: 0, scale: 0.9, y: 10 },
                      visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.35 } },
                    }}
                    whileHover={{ y: -3, scale: 1.05 }}
                  >
                    {tag}
                  </motion.span>
                ))}
              </motion.div>
            </div>

            {/* Editorial Project Title with StaggeredWordReveal & Gradient Emphasis */}
            <h3 className={styles.stageTitle}>
              <span className={styles.stageTitleLine1}>
                <StaggeredWordReveal text={cogniviewProject.titleLine1} />
              </span>
              <span className={styles.stageTitleLine2}>
                <StaggeredWordReveal
                  text={cogniviewProject.titleLine2}
                  delay={0.1}
                  gradientWords={cogniviewProject.gradientWords}
                  gradientTheme="cyan"
                />
              </span>
            </h3>

            {/* Subtitle with Masked Words */}
            <p className={styles.stageSubtitle}>
              <StaggeredWordReveal text={cogniviewProject.subtitle} delay={0.16} />
            </p>

            {/* Description Paragraph with Motion Fade */}
            <motion.p
              className={styles.stageDesc}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.2 }}
            >
              {cogniviewProject.description}
            </motion.p>

            <motion.div
              className={styles.stageActions}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.25 }}
            >
              <motion.button
                type="button"
                onClick={() => openCase('cogniview')}
                className={styles.actionBtnCase}
                data-cursor="case"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>Read Case Study</span>
                <FiArrowUpRight />
              </motion.button>
              <motion.a
                href={cogniviewProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.actionBtnPrimary}
                data-cursor="arrow"
                aria-label={`View live demo of ${cogniviewProject.name}`}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>View Live Demo</span>
                <FiArrowUpRight />
              </motion.a>
              <motion.a
                href={cogniviewProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.actionBtnOutline}
                data-cursor="arrow"
                aria-label={`GitHub source repository for ${cogniviewProject.name}`}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <FiGithub />
                <span>GitHub Repository</span>
              </motion.a>
            </motion.div>
          </div>
        </article>

        {/* ------------------------------------------------------------------
            PROJECT 02 — NEXTHIRE (Split: Preview Left, Details Right)
            ------------------------------------------------------------------ */}
        <article
          ref={nexthireCardRef}
          className={styles.splitProject}
          style={{ '--stage-accent': nexthireProject.accent }}
        >
          <div className={styles.splitGrid}>
            {/* Visual Column (Left) */}
            <div className={styles.splitVisualCol}>
              <div
                ref={nexthireViewportWrapRef}
                className={styles.splitViewportWrap}
                data-cursor="case"
                onClick={() => openCase('nexthire')}
                role="button"
                tabIndex={0}
                aria-label="Open NextHire case study"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openCase('nexthire');
                  }
                }}
              >
                <div
                  ref={nexthireViewportRef}
                  className={styles.splitViewport}
                  onMouseMove={handleMouseMove(nexthireViewportRef)}
                  onMouseLeave={handleMouseLeave(nexthireViewportRef)}
                >
                  <div ref={nexthireBackdropImgRef} className={styles.splitBackdrop}>
                    <Image
                      src={nexthireProject.backdropImage}
                      alt=""
                      fill
                      sizes="(max-width: 1024px) 100vw, 55vw"
                    />
                  </div>
                  <div className={styles.splitLighting} aria-hidden="true" />
                  <div className={styles.splitStudioOrb} aria-hidden="true" />

                  {/* Glassmorphic App Window */}
                  <div className={styles.splitAppWindow}>
                    <div className={styles.windowTopBar}>
                      <div className={styles.windowDots}>
                        <span />
                        <span />
                        <span />
                      </div>
                      <a
                        href={nexthireProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.windowUrlPill}
                        title="Open NextHire Live Platform"
                      >
                        <FiLock className={styles.lockIcon} />
                        <span>https://{nexthireProject.urlBar}</span>
                        <FiArrowUpRight className={styles.urlExternalIcon} />
                      </a>
                      <div className={styles.windowRightActions}>
                        <span className={styles.activePillDotViolet}>
                          <span className={styles.recDotViolet} />
                          <span>Live Platform</span>
                        </span>
                      </div>
                    </div>

                    <a
                      href={nexthireProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.screenshotFrameLink}
                      aria-label="View NextHire live platform"
                    >
                      <div className={styles.screenshotFrameNextHire}>
                        <Image
                          src={nexthireProject.showcaseImage}
                          alt="NextHire - AI Recruitment and Job Discovery Platform"
                          width={1024}
                          height={554}
                          className={styles.showcaseScreenshot}
                        />
                        <div className={styles.screenshotHoverOverlay}>
                          <span className={styles.screenshotHoverPill}>
                            <span>Open Live Platform</span>
                            <FiArrowUpRight />
                          </span>
                        </div>
                      </div>
                    </a>
                  </div>

                  {/* Floating Interactive "View ↗" Badge */}
                  <a
                    href={nexthireProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.floatingViewBadge}
                    aria-label={`View ${nexthireProject.name} live`}
                    title={`View ${nexthireProject.name} live`}
                  >
                    View ↗
                  </a>
                </div>
              </div>
            </div>

            {/* Details Column (Right) */}
            <div className={styles.splitInfoCol}>
              <div ref={nexthireNumberRef} className={styles.splitNumber}>
                {nexthireProject.number}
              </div>

              <div className={styles.metaTopCapsuleRow}>
                <span className={styles.yearPillFilled}>{nexthireProject.year}</span>
                <span className={styles.projectCategoryPill}>
                  <span className={styles.projectCategoryDot} />
                  {nexthireProject.kicker}
                </span>
                <motion.div
                  className={styles.pillsRow}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={{
                    hidden: {},
                    visible: { transition: { staggerChildren: 0.04 } },
                  }}
                >
                  {nexthireProject.tags.map((tag) => (
                    <motion.span
                      key={tag}
                      className={styles.tagPill}
                      variants={{
                        hidden: { opacity: 0, scale: 0.9, y: 10 },
                        visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.35 } },
                      }}
                      whileHover={{ y: -3, scale: 1.05 }}
                    >
                      {tag}
                    </motion.span>
                  ))}
                </motion.div>
              </div>

              {/* Editorial Project Title with StaggeredWordReveal & Gradient Emphasis */}
              <h3 className={styles.stageTitle}>
                <span className={styles.stageTitleLine1}>
                  <StaggeredWordReveal text={nexthireProject.titleLine1} />
                </span>
                <span className={styles.stageTitleLine2}>
                  <StaggeredWordReveal
                    text={nexthireProject.titleLine2}
                    delay={0.1}
                    gradientWords={nexthireProject.gradientWords}
                    gradientTheme="violet"
                  />
                </span>
              </h3>

              {/* Subtitle with Masked Words */}
              <p className={styles.stageSubtitle}>
                <StaggeredWordReveal text={nexthireProject.subtitle} delay={0.16} />
              </p>

              {/* Description Paragraph with Motion Fade */}
              <motion.p
                className={styles.stageDesc}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: 0.2 }}
              >
                {nexthireProject.description}
              </motion.p>

              <motion.div
                className={styles.stageActions}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.25 }}
              >
                <motion.button
                  type="button"
                  onClick={() => openCase('nexthire')}
                  className={styles.actionBtnCase}
                  data-cursor="case"
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>Read Case Study</span>
                  <FiArrowUpRight />
                </motion.button>
                <motion.a
                  href={nexthireProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.actionBtnPrimary}
                data-cursor="arrow"
                  aria-label={`View live demo of ${nexthireProject.name}`}
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>View Live Demo</span>
                  <FiArrowUpRight />
                </motion.a>
                <motion.a
                  href={nexthireProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.actionBtnOutline}
                data-cursor="arrow"
                  aria-label={`GitHub source repository for ${nexthireProject.name}`}
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <FiGithub />
                  <span>GitHub Repository</span>
                </motion.a>
              </motion.div>
            </div>
          </div>
        </article>

        {/* ------------------------------------------------------------------
            PROJECT 03 — CODESYNC (Split: Details Left, Preview Right - Mint Teal)
            ------------------------------------------------------------------ */}
        <article
          ref={ariseCardRef}
          className={styles.splitProject}
          style={{ '--stage-accent': codesyncProject.accent }}
        >
          <div className={`${styles.splitGrid} ${styles.splitGridReversed}`}>
            {/* Visual Column (Right on desktop) */}
            <div className={styles.splitVisualCol}>
              <div
                ref={ariseViewportWrapRef}
                className={styles.splitViewportWrap}
                data-cursor="case"
                onClick={() => openCase('codesync')}
                role="button"
                tabIndex={0}
                aria-label="Open CodeSync case study"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openCase('codesync');
                  }
                }}
              >
                <div
                  ref={ariseViewportRef}
                  className={styles.splitViewport}
                  onMouseMove={handleMouseMove(ariseViewportRef)}
                  onMouseLeave={handleMouseLeave(ariseViewportRef)}
                >
                  <div ref={ariseBackdropImgRef} className={styles.codesyncIdeBackdrop} aria-hidden="true" />
                  <div className={styles.splitLighting} aria-hidden="true" />
                  <div className={styles.splitStudioOrb} aria-hidden="true" />

                  {/* Glassmorphic App Window */}
                  <div className={styles.splitAppWindow}>
                    <div className={styles.windowTopBar}>
                      <div className={styles.windowDots}>
                        <span />
                        <span />
                        <span />
                      </div>
                      <div className={styles.windowUrlPill}>
                        <FiTerminal />
                        <span>https://{codesyncProject.urlBar}</span>
                      </div>
                    </div>

                    <div className={styles.ariseCanvas}>
                      <div className={styles.ariseHeaderRow}>
                        <span className={styles.atsStatusBadge}>
                          <span className={styles.livePulseDotCoral} style={{ background: '#43e8b3', boxShadow: '0 0 10px #43e8b3' }} />
                          <span>CodeSync Engine v2.0 • 3 Peers Live</span>
                        </span>
                        <span className={styles.atsVerifiedTag}>
                          <FiCheckCircle style={{ marginRight: 4 }} /> Sync: {codesyncProject.latency}
                        </span>
                      </div>

                      <div className={styles.atsScoreBox}>
                        <div className={styles.atsLeftBlock}>
                          <div className={styles.circleGaugeWrap}>
                            <div className={styles.circleGauge}>
                              <span className={styles.circleGaugeNum}>03</span>
                              <span className={styles.circleGaugeSub}>Peers</span>
                            </div>
                          </div>
                          <div className={styles.atsBio}>
                            <span className={styles.atsBioTitle}>Python + Django + Socket.IO</span>
                            <span className={styles.atsBioRole}>Synchronized Multi-Cursor Canvas</span>
                            <span className={styles.atsBioBench}>Sub-50ms Keystroke Sync &bull; JWT RBAC</span>
                          </div>
                        </div>
                      </div>

                      <div className={styles.keywordSection}>
                        <div className={styles.keywordSectionLabel}>Active Room Collaborators:</div>
                        <div className={styles.keywordChips}>
                          {codesyncProject.collaborators.map((c) => (
                            <span key={c.name} className={styles.kwPill}>
                              <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: c.color, display: 'inline-block', marginRight: 6 }} />
                              {c.name} ({c.role})
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className={styles.aiTipBox}>
                        <span className={styles.aiTipSparkle}>✦ AI Copilot:</span>
                        <span>{codesyncProject.aiSuggestion}</span>
                      </div>
                    </div>
                  </div>

                  {/* Floating Interactive "View ↗" Badge */}
                  <a
                    href={codesyncProject.liveUrl}
                    className={styles.floatingViewBadge}
                    aria-label={`View ${codesyncProject.name} live`}
                    title={`View ${codesyncProject.name} live`}
                  >
                    View ↗
                  </a>
                </div>
              </div>
            </div>

            {/* Details Column (Left on desktop) */}
            <div className={styles.splitInfoCol}>
              <div ref={ariseNumberRef} className={styles.splitNumber}>
                {codesyncProject.number}
              </div>

              <div className={styles.metaTopCapsuleRow}>
                <span className={styles.yearPillFilled}>{codesyncProject.year}</span>
                <span className={styles.projectCategoryPill}>
                  <span className={styles.projectCategoryDot} />
                  {codesyncProject.kicker}
                </span>
                <motion.div
                  className={styles.pillsRow}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={{
                    hidden: {},
                    visible: { transition: { staggerChildren: 0.04 } },
                  }}
                >
                  {codesyncProject.tags.map((tag) => (
                    <motion.span
                      key={tag}
                      className={styles.tagPill}
                      variants={{
                        hidden: { opacity: 0, scale: 0.9, y: 10 },
                        visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.35 } },
                      }}
                      whileHover={{ y: -3, scale: 1.05 }}
                    >
                      {tag}
                    </motion.span>
                  ))}
                </motion.div>
              </div>

              {/* Editorial Project Title with StaggeredWordReveal & Mint Teal Gradient */}
              <h3 className={styles.stageTitle}>
                <span className={styles.stageTitleLine1}>
                  <StaggeredWordReveal text={codesyncProject.titleLine1} />
                </span>
                <span className={styles.stageTitleLine2}>
                  <StaggeredWordReveal
                    text={codesyncProject.titleLine2}
                    delay={0.1}
                    gradientWords={codesyncProject.gradientWords}
                    gradientTheme="cyan"
                  />
                </span>
              </h3>

              {/* Subtitle with Masked Words */}
              <p className={styles.stageSubtitle}>
                <StaggeredWordReveal text={codesyncProject.subtitle} delay={0.16} />
              </p>

              {/* Description Paragraph with Motion Fade */}
              <motion.p
                className={styles.stageDesc}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: 0.2 }}
              >
                {codesyncProject.description}
              </motion.p>

              <motion.div
                className={styles.stageActions}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.25 }}
              >
                <motion.button
                  type="button"
                  onClick={() => openCase('codesync')}
                  className={styles.actionBtnCase}
                  data-cursor="case"
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>Read Case Study</span>
                  <FiArrowUpRight />
                </motion.button>
                <motion.a
                  href={codesyncProject.liveUrl}
                  className={styles.actionBtnPrimary}
                data-cursor="arrow"
                  aria-label={`Discuss ${codesyncProject.name}`}
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>Discuss Project</span>
                  <FiArrowUpRight />
                </motion.a>
                <motion.a
                  href={codesyncProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.actionBtnOutline}
                data-cursor="arrow"
                  aria-label={`GitHub source for ${codesyncProject.name}`}
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <FiGithub />
                  <span>GitHub Profile</span>
                </motion.a>
              </motion.div>
            </div>
          </div>
        </article>
      </div>

      {/* ====================================================================
          CENTERED "VIEW MORE PROJECTS" PILL BUTTON
          ==================================================================== */}
      <div ref={viewMoreRef} className={styles.viewMoreContainer}>
        <motion.a
          href="https://github.com/its-pratyushpandey"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.viewMoreBtn}
          aria-label="View more projects on GitHub"
          whileHover={{ y: -3, scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
        >
          <span>View More Projects</span>
          <FiArrowUpRight />
        </motion.a>
      </div>
    </div>
  );
}

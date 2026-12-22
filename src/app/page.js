'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import styles from './page.module.scss';
import { EXPERIENCE, PROFILE } from '../data/portfolioData';
import SmoothScrollProvider from '../components/Motion/SmoothScrollProvider';
import Preloader from '../components/Preloader';
import NovaHero from '../components/Landing/NovaHero';
import AdaptiveDock from '../components/Navigation/AdaptiveDock';
import BackToTopRing from '../components/Navigation/BackToTopRing';
import InteractiveCursor from '../components/Motion/InteractiveCursor';
import AboutSection from '../components/About/AboutSection';
import SkillsSection from '../components/Skills/SkillsSection';
import PhilosophyInterlude from '../components/Motion/PhilosophyInterlude';
import ProjectsShowcase from '../components/Projects/ProjectsShowcase';
import ProjectCaseStudyModal from '../components/Projects/ProjectCaseStudyModal';
import ExperienceTimeline from '../components/Experience/ExperienceTimeline';
import CredentialsSection from '../components/Credentials/CredentialsSection';
import KineticMarqueeBand from '../components/Motion/KineticMarqueeBand';
import ContactSection from '../components/Contact';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const THEME_COLORS = {
  hero: '#050609',
  about: '#f4f6fa',
  skills: '#eef2f7',
  work: '#050609',
  journey: '#f3f5fa',
  credentials: '#ebf1f8',
  contact: '#07080d',
};

function SectionTitle({ watermark, eyebrow, line1, line2, intro }) {
  return (
    <div className={styles.editorialHeaderWrap}>
      {watermark && (
        <div className={styles.sectionWatermark} aria-hidden="true">
          {watermark}
        </div>
      )}
      {eyebrow && (
        <motion.div
          className={styles.editorialEyebrow}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <span className={styles.editorialEyebrowDot} />
          <span>{eyebrow}</span>
        </motion.div>
      )}
      <h2 className={styles.editorialHeadline}>
        <span className={styles.editorialLineSans}>{line1}</span>
        <span className={styles.editorialLineSerif}>{line2}</span>
      </h2>
      {intro && <p className={styles.editorialIntro}>{intro}</p>}
    </div>
  );
}

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [preloaderRemoved, setPreloaderRemoved] = useState(false);
  const [activeCaseStudy, setActiveCaseStudy] = useState(null);

  const mainRef = useRef(null);
  const scrollProgressRef = useRef(null);
  const snapZoneRef = useRef(null);
  const heroSectionRef = useRef(null);
  const aboutSectionRef = useRef(null);
  const skillsSectionRef = useRef(null);
  const workSectionRef = useRef(null);
  const experienceSectionRef = useRef(null);
  const credentialsSectionRef = useRef(null);
  const contactSectionRef = useRef(null);

  const handleFinishLoading = useCallback((instant = false) => {
    setIsLoading(false);
    document.body.classList.remove('is-loading');
    try {
      sessionStorage.setItem('portfolio_visited', 'true');
    } catch (e) {
      /* noop */
    }
    if (instant) {
      setPreloaderRemoved(true);
    } else {
      window.setTimeout(() => setPreloaderRemoved(true), 680);
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let alreadyVisited = false;
    try {
      alreadyVisited = sessionStorage.getItem('portfolio_visited') === 'true';
    } catch (e) {
      alreadyVisited = false;
    }

    if (prefersReduced || alreadyVisited) {
      handleFinishLoading(true);
      return undefined;
    }

    window.scrollTo(0, 0);
    document.body.classList.add('is-loading');

    const failsafeTimer = window.setTimeout(() => {
      handleFinishLoading();
    }, 2200);

    return () => {
      window.clearTimeout(failsafeTimer);
      document.body.classList.remove('is-loading');
    };
  }, [handleFinishLoading]);

  // GPU-composited top scroll progress bar
  useEffect(() => {
    let ticking = false;
    const updateProgress = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const bar = scrollProgressRef.current;
          if (bar) {
            const scrollable = document.documentElement.scrollHeight - window.innerHeight;
            const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
            bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  // Section-driven smooth theme background transitions
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const snapZone = snapZoneRef.current;
    const heroEl = heroSectionRef.current;
    const aboutEl = aboutSectionRef.current;
    const skillsEl = skillsSectionRef.current;
    const workEl = workSectionRef.current;
    const experienceEl = experienceSectionRef.current;
    const credentialsEl = credentialsSectionRef.current;
    const contactEl = contactSectionRef.current;
    if (
      !snapZone ||
      !heroEl ||
      !aboutEl ||
      !skillsEl ||
      !workEl ||
      !experienceEl ||
      !credentialsEl ||
      !contactEl
    ) {
      return undefined;
    }

    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let lastAppliedTheme = '';

    const applyTheme = (themeName, animate = true, customColor = null, journeyStation = null) => {
      const targetColor = customColor || THEME_COLORS[themeName] || '#050609';
      const stateKey =
        themeName === 'journey' ? `journey:${journeyStation ?? ''}:${targetColor}` : themeName;
      if (stateKey === lastAppliedTheme) return;
      lastAppliedTheme = stateKey;

      snapZone.setAttribute('data-snap-theme', themeName);
      if (themeName === 'journey' && journeyStation !== null) {
        snapZone.setAttribute('data-journey-station', String(journeyStation));
      } else if (themeName !== 'journey') {
        snapZone.removeAttribute('data-journey-station');
      }
      snapZone.style.setProperty('--snap-canvas-bg', targetColor);
      gsap.killTweensOf(snapZone, 'backgroundColor');
      if (animate && !prefersReduced) {
        gsap.to(snapZone, {
          backgroundColor: targetColor,
          duration: 0.36,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      } else {
        gsap.set(snapZone, { backgroundColor: targetColor });
      }
    };

    const syncTheme = (animate = false) => {
      const vh = window.innerHeight;
      const contactRect = contactEl.getBoundingClientRect();
      const credentialsRect = credentialsEl.getBoundingClientRect();
      const experienceRect = experienceEl.getBoundingClientRect();
      const workRect = workEl.getBoundingClientRect();
      const skillsRect = skillsEl.getBoundingClientRect();
      const aboutRect = aboutEl.getBoundingClientRect();

      if (contactRect.top <= vh * 0.55) {
        applyTheme('contact', animate);
      } else if (credentialsRect.top <= vh * 0.5) {
        applyTheme('credentials', animate);
      } else if (experienceRect.top <= vh * 0.5) {
        if (animate && snapZone.getAttribute('data-snap-theme') === 'journey') return;
        const atEnd = experienceRect.bottom <= vh * 0.85;
        applyTheme(
          'journey',
          animate,
          atEnd ? '#eff2f7' : THEME_COLORS.journey,
          atEnd ? String(EXPERIENCE.length + 1) : '0'
        );
      } else if (workRect.top <= vh * 0.58) {
        applyTheme('work', animate);
      } else if (skillsRect.top <= vh * 0.5) {
        applyTheme('skills', animate);
      } else if (aboutRect.top <= vh * 0.62) {
        applyTheme('about', animate);
      } else {
        applyTheme('hero', animate);
      }
    };

    const ctx = gsap.context(() => {
      syncTheme(false);

      ScrollTrigger.create({
        trigger: aboutEl,
        start: 'top 62%',
        end: 'bottom 52%',
        refreshPriority: -1,
        invalidateOnRefresh: true,
        onEnter: () => applyTheme('about', true),
        onEnterBack: () => applyTheme('about', true),
        onLeaveBack: () => applyTheme('hero', true),
      });

      ScrollTrigger.create({
        trigger: skillsEl,
        start: 'top 50%',
        end: 'bottom 50%',
        refreshPriority: -1,
        invalidateOnRefresh: true,
        onEnter: () => applyTheme('skills', true),
        onEnterBack: () => applyTheme('skills', true),
        onLeaveBack: () => applyTheme('about', true),
      });

      ScrollTrigger.create({
        trigger: workEl,
        start: 'top 58%',
        end: 'bottom 50%',
        refreshPriority: -1,
        invalidateOnRefresh: true,
        onEnter: () => applyTheme('work', true),
        onEnterBack: () => applyTheme('work', true),
        onLeaveBack: () => applyTheme('skills', true),
      });

      ScrollTrigger.create({
        trigger: experienceEl,
        start: 'top 50%',
        end: 'bottom 50%',
        refreshPriority: -1,
        invalidateOnRefresh: true,
        onEnter: () => applyTheme('journey', true, THEME_COLORS.journey, '0'),
        onEnterBack: () =>
          applyTheme('journey', true, '#eff2f7', String(EXPERIENCE.length + 1)),
        onLeaveBack: () => applyTheme('work', true),
      });

      ScrollTrigger.create({
        trigger: credentialsEl,
        start: 'top 50%',
        end: 'bottom 50%',
        refreshPriority: -1,
        invalidateOnRefresh: true,
        onEnter: () => applyTheme('credentials', true),
        onEnterBack: () => applyTheme('credentials', true),
        onLeaveBack: () =>
          applyTheme('journey', true, '#eff2f7', String(EXPERIENCE.length + 1)),
      });

      ScrollTrigger.create({
        trigger: contactEl,
        start: 'top 55%',
        end: 'bottom 50%',
        refreshPriority: -1,
        invalidateOnRefresh: true,
        onEnter: () => applyTheme('contact', true),
        onEnterBack: () => applyTheme('contact', true),
        onLeaveBack: () => applyTheme('credentials', true),
      });
    }, snapZoneRef);

    let scrollThemeRaf = 0;
    const onScrollSyncTheme = () => {
      if (scrollThemeRaf) return;
      scrollThemeRaf = requestAnimationFrame(() => {
        scrollThemeRaf = 0;
        syncTheme(true);
      });
    };
    const onRefreshSync = () => syncTheme(false);

    window.addEventListener('scroll', onScrollSyncTheme, { passive: true });
    ScrollTrigger.addEventListener('refresh', onRefreshSync);
    const sortRaf = requestAnimationFrame(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(sortRaf);
      if (scrollThemeRaf) cancelAnimationFrame(scrollThemeRaf);
      window.removeEventListener('scroll', onScrollSyncTheme);
      ScrollTrigger.removeEventListener('refresh', onRefreshSync);
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    if (!isLoading && typeof window !== 'undefined') {
      const t1 = window.setTimeout(() => {
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      }, 180);
      const t2 = window.setTimeout(() => {
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      }, 800);
      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
      };
    }
    return undefined;
  }, [isLoading]);

  return (
    <SmoothScrollProvider>
      <div className="film-grain-overlay" aria-hidden="true" />

      {!preloaderRemoved && (
        <AnimatePresence>
          {isLoading && <Preloader onFinish={() => handleFinishLoading(false)} />}
        </AnimatePresence>
      )}

      <main
        ref={mainRef}
        className={`${styles.site} ${isLoading ? styles.siteLoading : ''}`}
      >
        <InteractiveCursor />
        <AdaptiveDock profile={PROFILE} onOpenCaseStudy={setActiveCaseStudy} />
        <BackToTopRing />
        <div ref={scrollProgressRef} className={styles.scrollProgress} aria-hidden="true" />

        <div ref={snapZoneRef} className={styles.colorSnapZone} data-snap-theme="hero">
          <NovaHero
            profile={PROFILE}
            isLoading={isLoading}
            heroSectionRef={heroSectionRef}
            onOpenCaseStudy={setActiveCaseStudy}
          />

          <AboutSection ref={aboutSectionRef} profile={PROFILE} />

          <SkillsSection ref={skillsSectionRef} />

          <section id="work" ref={workSectionRef} className={styles.workSection}>
            <PhilosophyInterlude />
            <ProjectsShowcase onOpenCaseStudy={setActiveCaseStudy} />
          </section>

          <section id="experience" ref={experienceSectionRef} className={styles.experienceSection}>
            <ExperienceTimeline experience={EXPERIENCE} />
          </section>

          <section id="credentials" ref={credentialsSectionRef} className={styles.credentialsSection}>
            <div className={styles.sectionTransitionBridge}>
              <span className={styles.bridgeLineLeft} />
              <div className={styles.bridgePill}>
                <span className={styles.bridgeDot} />
                <span>04 // JOURNEY → 05 // CREDENTIALS</span>
              </div>
              <span className={styles.bridgeLineRight} />
            </div>

            <div className={styles.credentialsInner}>
              <SectionTitle
                watermark="CREDENTIALS"
                eyebrow="05 / CREDENTIALS"
                line1="Always learning,"
                line2="always leveling."
                intro="Industry-recognized certifications and verified credentials across cloud, APIs, databases, and applied engineering."
              />

              <CredentialsSection />
            </div>
          </section>

          <KineticMarqueeBand />

          <ContactSection ref={contactSectionRef} profile={PROFILE} />
        </div>

        <ProjectCaseStudyModal
          project={activeCaseStudy}
          onClose={() => setActiveCaseStudy(null)}
          onSelectProject={setActiveCaseStudy}
        />
      </main>
    </SmoothScrollProvider>
  );
}

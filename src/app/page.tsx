'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { JOURNEY_TINTS, SECTION_COLORS } from '@/motion/motionConfig';
import SmoothScrollProvider from '@/motion/SmoothScrollProvider';
import Cursor from '@/motion/Cursor';
import EditorialPreloader from '@/components/chrome/EditorialPreloader';
import HeaderNav from '@/components/chrome/HeaderNav';
import ArchitecturalSpine from '@/components/chrome/ArchitecturalSpine';
import CommandPalette from '@/components/chrome/CommandPalette';
import BackToTop from '@/components/chrome/BackToTop';
import HeroSection from '@/components/sections/HeroSection';
import AboutSection from '@/components/sections/AboutSection';
import SkillsSection from '@/components/sections/SkillsSection';
import WorkSection from '@/components/sections/WorkSection';
import CaseStudyModal from '@/components/sections/CaseStudyModal';
import JourneySection from '@/components/sections/JourneySection';
import CredentialsSection from '@/components/sections/CredentialsSection';
import KineticMarqueeBand from '@/components/motion/KineticMarqueeBand';
import ContactSection from '@/components/sections/ContactSection';
import { ProjectItem } from '@/data/portfolio';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

type ZoneKey = keyof typeof SECTION_COLORS;

const ZONE_THEME: Record<ZoneKey, 'light' | 'dark'> = {
  hero: 'dark',
  about: 'light',
  skills: 'light',
  work: 'dark',
  journey: 'light',
  credentials: 'light',
  marquee: 'light',
  contact: 'dark',
};

export default function PortfolioPage() {
  const [showPreloader, setShowPreloader] = useState(true);
  const [ready, setReady] = useState(false);
  const [activeChapter, setActiveChapter] = useState('hero');
  const [currentTheme, setCurrentTheme] = useState<'light' | 'dark'>('dark');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const snapZoneRef = useRef<HTMLDivElement | null>(null);
  const activeZoneRef = useRef<ZoneKey>('hero');
  const journeyIdxRef = useRef<number>(0);
  const lastColorRef = useRef<string>(SECTION_COLORS.hero);

  const applyZoneColor = useCallback((zone: ZoneKey, animate = true, customColor?: string) => {
    const el = snapZoneRef.current;
    if (!el) return;

    const targetColor = customColor || SECTION_COLORS[zone] || SECTION_COLORS.hero;
    activeZoneRef.current = zone;

    const nextTheme = ZONE_THEME[zone];
    setCurrentTheme((prev) => (prev === nextTheme ? prev : nextTheme));
    const chapterId = zone === 'marquee' ? 'credentials' : zone;
    setActiveChapter((prev) => (prev === chapterId ? prev : chapterId));

    if (targetColor === lastColorRef.current) return;
    lastColorRef.current = targetColor;

    el.setAttribute('data-snap-theme', zone);
    el.style.setProperty('--snap-canvas-bg', targetColor);

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    gsap.killTweensOf(el, 'backgroundColor');
    if (animate && !prefersReduced) {
      gsap.to(el, {
        backgroundColor: targetColor,
        duration: 0.45,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    } else {
      gsap.set(el, { backgroundColor: targetColor });
    }
  }, []);

  const handleJourneyMilestone = useCallback(
    (idx: number) => {
      journeyIdxRef.current = idx;
      if (activeZoneRef.current === 'journey') {
        const tint = JOURNEY_TINTS[idx % JOURNEY_TINTS.length];
        applyZoneColor('journey', true, tint);
      }
    },
    [applyZoneColor]
  );

  const handleCompletePreloader = useCallback(() => {
    setShowPreloader(false);
    setReady(true);
    document.body.classList.remove('is-locked');
    try {
      sessionStorage.setItem('pk_monograph_visited', 'true');
    } catch {
      /* noop */
    }
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let visited = false;
    try {
      visited = sessionStorage.getItem('pk_monograph_visited') === 'true';
    } catch {
      visited = false;
    }

    if (reduced || visited) {
      setShowPreloader(false);
      setReady(true);
      return undefined;
    }

    document.body.classList.add('is-locked');
    const failsafe = window.setTimeout(handleCompletePreloader, 1800);
    return () => {
      window.clearTimeout(failsafe);
      document.body.classList.remove('is-locked');
    };
  }, [handleCompletePreloader]);

  // Global Cmd+K / Ctrl+K
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // GSAP ScrollTrigger seamless background color transition system across all chapters + marquee
  useEffect(() => {
    const snapZone = snapZoneRef.current;
    const heroEl = document.getElementById('hero');
    const aboutEl = document.getElementById('about');
    const skillsEl = document.getElementById('skills');
    const workEl = document.getElementById('work');
    const journeyEl = document.getElementById('journey');
    const credentialsEl = document.getElementById('credentials');
    const marqueeEl = document.getElementById('marquee-band');
    const contactEl = document.getElementById('contact');

    if (
      !snapZone ||
      !heroEl ||
      !aboutEl ||
      !skillsEl ||
      !workEl ||
      !journeyEl ||
      !credentialsEl ||
      !marqueeEl ||
      !contactEl
    ) {
      return undefined;
    }

    const syncFromViewport = (animate = false) => {
      const vh = window.innerHeight;
      const contactTop = contactEl.getBoundingClientRect().top;
      const marqueeTop = marqueeEl.getBoundingClientRect().top;
      const credentialsTop = credentialsEl.getBoundingClientRect().top;
      const journeyTop = journeyEl.getBoundingClientRect().top;
      const workTop = workEl.getBoundingClientRect().top;
      const skillsTop = skillsEl.getBoundingClientRect().top;
      const aboutTop = aboutEl.getBoundingClientRect().top;

      if (contactTop <= vh * 0.56) {
        applyZoneColor('contact', animate);
      } else if (marqueeTop <= vh * 0.62) {
        applyZoneColor('marquee', animate);
      } else if (credentialsTop <= vh * 0.52) {
        applyZoneColor('credentials', animate);
      } else if (journeyTop <= vh * 0.52) {
        const tint = JOURNEY_TINTS[journeyIdxRef.current % JOURNEY_TINTS.length];
        applyZoneColor('journey', animate, tint);
      } else if (workTop <= vh * 0.56) {
        applyZoneColor('work', animate);
      } else if (skillsTop <= vh * 0.52) {
        applyZoneColor('skills', animate);
      } else if (aboutTop <= vh * 0.6) {
        applyZoneColor('about', animate);
      } else {
        applyZoneColor('hero', animate);
      }
    };

    const ctx = gsap.context(() => {
      syncFromViewport(false);

      ScrollTrigger.create({
        trigger: aboutEl,
        start: 'top 60%',
        end: 'bottom 52%',
        refreshPriority: -1,
        invalidateOnRefresh: true,
        onEnter: () => applyZoneColor('about', true),
        onEnterBack: () => applyZoneColor('about', true),
        onLeaveBack: () => applyZoneColor('hero', true),
      });

      ScrollTrigger.create({
        trigger: skillsEl,
        start: 'top 52%',
        end: 'bottom 52%',
        refreshPriority: -1,
        invalidateOnRefresh: true,
        onEnter: () => applyZoneColor('skills', true),
        onEnterBack: () => applyZoneColor('skills', true),
        onLeaveBack: () => applyZoneColor('about', true),
      });

      ScrollTrigger.create({
        trigger: workEl,
        start: 'top 56%',
        end: 'bottom 52%',
        refreshPriority: -1,
        invalidateOnRefresh: true,
        onEnter: () => applyZoneColor('work', true),
        onEnterBack: () => applyZoneColor('work', true),
        onLeaveBack: () => applyZoneColor('skills', true),
      });

      ScrollTrigger.create({
        trigger: journeyEl,
        start: 'top 52%',
        end: 'bottom 52%',
        refreshPriority: -1,
        invalidateOnRefresh: true,
        onEnter: () =>
          applyZoneColor('journey', true, JOURNEY_TINTS[0]),
        onEnterBack: () =>
          applyZoneColor(
            'journey',
            true,
            JOURNEY_TINTS[JOURNEY_TINTS.length - 1]
          ),
        onLeaveBack: () => applyZoneColor('work', true),
      });

      ScrollTrigger.create({
        trigger: credentialsEl,
        start: 'top 52%',
        end: 'bottom 60%',
        refreshPriority: -1,
        invalidateOnRefresh: true,
        onEnter: () => applyZoneColor('credentials', true),
        onEnterBack: () => applyZoneColor('credentials', true),
        onLeaveBack: () =>
          applyZoneColor(
            'journey',
            true,
            JOURNEY_TINTS[journeyIdxRef.current % JOURNEY_TINTS.length]
          ),
      });

      ScrollTrigger.create({
        trigger: marqueeEl,
        start: 'top 62%',
        end: 'bottom 56%',
        refreshPriority: -1,
        invalidateOnRefresh: true,
        onEnter: () => applyZoneColor('marquee', true),
        onEnterBack: () => applyZoneColor('marquee', true),
        onLeaveBack: () => applyZoneColor('credentials', true),
      });

      ScrollTrigger.create({
        trigger: contactEl,
        start: 'top 56%',
        end: 'bottom 50%',
        refreshPriority: -1,
        invalidateOnRefresh: true,
        onEnter: () => applyZoneColor('contact', true),
        onEnterBack: () => applyZoneColor('contact', true),
        onLeaveBack: () => applyZoneColor('marquee', true),
      });
    }, snapZoneRef);

    let raf = 0;
    const onScrollSync = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        syncFromViewport(true);
      });
    };
    const onRefreshSync = () => syncFromViewport(false);

    window.addEventListener('scroll', onScrollSync, { passive: true });
    ScrollTrigger.addEventListener('refresh', onRefreshSync);

    const sortRaf = requestAnimationFrame(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(sortRaf);
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScrollSync);
      ScrollTrigger.removeEventListener('refresh', onRefreshSync);
      ctx.revert();
    };
  }, [applyZoneColor]);

  // Re-sort & refresh ScrollTriggers after preloader lifts
  useEffect(() => {
    if (!ready) return undefined;
    const t1 = window.setTimeout(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    }, 150);
    const t2 = window.setTimeout(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    }, 650);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [ready]);

  return (
    <SmoothScrollProvider>
      <div className="archival-grain" aria-hidden="true" />
      <Cursor theme={currentTheme} />

      {showPreloader && <EditorialPreloader onComplete={handleCompletePreloader} />}

      <HeaderNav
        activeChapter={activeChapter}
        theme={currentTheme}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <ArchitecturalSpine activeChapter={activeChapter} theme={currentTheme} />

      <div ref={snapZoneRef} className="color-snap-zone" data-snap-theme="hero">
        <main>
          <HeroSection ready={ready} />
          <AboutSection />
          <SkillsSection />
          <WorkSection onOpenProject={setActiveProject} />
          <JourneySection onMilestoneChange={handleJourneyMilestone} />
          <CredentialsSection />
          <KineticMarqueeBand />
          <ContactSection />
        </main>
      </div>

      <BackToTop theme={currentTheme} />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onOpenProject={setActiveProject}
      />

      <CaseStudyModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onSelect={setActiveProject}
      />
    </SmoothScrollProvider>
  );
}

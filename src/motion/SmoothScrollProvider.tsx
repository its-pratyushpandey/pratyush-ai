'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface PortfolioWindow extends Window {
  __lenis?: Lenis | null;
  __scrollToSection?: (target: string | number, options?: Record<string, unknown>) => void;
  __pauseScroll?: (paused: boolean) => void;
}

export default function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const win = window as PortfolioWindow;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

    let lenis: Lenis | null = null;
    let rafCallback: ((time: number) => void) | null = null;

    const nativeScrollTo = (target: string | number) => {
      if (target === 'hero' || target === 'home' || target === 0) {
        window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
        return;
      }
      if (typeof target === 'number') {
        window.scrollTo({ top: target, behavior: prefersReduced ? 'auto' : 'smooth' });
        return;
      }
      const el = document.getElementById(target.replace(/^#/, ''));
      if (el) {
        el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
      }
    };

    if (!prefersReduced && !isCoarsePointer) {
      lenis = new Lenis({
        duration: 0.85,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1.12,
      });

      lenis.on('scroll', ScrollTrigger.update);

      rafCallback = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(rafCallback);
      gsap.ticker.lagSmoothing(0);

      win.__lenis = lenis;
      win.__scrollToSection = (target, options = {}) => {
        if (target === 'hero' || target === '#hero' || target === 'home' || target === 0) {
          lenis?.scrollTo(0, { duration: 0.9, ...options });
          return;
        }
        const el =
          typeof target === 'string'
            ? document.getElementById(target.replace(/^#/, ''))
            : null;
        if (el) {
          lenis?.scrollTo(el, { duration: 0.85, offset: 0, ...options });
        }
      };
      win.__pauseScroll = (paused: boolean) => {
        if (paused) lenis?.stop();
        else lenis?.start();
      };
    } else {
      win.__lenis = null;
      win.__scrollToSection = (target) => nativeScrollTo(target);
      win.__pauseScroll = () => {};
    }

    return () => {
      if (rafCallback) gsap.ticker.remove(rafCallback);
      if (lenis) {
        lenis.off('scroll', ScrollTrigger.update);
        lenis.destroy();
      }
      if (win.__lenis === lenis) delete win.__lenis;
      delete win.__scrollToSection;
      delete win.__pauseScroll;
    };
  }, []);

  return <>{children}</>;
}

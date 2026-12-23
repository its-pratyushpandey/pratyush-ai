'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function SmoothScrollProvider({ children }) {
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

    let lenis = null;
    let rafCallback = null;

    const nativeScrollTo = (target) => {
      if (typeof target === 'number') {
        window.scrollTo({ top: target, behavior: prefersReduced ? 'auto' : 'smooth' });
        return;
      }
      const el = typeof target === 'string' ? document.getElementById(target.replace(/^#/, '')) : target;
      if (el) {
        el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
      }
    };

    if (!prefersReduced && !isCoarsePointer) {
      lenis = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.2,
      });

      lenis.on('scroll', ScrollTrigger.update);

      rafCallback = (time) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(rafCallback);
      gsap.ticker.lagSmoothing(0);

      window.__lenis = lenis;
      window.__scrollToSection = (target, options = {}) => {
        if (target === 'home' || target === '#home' || target === 0) {
          lenis.scrollTo(0, { duration: 1.15, ...options });
          return;
        }
        const el =
          typeof target === 'string'
            ? document.getElementById(target.replace(/^#/, ''))
            : target;
        if (el) {
          lenis.scrollTo(el, { duration: 1.05, offset: 0, ...options });
        }
      };
      window.__pauseScroll = (paused) => {
        if (paused) lenis.stop();
        else lenis.start();
      };
    } else {
      window.__lenis = null;
      window.__scrollToSection = (target) => nativeScrollTo(target === 'home' ? 0 : target);
      window.__pauseScroll = () => {};
    }

    return () => {
      if (rafCallback) gsap.ticker.remove(rafCallback);
      if (lenis) {
        lenis.off('scroll', ScrollTrigger.update);
        lenis.destroy();
      }
      if (window.__lenis === lenis) delete window.__lenis;
      delete window.__scrollToSection;
      delete window.__pauseScroll;
    };
  }, []);

  return children;
}

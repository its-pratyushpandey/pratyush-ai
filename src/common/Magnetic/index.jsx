'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Magnetic({ children, strength = 0.28 }) {
  const magneticRef = useRef(null);

  useEffect(() => {
    const el = magneticRef.current;
    if (!el || typeof window === 'undefined') return undefined;

    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isCoarse || prefersReduced) return undefined;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.75, ease: 'elastic.out(1, 0.38)' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.75, ease: 'elastic.out(1, 0.38)' });
    let cachedRect = null;

    const handleMouseEnter = () => {
      cachedRect = el.getBoundingClientRect();
    };

    const handleMouseMove = (e) => {
      if (!cachedRect) cachedRect = el.getBoundingClientRect();
      const x = e.clientX - (cachedRect.left + cachedRect.width / 2);
      const y = e.clientY - (cachedRect.top + cachedRect.height / 2);
      xTo(x * strength);
      yTo(y * strength);
    };

    const handleMouseLeave = () => {
      cachedRect = null;
      xTo(0);
      yTo(0);
    };

    el.addEventListener('mouseenter', handleMouseEnter);
    el.addEventListener('mousemove', handleMouseMove, { passive: true });
    el.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      el.removeEventListener('mouseenter', handleMouseEnter);
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
      gsap.set(el, { clearProps: 'transform' });
    };
  }, [strength]);

  return React.cloneElement(children, { ref: magneticRef });
}

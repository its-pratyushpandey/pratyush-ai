'use client';

import React, { useEffect, useRef, useState } from 'react';
import { FiArrowUp } from 'react-icons/fi';
import styles from './BackToTopRing.module.scss';

const RING_RADIUS = 20;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export default function BackToTopRing() {
  const [visible, setVisible] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const progressCircleRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      setVisible(scrollY > 420);

      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;
      if (progressCircleRef.current) {
        const offset = RING_CIRCUMFERENCE * (1 - ratio);
        progressCircleRef.current.style.strokeDashoffset = `${offset.toFixed(2)}`;
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    const snapZone = document.querySelector('[data-snap-theme]');
    const syncPolarity = () => {
      const theme = snapZone?.getAttribute('data-snap-theme') || 'hero';
      setIsDark(theme === 'hero' || theme === 'work' || theme === 'contact');
    };
    syncPolarity();

    const mo = snapZone ? new MutationObserver(syncPolarity) : null;
    mo?.observe(snapZone, { attributes: true, attributeFilter: ['data-snap-theme'] });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      mo?.disconnect();
    };
  }, []);

  const handleClick = () => {
    if (typeof window !== 'undefined' && typeof window.__scrollToSection === 'function') {
      window.__scrollToSection('home');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`${styles.ringBtn} ${visible ? styles.visible : ''} ${
        isDark ? styles.dark : styles.light
      }`}
      aria-label="Scroll back to top"
      data-cursor="arrow"
    >
      <svg className={styles.ringSvg} viewBox="0 0 48 48" aria-hidden="true">
        <circle className={styles.track} cx="24" cy="24" r={RING_RADIUS} />
        <circle
          ref={progressCircleRef}
          className={styles.progress}
          cx="24"
          cy="24"
          r={RING_RADIUS}
          strokeDasharray={RING_CIRCUMFERENCE}
          strokeDashoffset={RING_CIRCUMFERENCE}
        />
      </svg>
      <FiArrowUp className={styles.arrow} aria-hidden="true" />
    </button>
  );
}

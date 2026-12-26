'use client';

import React, { useEffect, useRef, useState } from 'react';
import { FiArrowUp } from 'react-icons/fi';
import { scrollToChapter } from '@/motion/motionConfig';
import styles from './BackToTop.module.scss';

const R = 19;
const CIRC = 2 * Math.PI * R;

export default React.memo(function BackToTop({ theme }: { theme: 'light' | 'dark' }) {
  const [visible, setVisible] = useState(false);
  const visibleRef = useRef(false);
  const circleRef = useRef<SVGCircleElement | null>(null);

  useEffect(() => {
    let raf = 0;
    let maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const measure = () => {
      maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      if (!raf) raf = requestAnimationFrame(update);
    };

    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const nextVisible = y > 420;
      if (nextVisible !== visibleRef.current) {
        visibleRef.current = nextVisible;
        setVisible(nextVisible);
      }
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;
      if (circleRef.current) {
        circleRef.current.style.strokeDashoffset = (CIRC * (1 - ratio)).toFixed(2);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    ro?.observe(document.body);

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measure, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      ro?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
    };
  }, []);

  return (
    <button
      type="button"
      onClick={() => scrollToChapter('hero')}
      className={`${styles.btn} ${visible ? styles.visible : ''} ${
        theme === 'dark' ? styles.dark : styles.light
      }`}
      aria-label="Scroll back to top"
      data-cursor="arrow"
    >
      <svg className={styles.svg} viewBox="0 0 46 46" aria-hidden="true">
        <circle className={styles.track} cx="23" cy="23" r={R} />
        <circle
          ref={circleRef}
          className={styles.progress}
          cx="23"
          cy="23"
          r={R}
          strokeDasharray={CIRC}
          strokeDashoffset={CIRC}
        />
      </svg>
      <FiArrowUp aria-hidden="true" />
    </button>
  );
});

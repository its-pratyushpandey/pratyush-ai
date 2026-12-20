'use client';

import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import styles from './KineticMarqueeBand.module.scss';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const ROWS = [
  { text: 'ARCHITECT', direction: 'left', accent: 'indigo', speed: '28s' },
  { text: 'INTELLIGENCE', direction: 'right', accent: 'coral', speed: '34s' },
  { text: 'SHIP AT SCALE', direction: 'left', accent: 'emerald', speed: '30s' },
];

export default function KineticMarqueeBand() {
  const bandRef = useRef(null);
  const rowRefs = useRef([]);
  const [inView, setInView] = useState(false);

  // Pause CSS marquee animations when offscreen
  useEffect(() => {
    const el = bandRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Subtle scroll-linked horizontal parallax offset
  useEffect(() => {
    const el = bandRef.current;
    if (!el || typeof window === 'undefined') return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = gsap.context(() => {
      rowRefs.current.forEach((row, i) => {
        if (!row) return;
        const dir = i % 2 === 0 ? -4 : 4;
        gsap.fromTo(
          row,
          { xPercent: -dir },
          {
            xPercent: dir,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9,
            },
          }
        );
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const copies = [0, 1, 2, 3];

  return (
    <section
      ref={bandRef}
      className={`${styles.band} ${inView ? styles.running : styles.paused}`}
      aria-hidden="true"
    >
      {ROWS.map((row, rIdx) => (
        <div
          key={row.text}
          ref={(el) => {
            rowRefs.current[rIdx] = el;
          }}
          className={styles.rowWrap}
        >
          <div
            className={`${styles.track} ${row.direction === 'right' ? styles.right : styles.left}`}
            style={{ '--marquee-speed': row.speed }}
          >
            {[0, 1].map((dup) => (
              <div key={dup} className={styles.group}>
                {copies.map((cIdx) => {
                  const isAccent = cIdx === 2;
                  const isOutline = cIdx % 2 === 1 && !isAccent;
                  return (
                    <span key={`${dup}-${cIdx}`} className={styles.item}>
                      <span
                        className={`${styles.word} ${
                          isAccent ? styles[`accent_${row.accent}`] : ''
                        } ${isOutline ? styles.outline : ''}`}
                      >
                        {row.text}
                      </span>
                      <span className={`${styles.dot} ${styles[`dot_${row.accent}`]}`} />
                    </span>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

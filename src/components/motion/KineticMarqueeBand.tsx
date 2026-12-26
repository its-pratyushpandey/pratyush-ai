'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import styles from './KineticMarqueeBand.module.scss';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface MarqueeRow {
  text: string;
  direction: 'left' | 'right';
  accent: 'indigo' | 'coral' | 'emerald';
  fromX: number;
  toX: number;
}

const ROWS: MarqueeRow[] = [
  { text: 'ARCHITECT', direction: 'left', accent: 'indigo', fromX: -6, toX: -32 },
  { text: 'INTELLIGENCE', direction: 'right', accent: 'coral', fromX: -32, toX: -6 },
  { text: 'SHIP AT SCALE', direction: 'left', accent: 'emerald', fromX: -8, toX: -34 },
];

const COPIES = [0, 1, 2, 3];

export default React.memo(function KineticMarqueeBand() {
  const bandRef = useRef<HTMLElement | null>(null);
  const trackRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const el = bandRef.current;
    if (!el || typeof window === 'undefined') return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.6,
          refreshPriority: -1,
          invalidateOnRefresh: true,
        },
      });

      ROWS.forEach((row, rIdx) => {
        const track = trackRefs.current[rIdx];
        if (!track) return;
        tl.fromTo(
          track,
          { xPercent: row.fromX },
          { xPercent: row.toX, ease: 'none', force3D: true },
          0
        );
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="marquee-band"
      ref={bandRef}
      className={styles.band}
      data-kinetic-band="true"
      aria-hidden="true"
    >
      {ROWS.map((row, rIdx) => (
        <div key={row.text} className={styles.rowWrap}>
          <div
            ref={(el) => {
              trackRefs.current[rIdx] = el;
            }}
            className={styles.track}
            data-kinetic-row={rIdx}
            data-kinetic-dir={row.direction}
          >
            {[0, 1].map((dup) => (
              <div key={dup} className={styles.group}>
                {COPIES.map((cIdx) => {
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
});

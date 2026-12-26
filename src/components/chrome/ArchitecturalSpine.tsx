'use client';

import React, { useEffect, useRef } from 'react';
import { CHAPTERS, scrollToChapter } from '@/motion/motionConfig';
import styles from './ArchitecturalSpine.module.scss';

interface ArchitecturalSpineProps {
  activeChapter: string;
  theme: 'light' | 'dark';
}

/**
 * Signature Cross-Page Element: Architectural Drafting Spine.
 * A continuous left-margin SVG thread that draws proportionally as visitors
 * traverse chapters 01–07, morphing the active coordinate marker and inverting
 * polarity seamlessly between archival paper and obsidian gallery sections.
 */
export default React.memo(function ArchitecturalSpine({ activeChapter, theme }: ArchitecturalSpineProps) {
  const fillLineRef = useRef<SVGLineElement | null>(null);

  useEffect(() => {
    let raf = 0;
    let maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const measure = () => {
      maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      if (!raf) raf = requestAnimationFrame(update);
    };

    const update = () => {
      raf = 0;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      if (fillLineRef.current) {
        fillLineRef.current.setAttribute('y2', (ratio * 240).toFixed(2));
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

  const currentIdx = Math.max(
    0,
    CHAPTERS.findIndex((c) => c.id === activeChapter)
  );
  const current = CHAPTERS[currentIdx];

  return (
    <aside
      className={`${styles.spine} ${theme === 'dark' ? styles.dark : styles.light}`}
      aria-label="Chapter progress rail"
    >
      <div className={styles.activeCode}>{current.code}</div>

      <div className={styles.railWrap}>
        <svg className={styles.svgRail} viewBox="0 0 12 240" preserveAspectRatio="none" aria-hidden="true">
          <line x1="6" y1="0" x2="6" y2="240" className={styles.railBase} />
          <line
            ref={fillLineRef}
            x1="6"
            y1="0"
            x2="6"
            y2="0"
            className={styles.railFill}
          />
        </svg>

        <div className={styles.nodes}>
          {CHAPTERS.map((ch) => {
            const isActive = ch.id === activeChapter;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => scrollToChapter(ch.id)}
                className={`${styles.node} ${isActive ? styles.nodeActive : ''}`}
                aria-label={`Jump to chapter ${ch.code}: ${ch.label}`}
                title={`${ch.code} — ${ch.label}`}
              >
                <span className={styles.dot} />
                <span className={styles.tooltip}>
                  {ch.code} · {ch.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className={styles.activeLabel}>{current.label}</div>
    </aside>
  );
});

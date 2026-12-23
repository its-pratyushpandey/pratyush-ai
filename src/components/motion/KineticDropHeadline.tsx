'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import styles from './KineticDropHeadline.module.scss';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface KineticWordProps {
  word: string;
  isGradient: boolean;
  letterRefs: React.MutableRefObject<(HTMLSpanElement | null)[]>;
  letterIndexStart: number;
  interactive: boolean;
}

function KineticWord({
  word,
  isGradient,
  letterRefs,
  letterIndexStart,
  interactive,
}: KineticWordProps) {
  const wordRef = useRef<HTMLSpanElement | null>(null);
  const wordRectRef = useRef<DOMRect | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const quickX = useRef<gsap.QuickToFunc | null>(null);
  const quickY = useRef<gsap.QuickToFunc | null>(null);
  const quickRot = useRef<gsap.QuickToFunc | null>(null);

  useEffect(() => {
    if (!wordRef.current || !interactive) return;
    quickX.current = gsap.quickTo(wordRef.current, 'x', { duration: 0.36, ease: 'power2.out' });
    quickY.current = gsap.quickTo(wordRef.current, 'y', { duration: 0.36, ease: 'power2.out' });
    quickRot.current = gsap.quickTo(wordRef.current, 'rotation', {
      duration: 0.36,
      ease: 'power2.out',
    });
  }, [interactive]);

  const handleMouseEnter = () => {
    if (!interactive) return;
    setIsHovered(true);
    if (wordRef.current) {
      wordRectRef.current = wordRef.current.getBoundingClientRect();
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLSpanElement>) => {
    if (!interactive) return;
    const rect = wordRectRef.current;
    if (!rect || !quickX.current || !quickY.current || !quickRot.current) return;
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    quickX.current(relX * 0.2);
    quickY.current(relY * 0.2);
    quickRot.current(relX * 0.03);
  };

  const handleMouseLeave = () => {
    if (!interactive) return;
    setIsHovered(false);
    wordRectRef.current = null;
    quickX.current?.(0);
    quickY.current?.(0);
    quickRot.current?.(0);
  };

  const handleLetterHover = (el: HTMLElement) => {
    if (!interactive) return;
    gsap.fromTo(
      el,
      { scale: 1.12, y: -5 },
      { scale: 1, y: 0, duration: 0.44, ease: 'elastic.out(1.2, 0.35)' }
    );
  };

  const chars = word.split('');

  return (
    <span
      ref={wordRef}
      className={styles.wordBlock}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <span className={`${styles.wordFloatWrap} ${isHovered ? styles.wordHovered : ''}`}>
        {chars.map((char, cIdx) => {
          const globalIdx = letterIndexStart + cIdx;
          return (
            <span
              key={`${char}-${cIdx}`}
              ref={(el) => {
                letterRefs.current[globalIdx] = el;
              }}
              className={styles.letterWrapper}
            >
              <span
                className={`${styles.letterInner} ${
                  isGradient ? styles.letterGradient : styles.letterSolid
                }`}
                style={{ animationDelay: `${cIdx * 0.08}s` }}
                onMouseEnter={(e) => handleLetterHover(e.currentTarget)}
              >
                {char}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function findCoprimeStep(total: number, preferred = 29): number {
  if (total <= 1) return 1;
  let step = preferred % total;
  if (step < 2) step = 2;
  while (gcd(step, total) !== 1 && step < total) {
    step += 1;
  }
  return step < total ? step : 1;
}

interface KineticDropHeadlineProps {
  line1?: string;
  line2?: string;
  pinTriggerRef?: React.RefObject<HTMLElement | null>;
  className?: string;
}

export default function KineticDropHeadline({
  line1 = 'Architecting scalable systems,',
  line2 = 'crafting intelligent products.',
  pinTriggerRef,
  className = '',
}: KineticDropHeadlineProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const groundRef = useRef<HTMLDivElement | null>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [interactive, setInteractive] = useState(false);

  const line1Words = useMemo(() => line1.split(' ').filter(Boolean), [line1]);
  const line2Words = useMemo(() => line2.split(' ').filter(Boolean), [line2]);

  const wordMeta = useMemo(() => {
    let count = 0;
    const l1 = line1Words.map((w) => {
      const start = count;
      count += w.length;
      return { word: w, start };
    });
    const l2 = line2Words.map((w) => {
      const start = count;
      count += w.length;
      return { word: w, start };
    });
    return { l1, l2, totalLetters: count };
  }, [line1Words, line2Words]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const isFine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setInteractive(isFine && !reduced && window.innerWidth > 900);

    const triggerEl = pinTriggerRef?.current || containerRef.current;
    const containerEl = containerRef.current;
    const groundShelvesEl = groundRef.current;
    if (!triggerEl || !containerEl) return undefined;

    const desktopCapable =
      window.innerWidth > 900 &&
      window.innerHeight >= 620 &&
      !window.matchMedia('(pointer: coarse)').matches;

    let refreshTimer: number | undefined;

    const ctx = gsap.context(() => {
      const letterEls = letterRefs.current.filter(Boolean) as HTMLSpanElement[];
      if (!letterEls.length) return;

      if (!desktopCapable || reduced || !groundShelvesEl) {
        gsap.set(letterEls, {
          opacity: 1,
          x: 0,
          y: 0,
          rotateX: 0,
          rotateY: 0,
          rotateZ: 0,
          scale: 1,
        });
        return;
      }

      gsap.set(letterEls, {
        opacity: 1,
        x: 0,
        y: 0,
        rotateX: 0,
        rotateY: 0,
        rotateZ: 0,
        scale: 1,
        transformOrigin: '50% 80%',
      });

      const totalLetters = letterEls.length;
      const rowsCount = 3;
      const rowHeight = 40;
      const colsPerRow = Math.ceil(totalLetters / rowsCount);

      // Measure fresh target slots relative to un-transformed letter positions
      let cachedDeltas: { dx: number; dy: number }[] = [];
      const computeDeltas = () => {
        const containerRect = containerEl.getBoundingClientRect();
        const groundRect = groundShelvesEl.getBoundingClientRect();
        const containerW = containerRect.width;
        const leftGutter = 38; // space for T01/T02/T03 rail tags
        const rightGutter = 18;
        const usableW = Math.max(containerW - leftGutter - rightGutter, 320);

        const rowTracks = Array.from(
          groundShelvesEl.querySelectorAll('[data-shelf-row]')
        ) as HTMLElement[];

        const deltas: { dx: number; dy: number }[] = new Array(totalLetters);
        for (let i = 0; i < totalLetters; i += 1) {
          const el = letterEls[i];
          const elRect = el.getBoundingClientRect();
          const curX = Number(gsap.getProperty(el, 'x')) || 0;
          const curY = Number(gsap.getProperty(el, 'y')) || 0;
          const homeX = elRect.left - containerRect.left - curX;
          const homeY = elRect.top - containerRect.top - curY;

          const row = i % rowsCount;
          const col = Math.floor(i / rowsCount);
          const colStep = usableW / Math.max(colsPerRow - 1, 1);
          const staggerX = (row % 2) * (colStep * 0.34);
          const targetX = leftGutter + Math.min(usableW - 14, col * colStep + staggerX);

          const shelfTrack = rowTracks[row];
          const shelfCenterY = shelfTrack
            ? shelfTrack.getBoundingClientRect().top - containerRect.top + 5
            : groundRect.top - containerRect.top + 42 + row * rowHeight;

          // Offset upward so scaled letter baseline rests cleanly above the hairline shelf
          const targetY = shelfCenterY - elRect.height * 0.56;

          deltas[i] = { dx: targetX - homeX, dy: targetY - homeY };
        }
        cachedDeltas = deltas;
      };

      computeDeltas();

      const step = findCoprimeStep(totalLetters, 29);
      const departureRank: Record<number, number> = {};
      let curr = 17 % totalLetters;
      for (let rank = 0; rank < totalLetters; rank += 1) {
        departureRank[curr] = rank;
        curr = (curr + step) % totalLetters;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerEl,
          start: 'top 11%',
          end: '+=880',
          pin: true,
          pinSpacing: true,
          scrub: 0.65,
          anticipatePin: 1,
          refreshPriority: 2,
          invalidateOnRefresh: true,
          onRefreshInit: () => {
            gsap.set(letterEls, { x: 0, y: 0, rotateZ: 0, rotateX: 0, scale: 1 });
          },
          onRefresh: () => {
            computeDeltas();
          },
        },
      });

      letterEls.forEach((el, i) => {
        const rank = departureRank[i] ?? i;
        const startTime = 0.8 + (rank / totalLetters) * 5.8;

        const style = (i * 7 + 3) % 6;
        let rotZ = 0;
        let rotX = 14;
        let ease = 'power2.inOut';
        let duration = 1.9;

        if (style === 0) {
          rotZ = -12;
          rotX = 22;
          ease = 'power3.in';
          duration = 1.65;
        } else if (style === 1) {
          rotZ = 15;
          rotX = 18;
          ease = 'power2.inOut';
          duration = 1.95;
        } else if (style === 2) {
          rotZ = -15;
          rotX = 16;
          ease = 'power2.inOut';
          duration = 1.95;
        } else if (style === 3) {
          rotZ = 2;
          rotX = 10;
          ease = 'sine.inOut';
          duration = 2.2;
        } else if (style === 4) {
          rotZ = 10;
          rotX = 20;
          ease = 'back.in(1.2)';
          duration = 1.85;
        } else {
          rotZ = -8;
          rotX = 14;
          ease = 'power2.in';
          duration = 1.75;
        }

        tl.to(
          el,
          {
            x: () => cachedDeltas[i]?.dx ?? 0,
            y: () => cachedDeltas[i]?.dy ?? 0,
            rotateZ: rotZ,
            rotateX: rotX,
            scale: 0.42,
            opacity: 0.96,
            force3D: true,
            ease,
            duration,
          },
          startTime
        );
      });

      // Trailing hold so visitors appreciate the settled 3-tier glyph matrix
      tl.to({}, { duration: 1.6 }, 8.8);

      refreshTimer = window.setTimeout(() => {
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      }, 180);
    }, triggerEl);

    return () => {
      if (refreshTimer) window.clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, [wordMeta, pinTriggerRef]);

  return (
    <div ref={containerRef} className={`${styles.kineticHeadlineWrap} ${className}`}>
      <div className={styles.watermark} aria-hidden="true">
        CAPABILITIES
      </div>

      <h2 id="skills-heading" className={styles.kineticHeadline} aria-label={`${line1} ${line2}`}>
        <span className={styles.line} aria-hidden="true">
          {wordMeta.l1.map((item, idx) => (
            <KineticWord
              key={`l1-${item.word}-${idx}`}
              word={item.word}
              isGradient={false}
              letterRefs={letterRefs}
              letterIndexStart={item.start}
              interactive={interactive}
            />
          ))}
        </span>

        <span className={styles.line} aria-hidden="true">
          {wordMeta.l2.map((item, idx) => (
            <KineticWord
              key={`l2-${item.word}-${idx}`}
              word={item.word}
              isGradient
              letterRefs={letterRefs}
              letterIndexStart={item.start}
              interactive={interactive}
            />
          ))}
        </span>
      </h2>

      {/* 3 Visible Architectural Ground Datum Shelves */}
      <div ref={groundRef} className={styles.groundShelves} aria-hidden="true">
        <div className={styles.shelfHeader}>
          <span className={styles.shelfDatum}>
            <span className={styles.datumIndicator} />
            GROUND DATUM // 03 TIERS
          </span>
          <span className={styles.shelfBadge}>
            {wordMeta.totalLetters} GLYPHS · SCROLL TO REASSEMBLE
          </span>
        </div>

        <div className={styles.shelfTracks}>
          {['T01', 'T02', 'T03'].map((tier) => (
            <div key={tier} className={styles.shelfRow} data-shelf-row={tier}>
              <span className={styles.tierTag}>{tier}</span>
              <span className={styles.tierLine} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

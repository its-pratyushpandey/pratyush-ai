'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import styles from './PhilosophyInterlude.module.scss';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const QUOTE_WORDS = [
  { text: 'Great', accent: false },
  { text: 'software', accent: false },
  { text: "isn't", accent: false },
  { text: 'just', accent: false },
  { text: 'written', accent: false },
  { text: 'to', accent: false },
  { text: 'run', accent: false },
  { text: '—', accent: false },
  { text: "it's", accent: false },
  { text: 'engineered', accent: false },
  { text: 'to', accent: false },
  { text: 'endure,', accent: true },
  { text: 'reason', accent: true },
  { text: 'clearly,', accent: true },
  { text: 'and', accent: false },
  { text: 'feel', accent: false },
  { text: 'effortless', accent: true },
  { text: 'to', accent: false },
  { text: 'use.', accent: false },
];

export default function PhilosophyInterlude() {
  const sectionRef = useRef(null);
  const wordsRef = useRef([]);
  const ruleRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof window === 'undefined') return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targets = wordsRef.current.filter(Boolean);

    if (prefersReduced) {
      gsap.set(targets, { opacity: 1 });
      if (ruleRef.current) gsap.set(ruleRef.current, { scaleX: 1 });
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { opacity: 0.24 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            end: 'center 62%',
            scrub: 0.45,
          },
        }
      );

      if (ruleRef.current) {
        gsap.fromTo(
          ruleRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 64%',
              end: 'center 38%',
              scrub: 0.6,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className={styles.interlude} aria-label="Engineering philosophy">
      <div className={styles.orbitRing} aria-hidden="true" />
      <span className={styles.quoteGlyph} aria-hidden="true">
        &ldquo;
      </span>

      <blockquote className={styles.quote}>
        {QUOTE_WORDS.map((item, i) => (
          <React.Fragment key={`${item.text}-${i}`}>
            <span
              ref={(el) => {
                wordsRef.current[i] = el;
              }}
              className={`${styles.word} ${item.accent ? styles.wordAccent : ''}`}
            >
              {item.text}
            </span>{' '}
          </React.Fragment>
        ))}
      </blockquote>

      <div className={styles.attributionWrap}>
        <span ref={ruleRef} className={styles.rule} aria-hidden="true" />
        <cite className={styles.attribution}>
          PRATYUSH KUMAR PANDEY · ENGINEERING PHILOSOPHY
        </cite>
      </div>
    </div>
  );
}

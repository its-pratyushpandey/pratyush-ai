'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { FiArrowDown, FiDownload, FiMapPin } from 'react-icons/fi';
import { ABOUT_HIGHLIGHTS, ABOUT_STATS, PROFILE } from '@/data/portfolio';
import { scrollToChapter } from '@/motion/motionConfig';
import Magnetic from '@/motion/Magnetic';
import RollingText from '@/motion/RollingText';
import EditorialReveal from '@/components/motion/EditorialReveal';
import styles from './AboutSection.module.scss';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const THESIS =
  "I'm Pratyush Kumar Pandey, a final-year B.Tech Computer Science student at KL University (KLEF), Guntur — graduating Aug 2027 with an 8.62/10 CGPA and building software where applied AI meets resilient systems architecture.";

function StatCounter({ target, suffix, decimals, formatComma }: { target: number; suffix: string; decimals: number; formatComma: boolean }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  useEffect(() => {
    if (!inView) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVal(target);
      return undefined;
    }
    const start = performance.now();
    const dur = 860;
    let raf = 0;
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      const ease = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
      setVal(decimals > 0 ? Number((target * ease).toFixed(decimals)) : Math.round(target * ease));
      if (p < 1) raf = requestAnimationFrame(step);
      else setVal(target);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, decimals]);

  const text =
    decimals > 0
      ? val.toFixed(decimals)
      : formatComma
      ? val.toLocaleString('en-US')
      : String(val);

  return (
    <span ref={ref} className={styles.statValue}>
      {`${text}${suffix}`}
    </span>
  );
}

export default React.memo(function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const thesisRef = useRef<HTMLParagraphElement | null>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const mediaRef = useRef<HTMLDivElement | null>(null);

  const words = THESIS.split(' ');

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof window === 'undefined') return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targets = wordRefs.current.filter(Boolean);

    if (reduced) {
      gsap.set(targets, { opacity: 1 });
      return undefined;
    }

    const ctx = gsap.context(() => {
      if (thesisRef.current && targets.length) {
        gsap.fromTo(
          targets,
          { opacity: 0.24 },
          {
            opacity: 1,
            stagger: 0.045,
            ease: 'none',
            scrollTrigger: {
              trigger: thesisRef.current,
              start: 'top 86%',
              end: 'bottom 58%',
              scrub: 0.5,
            },
          }
        );
      }

      if (mediaRef.current) {
        gsap.fromTo(
          mediaRef.current,
          { clipPath: 'inset(10% 0% 10% 0% round 16px)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 16px)',
            duration: 0.95,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: mediaRef.current,
              start: 'top 84%',
              once: true,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className={styles.about} aria-labelledby="about-heading">
      <div className={styles.container}>
        <div className={styles.chapterRule}>
          <span>02 / ABOUT ME</span>
          <span className={styles.rule} aria-hidden="true" />
          <span>PROFILE &amp; BIOGRAPHY</span>
        </div>

        <div className={styles.headerBlock}>
          <EditorialReveal>
            <h2 id="about-heading" className={styles.headline}>
              <span className={styles.sans}>Engineering with</span>{' '}
              <em className={styles.serif}>deliberate intent.</em>
            </h2>
          </EditorialReveal>
        </div>

        <div className={styles.grid}>
          {/* Left Sticky Editorial Card */}
          <div className={styles.mediaCol}>
            <div ref={mediaRef} className={styles.portraitCard}>
              <Image
                src="/images/pratyush-portrait.jpg"
                alt="Pratyush Kumar Pandey portrait"
                fill
                sizes="(max-width: 900px) 92vw, 34vw"
                className={styles.portraitImg}
              />
              <div className={styles.captionOverlay}>
                <span className={styles.capLoc}>
                  <FiMapPin aria-hidden="true" /> {PROFILE.location}
                </span>
                <strong>B.Tech CSE · {PROFILE.graduation}</strong>
              </div>
            </div>

            <div className={styles.eduCard}>
              <small>EDUCATION</small>
              <strong>{PROFILE.education}</strong>
              <span>CGPA {PROFILE.cgpa} · Class of 2027</span>
            </div>
          </div>

          {/* Right Storytelling Column */}
          <div className={styles.copyCol}>
            <p ref={thesisRef} className={styles.thesis}>
              {words.map((word, idx) => (
                <React.Fragment key={`${word}-${idx}`}>
                  <span
                    ref={(node) => {
                      wordRefs.current[idx] = node;
                    }}
                    className={styles.word}
                  >
                    {word}
                  </span>{' '}
                </React.Fragment>
              ))}
            </p>

            <div className={styles.bioBody}>
              <p>
                I work across Python, Java, JavaScript, TypeScript, and SQL — shipping web systems with React.js, Next.js, Node.js, Express.js, WebSockets, MySQL, MongoDB, Firebase, JWT, and RBAC alongside applied work in Generative AI, Prompt Engineering, LLM Evaluation, RAG, Docker, AWS, and CI/CD.
              </p>
              <p>
                From architecting low-latency REST APIs and real-time collaborative workspaces to evaluating language models and leading coding events for 200+ participants, I care deeply about software that is clean under the hood and effortless to use.
              </p>
            </div>

            {/* Verified Stats Grid */}
            <div className={styles.statsGrid}>
              {ABOUT_STATS.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  className={styles.statCell}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: idx * 0.06 }}
                >
                  <StatCounter
                    target={stat.target}
                    suffix={stat.suffix}
                    decimals={stat.decimals}
                    formatComma={stat.formatComma}
                  />
                  <span className={styles.statLabel}>{stat.label}</span>
                </motion.div>
              ))}
            </div>

            {/* Personal Highlights */}
            <div className={styles.highlights}>
              {ABOUT_HIGHLIGHTS.map((item) => (
                <span key={item} className={styles.chip}>
                  {item}
                </span>
              ))}
            </div>

            <div className={styles.actions}>
              <Magnetic>
                <a
                  href={PROFILE.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.btnDark}
                  data-cursor="arrow"
                >
                  <FiDownload aria-hidden="true" />
                  <RollingText>Download Résumé</RollingText>
                </a>
              </Magnetic>

              <Magnetic>
                <a
                  href="#skills"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToChapter('skills');
                  }}
                  className={styles.btnOutline}
                >
                  <RollingText>Explore Capabilities</RollingText>
                  <FiArrowDown aria-hidden="true" />
                </a>
              </Magnetic>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

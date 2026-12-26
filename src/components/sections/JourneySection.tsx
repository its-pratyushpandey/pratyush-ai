'use client';

import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { FiCamera, FiMaximize2, FiX } from 'react-icons/fi';
import { JOURNEY_MILESTONES, JourneyMilestone } from '@/data/portfolio';
import { MOTION_EASE } from '@/motion/motionConfig';
import EditorialReveal from '@/components/motion/EditorialReveal';
import styles from './JourneySection.module.scss';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface JourneySectionProps {
  onMilestoneChange?: (idx: number) => void;
}

export default React.memo(function JourneySection({ onMilestoneChange }: JourneySectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [photoModal, setPhotoModal] = useState<JourneyMilestone | null>(null);
  const [mounted, setMounted] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const lineFillRef = useRef<SVGLineElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!photoModal) return undefined;
    document.body.classList.add('is-locked');
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPhotoModal(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('is-locked');
      window.removeEventListener('keydown', onKey);
    };
  }, [photoModal]);

  useEffect(() => {
    const el = timelineRef.current;
    const line = lineFillRef.current;
    if (!el || !line || typeof window === 'undefined') return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      line.setAttribute('y2', '100');
      return undefined;
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 68%',
        end: 'bottom 68%',
        scrub: 0.45,
        onUpdate: (self) => {
          line.setAttribute('y2', (self.progress * 100).toFixed(2));
        },
      });
    }, el);

    const nodes = cardRefs.current.filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.idx);
            if (!Number.isNaN(idx)) {
              setActiveIdx(idx);
              onMilestoneChange?.(idx);
            }
          }
        });
      },
      { rootMargin: '-36% 0px -46% 0px', threshold: 0 }
    );
    nodes.forEach((n) => io.observe(n));

    return () => {
      io.disconnect();
      ctx.revert();
    };
  }, [onMilestoneChange]);

  const jumpToMilestone = (idx: number) => {
    const node = cardRefs.current[idx];
    if (node) {
      node.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section
      id="journey"
      ref={sectionRef}
      className={styles.journey}
      aria-labelledby="journey-heading"
    >
      <div className={styles.container}>
        <div className={styles.chapterRule}>
          <span>05 / EXPERIENCE &amp; JOURNEY</span>
          <span className={styles.rule} aria-hidden="true" />
          <span>2023 — 2026</span>
        </div>

        <div className={styles.layout}>
          {/* Sticky Left Chapter Rail */}
          <div className={styles.rail}>
            <EditorialReveal>
              <h2 id="journey-heading" className={styles.headline}>
                <span className={styles.sans}>Where I&apos;ve</span>{' '}
                <em className={styles.serif}>learned &amp; built.</em>
              </h2>
            </EditorialReveal>
            <EditorialReveal delay={0.08} y={20}>
              <p className={styles.intro}>
                Six milestones spanning applied AI training, backend microservices, and national hackathons.
              </p>
            </EditorialReveal>

            <div className={styles.counter}>
              <strong>0{activeIdx + 1}</strong>
              <span>/ 0{JOURNEY_MILESTONES.length}</span>
            </div>

            <nav className={styles.navList} aria-label="Journey milestones">
              {JOURNEY_MILESTONES.map((m, idx) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => jumpToMilestone(idx)}
                  className={`${styles.navItem} ${idx === activeIdx ? styles.navActive : ''}`}
                >
                  <span className={styles.navId}>{m.id}</span>
                  <span className={styles.navCompany}>{m.company}</span>
                  <span className={styles.navYear}>{m.period}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Right Vertical SVG Spine + Milestones */}
          <div ref={timelineRef} className={styles.timeline}>
            <svg
              className={styles.spineSvg}
              viewBox="0 0 4 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <line x1="2" y1="0" x2="2" y2="100" className={styles.spineTrack} />
              <line
                ref={lineFillRef}
                x1="2"
                y1="0"
                x2="2"
                y2="0"
                className={styles.spineFill}
              />
            </svg>

            <div className={styles.cards}>
              {JOURNEY_MILESTONES.map((m, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <motion.article
                    key={m.id}
                    data-idx={idx}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    className={`${styles.card} ${isActive ? styles.cardActive : ''}`}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.14 }}
                    transition={{ duration: 0.48, ease: MOTION_EASE.editorial }}
                  >
                    <span className={styles.marker} aria-hidden="true" />

                    <div className={styles.cardTop}>
                      <div className={styles.cardMeta}>
                        <span className={styles.period}>{m.period}</span>
                        <span className={styles.category}>{m.category}</span>
                      </div>
                      <span className={styles.badge}>{m.badge}</span>
                    </div>

                    <div className={styles.cardBody}>
                      <div className={styles.cardText}>
                        <h3>{m.company}</h3>
                        <h4>{m.role}</h4>
                        <p className={styles.overview}>{m.overview}</p>

                        <ul className={styles.list}>
                          {m.achievements.map((a) => (
                            <li key={a}>
                              <span aria-hidden="true">→</span>
                              <span>{a}</span>
                            </li>
                          ))}
                          {m.bullets.map((b) => (
                            <li key={b}>
                              <span aria-hidden="true">→</span>
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>

                        <div className={styles.techRow}>
                          {m.tech.map((t) => (
                            <span key={t}>{t}</span>
                          ))}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setPhotoModal(m)}
                        className={styles.thumbBtn}
                        data-cursor="view"
                        aria-label={`View ${m.company} workplace photograph`}
                      >
                        <Image
                          src={m.bgImage}
                          alt={`${m.company} — ${m.workplaceLabel}`}
                          fill
                          sizes="(max-width: 720px) 100vw, 180px"
                          className={styles.thumbImg}
                          style={m.bgPosition ? { objectPosition: m.bgPosition } : undefined}
                        />
                        <span className={styles.thumbOverlay}>
                          <FiCamera aria-hidden="true" />
                          <FiMaximize2 aria-hidden="true" />
                        </span>
                      </button>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Workplace Photo Lightbox */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {photoModal && (
              <motion.div
                className={styles.modalBackdrop}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setPhotoModal(null)}
                role="dialog"
                aria-modal="true"
                aria-label={`${photoModal.company} photograph`}
              >
                <motion.div
                  className={styles.modalCard}
                  onClick={(e) => e.stopPropagation()}
                  initial={{ opacity: 0, scale: 0.94, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 12 }}
                  transition={{ duration: 0.28, ease: MOTION_EASE.editorial }}
                >
                  <button
                    type="button"
                    className={styles.modalClose}
                    onClick={() => setPhotoModal(null)}
                    aria-label="Close photograph"
                  >
                    <FiX />
                  </button>
                  <div className={styles.modalImgWrap}>
                    <Image
                      src={photoModal.bgImage}
                      alt={`${photoModal.company} workplace`}
                      fill
                      sizes="(max-width: 800px) 92vw, 760px"
                      className={styles.modalImg}
                      style={
                        photoModal.bgPosition
                          ? { objectPosition: photoModal.bgPosition }
                          : undefined
                      }
                    />
                  </div>
                  <div className={styles.modalFoot}>
                    <div>
                      <strong>
                        {photoModal.company} — {photoModal.role}
                      </strong>
                      <small>{photoModal.workplaceSubtitle}</small>
                    </div>
                    <span>{photoModal.period}</span>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
});

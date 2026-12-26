'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { FiArrowUpRight, FiGithub, FiLock, FiTerminal } from 'react-icons/fi';
import { PROJECTS, ProjectItem } from '@/data/portfolio';
import RollingText from '@/motion/RollingText';
import EditorialReveal from '@/components/motion/EditorialReveal';
import styles from './WorkSection.module.scss';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const QUOTE = [
  { t: 'Great', a: false },
  { t: 'software', a: false },
  { t: "isn't", a: false },
  { t: 'just', a: false },
  { t: 'written', a: false },
  { t: 'to', a: false },
  { t: 'run', a: false },
  { t: '—', a: false },
  { t: "it's", a: false },
  { t: 'engineered', a: false },
  { t: 'to', a: false },
  { t: 'endure,', a: true },
  { t: 'reason', a: true },
  { t: 'clearly,', a: true },
  { t: 'and', a: false },
  { t: 'feel', a: false },
  { t: 'effortless', a: true },
  { t: 'to', a: false },
  { t: 'use.', a: false },
];

interface WorkSectionProps {
  onOpenProject: (project: ProjectItem) => void;
}

export default React.memo(function WorkSection({ onOpenProject }: WorkSectionProps) {
  const [hoverIdx, setHoverIdx] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const quoteRef = useRef<HTMLParagraphElement | null>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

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
      if (quoteRef.current && targets.length) {
        gsap.fromTo(
          targets,
          { opacity: 0.28 },
          {
            opacity: 1,
            stagger: 0.04,
            ease: 'none',
            scrollTrigger: {
              trigger: quoteRef.current,
              start: 'top 90%',
              end: 'center 58%',
              scrub: 0.45,
            },
          }
        );
      }

      gsap.utils.toArray<HTMLElement>(`.${styles.stageMedia}`, el).forEach((node) => {
        gsap.fromTo(
          node,
          { clipPath: 'inset(9% 0% 9% 0% round 16px)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 16px)',
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: node,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section id="work" ref={sectionRef} className={styles.work} aria-labelledby="work-heading">
      <div className={styles.container}>
        {/* Editorial Philosophy Pause */}
        <div className={styles.philosophy}>
          <span className={styles.quoteMark} aria-hidden="true">“</span>
          <p ref={quoteRef} className={styles.quoteText}>
            {QUOTE.map((w, i) => (
              <React.Fragment key={`${w.t}-${i}`}>
                <span
                  ref={(n) => {
                    wordRefs.current[i] = n;
                  }}
                  className={w.a ? styles.quoteItalic : ''}
                >
                  {w.t}
                </span>{' '}
              </React.Fragment>
            ))}
          </p>
        </div>

        <div className={styles.chapterRule}>
          <span>04 / SELECTED WORK</span>
          <span className={styles.rule} aria-hidden="true" />
          <span>2025 — 2026</span>
        </div>

        <div className={styles.headerBlock}>
          <EditorialReveal>
            <h2 id="work-heading" className={styles.headline}>
              <span className={styles.sans}>Selected</span>{' '}
              <em className={styles.serif}>case studies.</em>
            </h2>
          </EditorialReveal>
          <EditorialReveal delay={0.08} y={20}>
            <p className={styles.intro}>
              Production platforms where applied AI, real-time systems, and deliberate interface engineering meet.
            </p>
          </EditorialReveal>
        </div>

        {/* Signature Split-Title Editorial Index Ribbon */}
        <div className={styles.indexRibbon} aria-label="Project quick index">
          {PROJECTS.map((p) => {
            const hovered = hoverIdx === p.id;
            return (
              <button
                key={p.id}
                type="button"
                className={`${styles.indexRow} ${hovered ? styles.indexHovered : ''}`}
                style={{ '--row-accent': p.accent } as React.CSSProperties}
                onMouseEnter={() => setHoverIdx(p.id)}
                onMouseLeave={() => setHoverIdx(null)}
                onClick={() => onOpenProject(p)}
                data-cursor="case"
              >
                <span className={styles.rowNum}>{p.number}</span>
                <span className={styles.rowTitleGroup}>
                  <span className={styles.rowName}>{p.name}</span>
                  <span className={styles.rowThumb} aria-hidden="true">
                    {p.image ? (
                      <Image src={p.image} alt="" width={112} height={64} className={styles.thumbImg} />
                    ) : (
                      <span className={styles.thumbIde}>
                        <i />
                        <i />
                        <i />
                      </span>
                    )}
                  </span>
                  <span className={styles.rowTagline}>{p.tagline}</span>
                </span>
                <span className={styles.rowRight}>
                  <span className={styles.rowYear}>{p.year}</span>
                  <FiArrowUpRight aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>

        {/* Alternating Editorial Project Spreads */}
        <div className={styles.stages}>
          {PROJECTS.map((p, idx) => (
            <motion.article
              key={p.id}
              className={`${styles.stage} ${idx % 2 === 1 ? styles.stageReverse : ''}`}
              style={{ '--stage-accent': p.accent } as unknown as React.ComponentProps<typeof motion.article>['style']}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.65 }}
            >
              {/* Visual Column */}
              <div
                className={styles.stageMedia}
                onClick={() => onOpenProject(p)}
                role="button"
                tabIndex={0}
                aria-label={`Open ${p.name} case study dossier`}
                data-cursor="case"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenProject(p);
                  }
                }}
              >
                <div className={styles.windowChrome}>
                  <span className={styles.dots} aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className={styles.urlBar}>
                    {p.image ? <FiLock aria-hidden="true" /> : <FiTerminal aria-hidden="true" />}
                    <span>{p.urlBar}</span>
                  </span>
                  <span className={styles.yearTag}>{p.year}</span>
                </div>

                <span className={styles.mediaArrowBadge} aria-hidden="true">
                  <FiArrowUpRight />
                </span>

                {p.image ? (
                  <div className={styles.screenshotWrap}>
                    <Image
                      src={p.image}
                      alt={`${p.name} — ${p.tagline}`}
                      width={1024}
                      height={560}
                      sizes="(max-width: 960px) 92vw, 56vw"
                      quality={80}
                      className={styles.screenshot}
                    />
                  </div>
                ) : (
                  <div className={styles.ideCanvas}>
                    <div className={styles.ideTop}>
                      <span className={styles.ideBadge}>
                        <i /> 3 Peers Connected
                      </span>
                      <span className={styles.ideLatency}>Sync {p.latency}</span>
                    </div>
                    <pre className={styles.ideCode}>
                      <code>{`01  import { Server } from 'socket.io';
02  import { verifyJWT } from './auth';
03
04  export function attachRoom(io: Server) {
05    io.use(verifyJWT); // Pratyush editing...
06    io.on('connection', (socket) => {
07      socket.on('doc:patch', (delta) => {
08        socket.to(delta.roomId)
09          .emit('doc:sync', delta); // Alex K.
10      });
11    });
12  }`}</code>
                    </pre>
                    <div className={styles.idePeers}>
                      {p.collaborators?.map((c) => (
                        <span key={c.name}>
                          <i style={{ background: c.color }} /> {c.name} ({c.role})
                        </span>
                      ))}
                    </div>
                    <div className={styles.ideTip}>
                      <strong>AI Copilot:</strong> {p.aiTip}
                    </div>
                  </div>
                )}
              </div>

              {/* Info Column */}
              <div className={styles.stageInfo}>
                <div className={styles.stageMeta}>
                  <span className={styles.stageNum}>{p.number}</span>
                  <span className={styles.stageKicker}>{p.kicker}</span>
                </div>

                <h3 className={styles.stageTitle}>
                  <span className={styles.stageName}>{p.name}</span>
                  <em className={styles.stageTagline}>{p.tagline}</em>
                </h3>

                <p className={styles.stageDesc}>{p.description}</p>

                <div className={styles.stageTags}>
                  {p.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <div className={styles.stageActions}>
                  <button
                    type="button"
                    onClick={() => onOpenProject(p)}
                    className={styles.btnAccent}
                    data-cursor="case"
                  >
                    <RollingText>Read Case Study</RollingText>
                    <FiArrowUpRight aria-hidden="true" />
                  </button>
                  <a
                    href={p.liveUrl}
                    target={p.isDemoRequest ? undefined : '_blank'}
                    rel={p.isDemoRequest ? undefined : 'noopener noreferrer'}
                    className={styles.btnGhost}
                    data-cursor="arrow"
                  >
                    <RollingText>{p.isDemoRequest ? 'Request Demo' : 'Live Demo'}</RollingText>
                    <FiArrowUpRight aria-hidden="true" />
                  </a>
                  <a
                    href={p.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.btnIcon}
                    aria-label={`${p.name} GitHub`}
                    data-cursor="arrow"
                  >
                    <FiGithub aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
});

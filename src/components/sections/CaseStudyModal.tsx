'use client';

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FiArrowLeft,
  FiArrowRight,
  FiArrowUpRight,
  FiCheck,
  FiGithub,
  FiX,
} from 'react-icons/fi';
import { PROJECTS, ProjectItem } from '@/data/portfolio';
import { MOTION_EASE } from '@/motion/motionConfig';
import styles from './CaseStudyModal.module.scss';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelect: (project: ProjectItem) => void;
}

export default function CaseStudyModal({ project, onClose, onSelect }: CaseStudyModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!project) return undefined;
    document.body.classList.add('is-locked');
    const win = window as Window & { __pauseScroll?: (p: boolean) => void };
    win.__pauseScroll?.(true);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        const i = PROJECTS.findIndex((p) => p.id === project.id);
        onSelect(PROJECTS[(i + 1) % PROJECTS.length]);
      } else if (e.key === 'ArrowLeft') {
        const i = PROJECTS.findIndex((p) => p.id === project.id);
        onSelect(PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length]);
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('is-locked');
      win.__pauseScroll?.(false);
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose, onSelect]);

  if (!mounted) return null;

  const idx = project ? PROJECTS.findIndex((p) => p.id === project.id) : -1;
  const prev = idx >= 0 ? PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length] : null;
  const next = idx >= 0 ? PROJECTS[(idx + 1) % PROJECTS.length] : null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          className={styles.backdrop}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="dossier-title"
        >
          <motion.div
            key={project.id}
            className={styles.sheet}
            style={{ '--proj-accent': project.accent } as unknown as React.ComponentProps<typeof motion.div>['style']}
            onClick={(e) => e.stopPropagation()}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.42, ease: MOTION_EASE.editorial }}
          >
            <div className={styles.header}>
              <div className={styles.meta}>
                <span className={styles.num}>DOSSIER {project.number}</span>
                <span className={styles.status}>{project.caseStudy.status}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className={styles.closeBtn}
                aria-label="Close case study"
              >
                <FiX />
              </button>
            </div>

            <div className={styles.body}>
              <p className={styles.kicker}>{project.kicker}</p>
              <h2 id="dossier-title" className={styles.title}>
                <span>{project.name}</span>
                <em>{project.tagline}</em>
              </h2>
              <p className={styles.role}>
                {project.caseStudy.role} · {project.caseStudy.timeline}
              </p>

              {project.image && (
                <div className={styles.media}>
                  <Image
                    src={project.image}
                    alt={`${project.name} application showcase`}
                    width={1024}
                    height={560}
                    className={styles.img}
                  />
                </div>
              )}

              <div className={styles.metrics}>
                {project.caseStudy.metrics.map((m) => (
                  <div key={m.label} className={styles.metric}>
                    <strong>{m.value}</strong>
                    <span>{m.label}</span>
                  </div>
                ))}
              </div>

              <div className={styles.blocks}>
                <div className={styles.block}>
                  <h3>01 / Problem</h3>
                  <p>{project.caseStudy.problem}</p>
                </div>
                <div className={styles.block}>
                  <h3>02 / Solution</h3>
                  <p>{project.caseStudy.solution}</p>
                </div>
                <div className={styles.block}>
                  <h3>03 / Implementation</h3>
                  <p>{project.caseStudy.implementation}</p>
                </div>
                <div className={styles.block}>
                  <h3>04 / Outcome</h3>
                  <p>{project.caseStudy.outcome}</p>
                </div>
              </div>

              <div className={styles.caps}>
                <h3>Key Capabilities</h3>
                <ul>
                  {project.caseStudy.capabilities.map((c) => (
                    <li key={c}>
                      <FiCheck aria-hidden="true" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.tags}>
                {project.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>

              <div className={styles.actions}>
                <a
                  href={project.liveUrl}
                  target={project.isDemoRequest ? undefined : '_blank'}
                  rel={project.isDemoRequest ? undefined : 'noopener noreferrer'}
                  className={styles.btnPrimary}
                  data-cursor="arrow"
                >
                  <span>{project.isDemoRequest ? 'Request Demo' : 'Open Live App'}</span>
                  <FiArrowUpRight aria-hidden="true" />
                </a>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.btnGhost}
                  data-cursor="arrow"
                >
                  <FiGithub aria-hidden="true" />
                  <span>{project.isDemoRequest ? 'GitHub Profile' : 'View Source'}</span>
                </a>
              </div>
            </div>

            <div className={styles.footer}>
              <button type="button" onClick={() => prev && onSelect(prev)} className={styles.navBtn}>
                <FiArrowLeft aria-hidden="true" />
                <span>
                  <small>Previous</small>
                  <strong>{prev?.name}</strong>
                </span>
              </button>
              <button
                type="button"
                onClick={() => next && onSelect(next)}
                className={`${styles.navBtn} ${styles.navRight}`}
              >
                <span>
                  <small>Next</small>
                  <strong>{next?.name}</strong>
                </span>
                <FiArrowRight aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

'use client';

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FiArrowLeft,
  FiArrowRight,
  FiArrowUpRight,
  FiCheckCircle,
  FiGithub,
  FiX,
} from 'react-icons/fi';
import { PROJECTS } from '../../data/portfolioData';
import styles from './ProjectCaseStudyModal.module.scss';

const EASE = [0.22, 1, 0.36, 1];

export default function ProjectCaseStudyModal({ project, onClose, onSelectProject }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!project) return undefined;
    document.body.classList.add('modal-open');
    window.__pauseScroll?.(true);

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose?.();
      } else if (e.key === 'ArrowRight') {
        const idx = PROJECTS.findIndex((p) => p.id === project.id);
        const next = PROJECTS[(idx + 1) % PROJECTS.length];
        if (next) onSelectProject?.(next);
      } else if (e.key === 'ArrowLeft') {
        const idx = PROJECTS.findIndex((p) => p.id === project.id);
        const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
        if (prev) onSelectProject?.(prev);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('modal-open');
      window.__pauseScroll?.(false);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose, onSelectProject]);

  if (!mounted) return null;

  const currentIdx = project ? PROJECTS.findIndex((p) => p.id === project.id) : -1;
  const prevProject =
    currentIdx >= 0 ? PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length] : null;
  const nextProject =
    currentIdx >= 0 ? PROJECTS[(currentIdx + 1) % PROJECTS.length] : null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          className={styles.backdrop}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <motion.div
            key={project.id}
            className={styles.dialog}
            style={{ '--case-accent': project.accent }}
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.36, ease: EASE }}
          >
            <span className={styles.accentBar} aria-hidden="true" />

            {/* Sticky Modal Header */}
            <div className={styles.header}>
              <div className={styles.headerMeta}>
                <span className={styles.numBadge}>{project.number}</span>
                <span className={styles.statusBadge}>
                  <i /> {project.caseStudy.status}
                </span>
                <span className={styles.timelineText}>{project.caseStudy.timeline}</span>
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

            {/* Scrollable Body */}
            <div className={styles.body}>
              <div className={styles.titleBlock}>
                <span className={styles.kicker}>{project.kicker}</span>
                <h2 id="case-study-title" className={styles.title}>
                  <span>{project.name}</span>
                  <em>{project.titleLine2}</em>
                </h2>
                <p className={styles.roleLine}>Role: {project.caseStudy.role}</p>
              </div>

              {/* Preview Image (for Cogniview / NextHire) */}
              {project.showcaseImage && (
                <div className={styles.previewWrap}>
                  <Image
                    src={project.showcaseImage}
                    alt={`${project.name} live interface preview`}
                    width={1024}
                    height={554}
                    className={styles.previewImg}
                  />
                </div>
              )}

              {/* 4-Metric Strip */}
              <div className={styles.metricsGrid}>
                {project.caseStudy.metrics.map((m) => (
                  <div key={m.label} className={styles.metricCard}>
                    <strong>{m.value}</strong>
                    <span>{m.label}</span>
                  </div>
                ))}
              </div>

              {/* Structured Challenge / Architecture / Impact */}
              <div className={styles.narrativeGrid}>
                <div className={styles.narrativeCol}>
                  <h3>01 / Challenge</h3>
                  <p>{project.caseStudy.challenge}</p>
                </div>
                <div className={styles.narrativeCol}>
                  <h3>02 / Architecture</h3>
                  <p>{project.caseStudy.architecture}</p>
                </div>
                <div className={styles.narrativeCol}>
                  <h3>03 / Impact</h3>
                  <p>{project.caseStudy.impact}</p>
                </div>
              </div>

              {/* Capabilities Checklist */}
              <div className={styles.capabilitiesBox}>
                <h3>Key Engineering Capabilities</h3>
                <ul>
                  {project.caseStudy.capabilities.map((cap) => (
                    <li key={cap}>
                      <FiCheckCircle aria-hidden="true" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className={styles.stackRow}>
                {project.tags.map((tag) => (
                  <span key={tag} className={styles.stackPill}>
                    {tag}
                  </span>
                ))}
              </div>

              {/* Primary CTAs */}
              <div className={styles.actions}>
                <a
                  href={project.liveUrl}
                  target={project.liveUrl.startsWith('http') ? '_blank' : undefined}
                  rel={project.liveUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className={styles.btnPrimary}
                  data-cursor="arrow"
                >
                  <span>{project.id === 'codesync' ? 'Request Demo' : 'Open Live Application'}</span>
                  <FiArrowUpRight aria-hidden="true" />
                </a>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.btnSecondary}
                  data-cursor="arrow"
                >
                  <FiGithub aria-hidden="true" />
                  <span>{project.id === 'codesync' ? 'GitHub Profile' : 'View Source Code'}</span>
                </a>
              </div>
            </div>

            {/* Footer Prev / Next Switcher */}
            <div className={styles.footerNav}>
              <button
                type="button"
                className={styles.navBtn}
                onClick={() => onSelectProject?.(prevProject)}
              >
                <FiArrowLeft aria-hidden="true" />
                <span>
                  <small>Previous</small>
                  <strong>{prevProject?.name}</strong>
                </span>
              </button>

              <button
                type="button"
                className={`${styles.navBtn} ${styles.navBtnRight}`}
                onClick={() => onSelectProject?.(nextProject)}
              >
                <span>
                  <small>Next Case Study</small>
                  <strong>{nextProject?.name}</strong>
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

'use client';

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import {
  FiArrowUpRight,
  FiAward,
  FiCheckCircle,
  FiChevronDown,
  FiEye,
  FiX,
} from 'react-icons/fi';
import { CREDENTIAL_CATEGORIES, CREDENTIALS, CredentialItem } from '@/data/portfolio';
import { MOTION_EASE, SPRING_TACTILE } from '@/motion/motionConfig';
import EditorialReveal from '@/components/motion/EditorialReveal';
import styles from './CredentialsSection.module.scss';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const INITIAL_VISIBLE = 2;

export default React.memo(function CredentialsSection() {
  const [category, setCategory] = useState<string>('all');
  const [showAll, setShowAll] = useState(false);
  const [selected, setSelected] = useState<CredentialItem | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return undefined;
    const t = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 340);
    return () => window.clearTimeout(t);
  }, [showAll, category, mounted]);

  useEffect(() => {
    if (!selected) return undefined;
    document.body.classList.add('is-locked');
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('is-locked');
      window.removeEventListener('keydown', onKey);
    };
  }, [selected]);

  const filtered = CREDENTIALS.filter(
    (c) => category === 'all' || c.category === category
  );
  const visible = showAll ? filtered : filtered.slice(0, INITIAL_VISIBLE);

  return (
    <section
      id="credentials"
      className={styles.credentials}
      aria-labelledby="credentials-heading"
    >
      <div className={styles.container}>
        <div className={styles.chapterRule}>
          <span>06 / CREDENTIALS &amp; ACHIEVEMENTS</span>
          <span className={styles.rule} aria-hidden="true" />
          <span>{CREDENTIALS.length} VERIFIED</span>
        </div>

        <div className={styles.headerBlock}>
          <EditorialReveal>
            <h2 id="credentials-heading" className={styles.headline}>
              <span className={styles.sans}>Always learning,</span>{' '}
              <em className={styles.serif}>always verified.</em>
            </h2>
          </EditorialReveal>
          <EditorialReveal delay={0.08} y={20}>
            <p className={styles.intro}>
              Industry certifications, cloud and database credentials, and engineering simulations — every item links directly to its issuer verification page.
            </p>
          </EditorialReveal>
        </div>

        {/* Animated Category Filters */}
        <div className={styles.filters} role="tablist" aria-label="Credential categories">
          {CREDENTIAL_CATEGORIES.map((cat) => {
            const count =
              cat.id === 'all'
                ? CREDENTIALS.length
                : CREDENTIALS.filter((c) => c.category === cat.id).length;
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setCategory(cat.id);
                  setShowAll(false);
                }}
                className={`${styles.filterBtn} ${active ? styles.filterActive : ''}`}
              >
                {active && (
                  <motion.span
                    layoutId="credCategoryBg"
                    className={styles.filterBg}
                    transition={SPRING_TACTILE}
                    aria-hidden="true"
                  />
                )}
                <span className={styles.filterLabel}>
                  {cat.label} <small>{count}</small>
                </span>
              </button>
            );
          })}
        </div>

        {/* Archival Credential Grid */}
        <div
          className={`${styles.grid} ${
            !showAll && visible.length <= 2 ? styles.gridFeatured : ''
          }`}
          role="list"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((cert) => (
              <motion.article
                key={cert.id}
                className={styles.card}
                role="listitem"
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, ease: MOTION_EASE.editorial }}
              >
                <div className={styles.cardHead}>
                  <div className={styles.logoBox}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={cert.image}
                      alt={`${cert.issuer} logo`}
                      className={styles.logo}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <span className={styles.status}>
                    <FiCheckCircle aria-hidden="true" /> {cert.issueDate}
                  </span>
                </div>

                <span className={styles.issuer}>
                  {cert.issuer} · {cert.credentialType}
                </span>
                <h3 className={styles.title}>{cert.name}</h3>
                <p className={styles.desc}>{cert.description}</p>

                <div className={styles.tags}>
                  {cert.competencies.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>

                <div className={styles.cardFoot}>
                  <button
                    type="button"
                    onClick={() => setSelected(cert)}
                    className={styles.inspectBtn}
                    data-cursor="view"
                  >
                    <FiEye aria-hidden="true" /> Inspect
                  </button>
                  <a
                    href={cert.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.verifyLink}
                    data-cursor="arrow"
                    aria-label={`Verify ${cert.name}`}
                  >
                    Verify <FiArrowUpRight aria-hidden="true" />
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {filtered.length > INITIAL_VISIBLE && (
          <div className={styles.expandWrap}>
            <span className={styles.expandMeta}>
              Showing {visible.length} of {filtered.length} verified credentials
            </span>
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className={styles.expandBtn}
              aria-expanded={showAll}
            >
              <FiAward aria-hidden="true" />
              <span>
                {showAll ? 'Show fewer credentials' : 'View all credentials'}
              </span>
              {!showAll && (
                <span className={styles.expandCount}>
                  +{filtered.length - INITIAL_VISIBLE}
                </span>
              )}
              <FiChevronDown
                className={`${styles.expandChevron} ${showAll ? styles.rotated : ''}`}
                aria-hidden="true"
              />
            </button>
          </div>
        )}
      </div>

      {/* Credential Quick-Inspect Modal */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {selected && (
              <motion.div
                className={styles.modalBackdrop}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelected(null)}
                role="dialog"
                aria-modal="true"
                aria-labelledby="cred-modal-title"
              >
                <motion.div
                  className={styles.modalCard}
                  onClick={(e) => e.stopPropagation()}
                  initial={{ opacity: 0, scale: 0.94, y: 14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 10 }}
                  transition={{ duration: 0.26, ease: MOTION_EASE.editorial }}
                >
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className={styles.modalClose}
                    aria-label="Close credential preview"
                  >
                    <FiX />
                  </button>

                  <div className={styles.modalTop}>
                    <div className={styles.modalLogoBox}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={selected.image}
                        alt={`${selected.issuer} logo`}
                        className={styles.logo}
                      />
                    </div>
                    <div>
                      <span className={styles.modalVerified}>
                        <FiCheckCircle aria-hidden="true" /> {selected.verificationStatus}
                      </span>
                      <p className={styles.modalIssuer}>
                        {selected.issuer} · Issued {selected.issueDate}
                      </p>
                    </div>
                  </div>

                  <h3 id="cred-modal-title" className={styles.modalTitle}>
                    {selected.name}
                  </h3>
                  <p className={styles.modalDesc}>{selected.description}</p>
                  <div className={styles.tags}>
                    {selected.competencies.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                  <a
                    href={selected.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.modalCta}
                    data-cursor="arrow"
                  >
                    Verify Official Credential <FiArrowUpRight aria-hidden="true" />
                  </a>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
});

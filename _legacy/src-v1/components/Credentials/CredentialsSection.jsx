'use client';

import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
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
import { CREDENTIAL_CATEGORIES, CREDENTIALS } from '../../data/portfolioData';
import styles from './CredentialsSection.module.scss';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const INITIAL_COUNT = 3;

export default function CredentialsSection() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showAll, setShowAll] = useState(false);
  const [previewCert, setPreviewCert] = useState(null);
  const [mounted, setMounted] = useState(false);
  const containerRef = useRef(null);
  const topLineRef = useRef(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!previewCert) return undefined;
    document.body.classList.add('modal-open');
    window.__pauseScroll?.(true);
    const onKey = (e) => {
      if (e.key === 'Escape') setPreviewCert(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('modal-open');
      window.__pauseScroll?.(false);
      window.removeEventListener('keydown', onKey);
    };
  }, [previewCert]);

  const filteredCredentials = CREDENTIALS.filter(
    (cert) => selectedCategory === 'all' || cert.category === selectedCategory
  );

  const visibleCredentials = showAll
    ? filteredCredentials
    : filteredCredentials.slice(0, INITIAL_COUNT);

  const handleCategorySelect = (categoryId) => {
    setSelectedCategory(categoryId);
    setShowAll(false);
    window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 260);
  };

  const handleToggleShowAll = () => {
    setShowAll((prev) => {
      const next = !prev;
      if (!next && containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        if (rect.top < 0) {
          containerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
      window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 360);
      return next;
    });
  };

  useEffect(() => {
    if (typeof window === 'undefined' || !containerRef.current) return undefined;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      if (topLineRef.current) gsap.set(topLineRef.current, { scaleX: 1, opacity: 1 });
      return undefined;
    }

    const ctx = gsap.context(() => {
      if (topLineRef.current) {
        gsap.fromTo(
          topLineRef.current,
          { scaleX: 0, opacity: 0 },
          {
            scaleX: 1,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.inOut',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 86%',
              once: true,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className={styles.credentialsContainer}>
      <div ref={topLineRef} className={styles.topDividerLine} aria-hidden="true" />

      {/* Verification Summary Strip */}
      <div className={styles.summaryStrip}>
        <div className={styles.summaryItem}>
          <FiAward aria-hidden="true" />
          <strong>{CREDENTIALS.length}</strong>
          <span>Verified Credentials</span>
        </div>
        <span className={styles.summaryDot} aria-hidden="true">·</span>
        <span className={styles.summaryMeta}>
          Cloud, DevOps, APIs, Databases, Industry Simulations &amp; Language Proficiency
        </span>
      </div>

      {/* Category Filter Tabs with layoutId Spring Pill */}
      <div className={styles.categoryBar} role="tablist" aria-label="Filter credentials by category">
        {CREDENTIAL_CATEGORIES.map((cat) => {
          const count =
            cat.id === 'all'
              ? CREDENTIALS.length
              : CREDENTIALS.filter((c) => c.category === cat.id).length;
          const isActive = selectedCategory === cat.id;

          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`${styles.categoryTab} ${isActive ? styles.categoryTabActive : ''}`}
              onClick={() => handleCategorySelect(cat.id)}
            >
              {isActive && (
                <motion.span
                  layoutId="credFilterPill"
                  className={styles.categoryActiveBg}
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  aria-hidden="true"
                />
              )}
              <span className={styles.categoryLabelWrap}>
                <span>{cat.label}</span>
                <span className={styles.categoryCount}>{count}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Credential Cards Grid */}
      <div className={styles.cardsGrid} role="list">
        <AnimatePresence mode="popLayout">
          {visibleCredentials.map((cert) => (
            <motion.article
              key={cert.id}
              className={styles.card}
              role="listitem"
              layout
              initial={{ opacity: 0, y: 22, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className={styles.cardTopBorder} aria-hidden="true" />

              <div className={styles.cardHeader}>
                <div className={styles.logoContainer}>
                  <Image
                    src={cert.image}
                    alt={`${cert.issuer} logo`}
                    className={styles.logoImg}
                    width={40}
                    height={40}
                    sizes="40px"
                    loading="lazy"
                  />
                </div>

                <div className={styles.badgePill}>
                  <FiCheckCircle className={styles.badgeIcon} aria-hidden="true" />
                  <span>{cert.verificationStatus}</span>
                </div>
              </div>

              <div className={styles.cardContent}>
                <div className={styles.cardMetaRow}>
                  <span className={styles.issuerTag}>
                    {cert.issuer} {'//'} {cert.issueDate}
                  </span>
                  <span className={styles.typeTag}>{cert.credentialType}</span>
                </div>

                <h3 className={styles.cardTitle}>{cert.name}</h3>

                <p className={styles.cardDescription}>{cert.description}</p>

                <div className={styles.tagList} aria-label="Core competencies">
                  {cert.competencies.map((tag) => (
                    <span key={tag} className={styles.competencyTag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className={styles.cardFooter}>
                <button
                  type="button"
                  className={styles.quickInspectBtn}
                  onClick={() => setPreviewCert(cert)}
                  data-cursor="view"
                >
                  <FiEye aria-hidden="true" />
                  <span>Quick Inspect</span>
                </button>
                <a
                  href={cert.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.directVerifyLink}
                  data-cursor="arrow"
                  aria-label={`Verify ${cert.name} credential (opens in new tab)`}
                >
                  <span>Verify</span>
                  <FiArrowUpRight aria-hidden="true" />
                </a>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>

      {/* View More / Show Less Toggle */}
      {filteredCredentials.length > INITIAL_COUNT && (
        <div className={styles.viewMoreContainer}>
          <div className={styles.viewMoreStatusPill} aria-live="polite">
            <span className={styles.statusPulseDot} aria-hidden="true" />
            <span>
              {showAll
                ? `Showing all ${filteredCredentials.length} verified credentials`
                : `Showing ${INITIAL_COUNT} of ${filteredCredentials.length} verified credentials`}
            </span>
          </div>

          <button
            type="button"
            className={`${styles.viewMoreButton} ${showAll ? styles.viewMoreButtonExpanded : ''}`}
            onClick={handleToggleShowAll}
            aria-expanded={showAll}
          >
            <span className={styles.viewMoreDot} aria-hidden="true" />
            <span className={styles.viewMoreLabel}>
              {showAll
                ? 'Show Fewer Certifications'
                : `View All Certifications (${filteredCredentials.length})`}
            </span>
            {!showAll && (
              <span className={styles.remainingBadge}>
                +{filteredCredentials.length - INITIAL_COUNT} more
              </span>
            )}
            <FiChevronDown
              className={`${styles.viewMoreChevron} ${showAll ? styles.viewMoreChevronOpen : ''}`}
              aria-hidden="true"
            />
          </button>
        </div>
      )}

      {/* Accessible Quick-Inspect Modal */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {previewCert && (
              <motion.div
                className={styles.modalBackdrop}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setPreviewCert(null)}
                role="dialog"
                aria-modal="true"
                aria-labelledby="cred-preview-title"
              >
                <motion.div
                  className={styles.modalCard}
                  onClick={(e) => e.stopPropagation()}
                  initial={{ opacity: 0, scale: 0.94, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 14 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <button
                    type="button"
                    className={styles.modalClose}
                    onClick={() => setPreviewCert(null)}
                    aria-label="Close credential preview"
                  >
                    <FiX />
                  </button>

                  <div className={styles.modalHead}>
                    <div className={styles.modalLogo}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={previewCert.image}
                        alt={`${previewCert.issuer} logo`}
                        className={styles.modalLogoImg}
                      />
                    </div>
                    <div>
                      <span className={styles.modalStatus}>
                        <FiCheckCircle aria-hidden="true" /> {previewCert.verificationStatus}
                      </span>
                      <p className={styles.modalIssuer}>
                        {previewCert.issuer} · Issued {previewCert.issueDate}
                      </p>
                    </div>
                  </div>

                  <h3 id="cred-preview-title" className={styles.modalTitle}>
                    {previewCert.name}
                  </h3>
                  <p className={styles.modalType}>{previewCert.credentialType}</p>
                  <p className={styles.modalDesc}>{previewCert.description}</p>

                  <div className={styles.modalTags}>
                    {previewCert.competencies.map((t) => (
                      <span key={t} className={styles.competencyTag}>
                        {t}
                      </span>
                    ))}
                  </div>

                  <a
                    href={previewCert.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.modalVerifyBtn}
                    data-cursor="arrow"
                  >
                    <span>Verify Official Credential</span>
                    <FiArrowUpRight aria-hidden="true" />
                  </a>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}

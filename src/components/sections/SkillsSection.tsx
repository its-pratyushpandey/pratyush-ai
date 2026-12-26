'use client';

import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiArrowRight, FiCheckCircle, FiCpu, FiLayers } from 'react-icons/fi';
import {
  PIPELINE_STAGES,
  SKILL_ECOSYSTEM_DOMAINS,
  SKILL_MARQUEE_ITEMS,
} from '@/data/portfolio';
import { MOTION_EASE, SPRING_TACTILE } from '@/motion/motionConfig';
import KineticDropHeadline from '@/components/motion/KineticDropHeadline';
import styles from './SkillsSection.module.scss';

export default React.memo(function SkillsSection() {
  const [domainIdx, setDomainIdx] = useState(0);
  const [stageIdx, setStageIdx] = useState(0);
  const kineticIntroRef = useRef<HTMLDivElement | null>(null);

  const activeDomain = SKILL_ECOSYSTEM_DOMAINS[domainIdx];
  const activeStage = PIPELINE_STAGES[stageIdx];

  return (
    <section
      id="skills"
      className={styles.skills}
      aria-labelledby="skills-heading"
    >
      <div className={styles.container}>
        {/* Preserved Kinetic Drop Headline + Signature Chapter Rule */}
        <div ref={kineticIntroRef} className={styles.kineticIntroWrap}>
          <div className={styles.chapterRule}>
            <span>03 / SKILLS &amp; EXPERTISE</span>
            <span className={styles.rule} aria-hidden="true" />
            <span>TECHNICAL ECOSYSTEM</span>
          </div>

          <KineticDropHeadline
            line1="Architecting scalable systems,"
            line2="crafting intelligent products."
            pinTriggerRef={kineticIntroRef}
          />
        </div>

        {/* Editorial Sub-Headline + Intro + Highlights */}
        <div className={styles.introRow}>
          <div className={styles.introCopy}>
            <p className={styles.subHeadline}>
              <span className={styles.subSans}>Connected stack from</span>{' '}
              <em className={styles.subSerif}>prompts to production.</em>
            </p>
            <p className={styles.intro}>
              Explore all four verified engineering pillars or inspect any layer in
              the architecture flow below to see how data intake, retrieval, LLM
              evaluation, realtime APIs, and cloud delivery connect across my work.
            </p>
          </div>

          <div className={styles.summaryPills} aria-label="Capability highlights">
            <span className={styles.summaryPill}>04 Engineering Pillars</span>
            <span className={styles.summaryPill}>24 Core Technologies</span>
            <span className={styles.summaryPill}>4-Layer System Flow</span>
          </div>
        </div>

        {/* Segmented Architectural Domain Dock */}
        <div
          className={styles.domainDock}
          role="tablist"
          aria-label="Engineering capability pillars"
        >
          {SKILL_ECOSYSTEM_DOMAINS.map((domain, idx) => {
            const active = idx === domainIdx;
            return (
              <button
                key={domain.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setDomainIdx(idx)}
                className={`${styles.dockTab} ${
                  active ? styles.dockTabActive : ''
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skillsActiveDomain"
                    className={styles.dockTabBg}
                    transition={SPRING_TACTILE}
                    aria-hidden="true"
                  />
                )}
                <span className={styles.dockTabContent}>
                  <span className={styles.dockIdx}>{domain.index}</span>
                  <span className={styles.dockLabel}>{domain.shortTitle}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Full-Width Frosted Surface Panel with 3-Column Card Grid */}
        <div
          className={styles.surfacePanel}
          role="tabpanel"
          aria-label={activeDomain.title}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeDomain.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: MOTION_EASE.editorial }}
            >
              <div className={styles.panelHeader}>
                <div>
                  <span className={styles.panelEyebrow}>
                    <FiLayers aria-hidden="true" /> {activeDomain.eyebrow}
                  </span>
                  <h3 className={styles.panelTitle}>{activeDomain.title}</h3>
                </div>

                <div className={styles.panelRight}>
                  <p className={styles.panelThesis}>{activeDomain.thesis}</p>
                  <div className={styles.appliedRow}>
                    <span className={styles.appliedLabel}>Applied in</span>
                    {activeDomain.appliedProjects.map((proj) => (
                      <span key={proj} className={styles.appliedChip}>
                        {proj}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className={styles.cardsGrid}>
                {activeDomain.cards.map((card, cardIdx) => (
                  <motion.article
                    key={card.name}
                    className={styles.skillCard}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.22,
                      delay: cardIdx * 0.035,
                      ease: MOTION_EASE.editorial,
                    }}
                  >
                    <div className={styles.cardTop}>
                      <h4 className={styles.cardTitle}>{card.name}</h4>
                      <span className={styles.cardTier}>{card.tier}</span>
                    </div>
                    <p className={styles.cardDesc}>{card.description}</p>
                  </motion.article>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 4-Stage End-to-End Architecture Flow */}
        <div className={styles.flowSection}>
          <div className={styles.flowHeader}>
            <div className={styles.flowTitleWrap}>
              <FiCpu className={styles.flowIcon} aria-hidden="true" />
              <span>End-to-End System Flow — Click Any Layer</span>
            </div>
            <span className={styles.flowCounter}>
              Layer {activeStage.step} / 04
            </span>
          </div>

          <div
            className={styles.flowGrid}
            role="tablist"
            aria-label="System architecture layers"
          >
            {PIPELINE_STAGES.map((stage, idx) => {
              const active = idx === stageIdx;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setStageIdx(idx)}
                  className={`${styles.flowCard} ${
                    active ? styles.flowCardActive : ''
                  }`}
                >
                  <div>
                    <div className={styles.flowCardTop}>
                      <span className={styles.flowStep}>LAYER {stage.step}</span>
                      {idx < PIPELINE_STAGES.length - 1 && (
                        <FiArrowRight
                          className={styles.flowArrow}
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <h4 className={styles.flowCardTitle}>{stage.title}</h4>
                    <p className={styles.flowCardSub}>{stage.subtitle}</p>
                  </div>

                  <div className={styles.flowTags}>
                    {stage.tags.map((tag) => (
                      <span key={tag} className={styles.flowTag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Live Layer Specification Bar */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage.id}
              className={styles.specBar}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: MOTION_EASE.editorial }}
            >
              <div className={styles.specMain}>
                <div className={styles.specMetaRow}>
                  <span className={styles.specEyebrow}>
                    LAYER {activeStage.step} · ARCHITECTURE SPECIFICATION
                  </span>
                  <span className={styles.specProof}>
                    <FiCheckCircle aria-hidden="true" /> {activeStage.proof}
                  </span>
                </div>
                <p className={styles.specDesc}>{activeStage.roleDescription}</p>
              </div>

              <div className={styles.specChips}>
                {activeStage.connectedChips.map((chip) => (
                  <span key={chip} className={styles.specChip}>
                    {chip}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Clean Bottom Tech Marquee */}
        <div className={styles.marquee} aria-hidden="true">
          <div className={styles.marqueeTrack}>
            {[...SKILL_MARQUEE_ITEMS, ...SKILL_MARQUEE_ITEMS].map((item, idx) => (
              <span key={`${item}-${idx}`} className={styles.marqueeItem}>
                <span>{item}</span>
                <span className={styles.marqueeDiamond}>◆</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
});

'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { FiCpu, FiLayers, FiTarget, FiZap } from 'react-icons/fi';
import { SKILL_GROUPS } from '../../data/portfolioData';
import styles from './SkillsSection.module.scss';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const EASE = [0.22, 1, 0.36, 1];

function DomainIcon({ id }) {
  if (id === 'domain-think') return <FiZap aria-hidden="true" />;
  if (id === 'domain-ship') return <FiTarget aria-hidden="true" />;
  return <FiLayers aria-hidden="true" />;
}

const SkillsSection = React.forwardRef(function SkillsSection(_, ref) {
  const [activeDomainIdx, setActiveDomainIdx] = useState(0);
  const [activeItemIdx, setActiveItemIdx] = useState(0);
  const [selectedNodeId, setSelectedNodeId] = useState(SKILL_GROUPS[0].architectureNodes[0].id);
  const watermarkRef = useRef(null);

  const activeGroup = SKILL_GROUPS[activeDomainIdx];
  const allSkills = useMemo(() => SKILL_GROUPS.flatMap((g) => g.skills), []);

  const selectedNode =
    activeGroup.architectureNodes.find((n) => n.id === selectedNodeId) ||
    activeGroup.architectureNodes[0];

  const handleSelectDomain = (idx) => {
    setActiveDomainIdx(idx);
    setActiveItemIdx(0);
    setSelectedNodeId(SKILL_GROUPS[idx].architectureNodes[0].id);
    window.setTimeout(() => ScrollTrigger.refresh(), 240);
  };

  useEffect(() => {
    const el = ref?.current;
    if (!el || typeof window === 'undefined') return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = gsap.context(() => {
      if (watermarkRef.current) {
        gsap.to(watermarkRef.current, {
          yPercent: 22,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        });
      }
    }, el);

    return () => ctx.revert();
  }, [ref]);

  return (
    <section
      id="skills"
      ref={ref}
      className={styles.skills}
      style={{ '--domain-accent': activeGroup.accent, '--domain-accent-soft': activeGroup.accentSoft }}
      aria-labelledby="skills-heading"
    >
      <div className={styles.auraBg} aria-hidden="true" />

      <div className={styles.container}>
        {/* Editorial Header */}
        <div className={styles.headerWrap}>
          <div ref={watermarkRef} className={styles.watermark} aria-hidden="true">
            CAPABILITIES
          </div>

          <motion.div
            className={styles.eyebrow}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            <span className={styles.eyebrowDot} />
            <span>02 / WHAT I DO</span>
          </motion.div>

          <h2 id="skills-heading" className={styles.headline}>
            <span className={styles.headlineSans}>Architecting scalable systems,</span>
            <span className={styles.headlineSerif}>crafting intelligent products.</span>
          </h2>

          <p className={styles.intro}>
            Explore each engineering layer interactively — click any domain or blueprint node to inspect the stack, deliverables, and production patterns behind my work.
          </p>
        </div>

        {/* Continuous GPU Marquee Ribbon */}
        <div className={styles.marquee} aria-hidden="true">
          <div className={styles.marqueeTrack}>
            {[...allSkills, ...allSkills].map((skill, idx) => (
              <span key={`${skill}-${idx}`} className={styles.marqueeItem}>
                <span>{skill}</span>
                <i className={styles.marqueeDot} />
              </span>
            ))}
          </div>
        </div>

        {/* Interactive Domain Tabs */}
        <div className={styles.domainTabs} role="tablist" aria-label="Capability domains">
          {SKILL_GROUPS.map((group, idx) => {
            const isActive = idx === activeDomainIdx;
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectDomain(idx)}
                className={`${styles.domainTab} ${isActive ? styles.domainTabActive : ''}`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skillsActiveTab"
                    className={styles.domainTabBg}
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    aria-hidden="true"
                  />
                )}
                <span className={styles.tabInner}>
                  <span className={styles.tabNum}>0{idx + 1}</span>
                  <span className={styles.tabTitle}>{group.shortLabel}</span>
                  <span className={styles.tabSub}>{group.title}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Animated Domain Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeGroup.id}
            className={styles.panel}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.36, ease: EASE }}
          >
            {/* Interactive SVG System Architecture Blueprint */}
            <div className={styles.blueprintCard}>
              <div className={styles.blueprintTop}>
                <div className={styles.blueprintTitle}>
                  <FiCpu aria-hidden="true" />
                  <span>Interactive System Architecture Blueprint</span>
                </div>
                <span className={styles.blueprintHint}>Click a node to inspect</span>
              </div>

              <div className={styles.blueprintSvgWrap}>
                <svg
                  viewBox="0 0 785 128"
                  className={styles.blueprintSvg}
                  role="img"
                  aria-label={`${activeGroup.title} system architecture flow`}
                >
                  {/* Animated dashed signal edges */}
                  {activeGroup.architectureEdges.map(([fromId, toId], eIdx) => {
                    const from = activeGroup.architectureNodes.find((n) => n.id === fromId);
                    const to = activeGroup.architectureNodes.find((n) => n.id === toId);
                    if (!from || !to) return null;
                    const x1 = from.x + 76;
                    const x2 = to.x - 76;
                    return (
                      <g key={`${fromId}-${toId}`}>
                        <line
                          x1={x1}
                          y1={from.y}
                          x2={x2}
                          y2={to.y}
                          className={styles.edgeBase}
                        />
                        <line
                          x1={x1}
                          y1={from.y}
                          x2={x2}
                          y2={to.y}
                          className={styles.edgePulse}
                          style={{ animationDelay: `${eIdx * 0.35}s` }}
                        />
                      </g>
                    );
                  })}

                  {/* Interactive Architecture Nodes */}
                  {activeGroup.architectureNodes.map((node) => {
                    const isSelected = node.id === selectedNode.id;
                    return (
                      <g
                        key={node.id}
                        transform={`translate(${node.x}, ${node.y})`}
                        onClick={() => setSelectedNodeId(node.id)}
                        onMouseEnter={() => setSelectedNodeId(node.id)}
                        className={`${styles.svgNode} ${isSelected ? styles.svgNodeActive : ''}`}
                        role="button"
                        tabIndex={0}
                        aria-label={`Inspect ${node.label} layer`}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedNodeId(node.id);
                          }
                        }}
                      >
                        <rect
                          x="-76"
                          y="-34"
                          width="152"
                          height="68"
                          rx="14"
                          className={styles.nodeRect}
                        />
                        <text y="-10" textAnchor="middle" className={styles.nodeTier}>
                          {node.tier.toUpperCase()}
                        </text>
                        <text y="12" textAnchor="middle" className={styles.nodeLabel}>
                          {node.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Mobile-friendly clickable node selector */}
              <div className={styles.mobileNodeTabs}>
                {activeGroup.architectureNodes.map((node) => (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedNodeId(node.id)}
                    className={`${styles.mobileNodeBtn} ${
                      node.id === selectedNode.id ? styles.mobileNodeBtnActive : ''
                    }`}
                  >
                    <span>{node.tier}</span>
                    <strong>{node.label}</strong>
                  </button>
                ))}
              </div>

              {/* Live Node Spec Inspector */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedNode.id}
                  className={styles.inspectorBar}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className={styles.inspectorMain}>
                    <span className={styles.inspectorRole}>
                      {selectedNode.tier} · {selectedNode.role}
                    </span>
                    <p className={styles.inspectorDesc}>{selectedNode.detail}</p>
                  </div>
                  <div className={styles.inspectorUsed}>
                    <small>Applied In</small>
                    <strong>{selectedNode.usedIn}</strong>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Two-Column Details + Deliverables / Live Console */}
            <div className={styles.splitGrid}>
              {/* Left Column */}
              <div className={styles.colLeft}>
                <div className={styles.domainHeader}>
                  <span className={styles.domainBadge}>
                    <DomainIcon id={activeGroup.id} />
                    <span>{activeGroup.domain}</span>
                  </span>
                  <h3 className={styles.domainTitle}>{activeGroup.title}</h3>
                  <p className={styles.domainDesc}>{activeGroup.text}</p>
                </div>

                <div className={styles.statsRow}>
                  {activeGroup.stats.map((stat) => (
                    <div key={stat.label} className={styles.miniStat}>
                      <strong>{stat.value}</strong>
                      <span>{stat.label}</span>
                    </div>
                  ))}
                </div>

                <div className={styles.tagGrid}>
                  {activeGroup.skills.map((skill) => (
                    <span key={skill} className={styles.skillPill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Column */}
              <div className={styles.colRight}>
                <div className={styles.deliverablesList}>
                  {activeGroup.items.map((item, idx) => {
                    const isActive = idx === activeItemIdx;
                    return (
                      <button
                        key={item.name}
                        type="button"
                        onClick={() => setActiveItemIdx(idx)}
                        onMouseEnter={() => setActiveItemIdx(idx)}
                        className={`${styles.deliverableCard} ${
                          isActive ? styles.deliverableActive : ''
                        }`}
                      >
                        <div className={styles.deliverableTop}>
                          <span className={styles.deliverableIdx}>0{idx + 1}</span>
                          <span className={styles.deliverableName}>{item.name}</span>
                          <span className={styles.deliverableBadge}>{item.badge}</span>
                        </div>
                        <p className={styles.deliverableDesc}>{item.desc}</p>
                      </button>
                    );
                  })}
                </div>

                {/* Strict-containment live console (no mobile overflow!) */}
                {activeGroup.console && (
                  <div className={styles.console}>
                    <div className={styles.consoleBar}>
                      <div className={styles.consoleDots} aria-hidden="true">
                        <span />
                        <span />
                        <span />
                      </div>
                      <span className={styles.consoleTitle}>{activeGroup.console.title}</span>
                      <span className={styles.consoleLive}>
                        <i /> LIVE
                      </span>
                    </div>

                    <div className={styles.consoleBody}>
                      {activeGroup.console.type === 'code' && (
                        <pre className={styles.consolePre}>
                          <code>{activeGroup.console.snippet}</code>
                        </pre>
                      )}
                      {activeGroup.console.type === 'flow' && (
                        <div className={styles.flowList}>
                          {activeGroup.console.steps.map((step) => (
                            <div key={step.label} className={styles.flowRow}>
                              <strong>{step.label}</strong>
                              <span>{step.detail}</span>
                            </div>
                          ))}
                        </div>
                      )}
                      {activeGroup.console.type === 'pipeline' && (
                        <div className={styles.pipelineList}>
                          {activeGroup.console.stages.map((stage) => (
                            <div key={stage.name} className={styles.pipelineRow}>
                              <span className={styles.stageName}>{stage.name}</span>
                              <span className={styles.stageBadge}>{stage.status}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
});

export default SkillsSection;

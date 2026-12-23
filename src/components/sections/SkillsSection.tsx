'use client';

import React, { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiCpu, FiLayers, FiTarget, FiZap } from 'react-icons/fi';
import { SKILL_DOMAINS } from '@/data/portfolio';
import { MOTION_EASE, SPRING_TACTILE } from '@/motion/motionConfig';
import KineticDropHeadline from '@/components/motion/KineticDropHeadline';
import styles from './SkillsSection.module.scss';

function DomainIcon({ idx }: { idx: number }) {
  if (idx === 1) return <FiZap aria-hidden="true" />;
  if (idx === 2) return <FiTarget aria-hidden="true" />;
  return <FiLayers aria-hidden="true" />;
}

export default function SkillsSection() {
  const [domainIdx, setDomainIdx] = useState(0);
  const [itemIdx, setItemIdx] = useState(0);
  const [nodeId, setNodeId] = useState(SKILL_DOMAINS[0].nodes[0].id);
  const kineticIntroRef = useRef<HTMLDivElement | null>(null);

  const activeDomain = SKILL_DOMAINS[domainIdx];
  const allSkills = useMemo(() => SKILL_DOMAINS.flatMap((d) => d.skills), []);
  const activeNode =
    activeDomain.nodes.find((n) => n.id === nodeId) || activeDomain.nodes[0];

  const selectDomain = (idx: number) => {
    setDomainIdx(idx);
    setItemIdx(0);
    setNodeId(SKILL_DOMAINS[idx].nodes[0].id);
  };

  return (
    <section
      id="skills"
      className={styles.skills}
      style={{ '--domain-accent': activeDomain.accent } as React.CSSProperties}
      aria-labelledby="skills-heading"
    >
      <div className={styles.container}>
        <div ref={kineticIntroRef} className={styles.kineticIntroWrap}>
          <div className={styles.chapterRule}>
            <span>03 / SKILLS &amp; EXPERTISE</span>
            <span className={styles.rule} aria-hidden="true" />
            <span>SYSTEMS TOPOLOGY</span>
          </div>

          <KineticDropHeadline
            line1="Architecting scalable systems,"
            line2="crafting intelligent products."
            pinTriggerRef={kineticIntroRef}
          />
        </div>

        <p className={styles.intro}>
          Switch between engineering domains and inspect any node in the systems topology to see how technologies connect across my projects.
        </p>

        {/* Continuous Tech Marquee */}
        <div className={styles.marquee} aria-hidden="true">
          <div className={styles.marqueeTrack}>
            {[...allSkills, ...allSkills].map((skill, idx) => (
              <span key={`${skill}-${idx}`} className={styles.marqueeItem}>
                {skill}
                <i className={styles.marqueeDot} />
              </span>
            ))}
          </div>
        </div>

        {/* Domain Switcher Tabs */}
        <div className={styles.tabs} role="tablist" aria-label="Expertise domains">
          {SKILL_DOMAINS.map((domain, idx) => {
            const active = idx === domainIdx;
            return (
              <button
                key={domain.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => selectDomain(idx)}
                className={`${styles.tab} ${active ? styles.tabActive : ''}`}
              >
                {active && (
                  <motion.span
                    layoutId="skillsDomainPill"
                    className={styles.tabBg}
                    transition={SPRING_TACTILE}
                    aria-hidden="true"
                  />
                )}
                <span className={styles.tabContent}>
                  <span className={styles.tabIdx}>{domain.index}</span>
                  <strong>{domain.shortLabel}</strong>
                  <small>{domain.subtitle}</small>
                </span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeDomain.id}
            className={styles.panel}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: MOTION_EASE.editorial }}
          >
            {/* Interactive SVG Systems Topology */}
            <div className={styles.topologyCard}>
              <div className={styles.topologyHead}>
                <span className={styles.topologyLabel}>
                  <FiCpu aria-hidden="true" /> Interactive Architecture Topology
                </span>
                <span className={styles.topologyHint}>Hover or select a node</span>
              </div>

              <div className={styles.svgWrap}>
                <svg
                  viewBox="0 0 780 128"
                  className={styles.svg}
                  role="img"
                  aria-label={`${activeDomain.shortLabel} system flow diagram`}
                >
                  {activeDomain.edges.map(([fromId, toId], i) => {
                    const a = activeDomain.nodes.find((n) => n.id === fromId);
                    const b = activeDomain.nodes.find((n) => n.id === toId);
                    if (!a || !b) return null;
                    return (
                      <g key={`${fromId}-${toId}`}>
                        <line x1={a.x + 76} y1={a.y} x2={b.x - 76} y2={b.y} className={styles.edgeBase} />
                        <line
                          x1={a.x + 76}
                          y1={a.y}
                          x2={b.x - 76}
                          y2={b.y}
                          className={styles.edgePulse}
                          style={{ animationDelay: `${i * 0.35}s` }}
                        />
                      </g>
                    );
                  })}

                  {activeDomain.nodes.map((node) => {
                    const selected = node.id === activeNode.id;
                    return (
                      <g
                        key={node.id}
                        transform={`translate(${node.x}, ${node.y})`}
                        onClick={() => setNodeId(node.id)}
                        onMouseEnter={() => setNodeId(node.id)}
                        className={`${styles.svgNode} ${selected ? styles.svgNodeActive : ''}`}
                        role="button"
                        tabIndex={0}
                        aria-label={`Inspect ${node.label}`}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setNodeId(node.id);
                          }
                        }}
                      >
                        <rect x="-76" y="-34" width="152" height="68" rx="10" className={styles.nodeRect} />
                        <text y="-10" textAnchor="middle" className={styles.nodeTier}>
                          {node.tier.toUpperCase()}
                        </text>
                        <text y="12" textAnchor="middle" className={styles.nodeName}>
                          {node.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Mobile Node Selector */}
              <div className={styles.mobileNodes}>
                {activeDomain.nodes.map((node) => (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setNodeId(node.id)}
                    className={`${styles.mobileNodeBtn} ${
                      node.id === activeNode.id ? styles.mobileNodeActive : ''
                    }`}
                  >
                    <span>{node.tier}</span>
                    <strong>{node.label}</strong>
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeNode.id}
                  className={styles.inspector}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className={styles.inspectorBody}>
                    <span className={styles.inspectorRole}>
                      {activeNode.tier} · {activeNode.role}
                    </span>
                    <p>{activeNode.detail}</p>
                  </div>
                  <div className={styles.inspectorUsed}>
                    <small>Applied In</small>
                    <strong>{activeNode.usedIn}</strong>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Domain Details + Technical Specimen */}
            <div className={styles.split}>
              <div className={styles.left}>
                <div className={styles.domainCard}>
                  <span className={styles.domainBadge}>
                    <DomainIcon idx={domainIdx} /> {activeDomain.label}
                  </span>
                  <h3>{activeDomain.subtitle}</h3>
                  <p>{activeDomain.description}</p>
                </div>

                <div className={styles.highlightsGrid}>
                  {activeDomain.highlights.map((h) => (
                    <div key={h.label} className={styles.highlight}>
                      <strong>{h.value}</strong>
                      <span>{h.label}</span>
                    </div>
                  ))}
                </div>

                <div className={styles.skillCloud}>
                  {activeDomain.skills.map((s) => (
                    <span key={s} className={styles.skillTag}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className={styles.right}>
                <div className={styles.deliverables}>
                  {activeDomain.deliverables.map((d, idx) => (
                    <button
                      key={d.name}
                      type="button"
                      onClick={() => setItemIdx(idx)}
                      onMouseEnter={() => setItemIdx(idx)}
                      className={`${styles.delivRow} ${idx === itemIdx ? styles.delivActive : ''}`}
                    >
                      <div className={styles.delivTop}>
                        <span className={styles.delivNum}>0{idx + 1}</span>
                        <strong>{d.name}</strong>
                        <span className={styles.delivTag}>{d.tag}</span>
                      </div>
                      <p>{d.desc}</p>
                    </button>
                  ))}
                </div>

                {/* Strict-containment specimen card */}
                <div className={styles.specimen}>
                  <div className={styles.specimenBar}>
                    <span className={styles.specimenDots} aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className={styles.specimenTitle}>{activeDomain.specimen.title}</span>
                    <span className={styles.specimenLive}>LIVE</span>
                  </div>
                  <div className={styles.specimenBody}>
                    {activeDomain.specimen.type === 'code' && (
                      <pre className={styles.pre}>
                        <code>{activeDomain.specimen.snippet}</code>
                      </pre>
                    )}
                    {activeDomain.specimen.type === 'flow' && (
                      <div className={styles.listRows}>
                        {activeDomain.specimen.steps?.map((st) => (
                          <div key={st.step} className={styles.listRow}>
                            <strong>{st.step}</strong>
                            <span>{st.detail}</span>
                          </div>
                        ))}
                      </div>
                    )}
                    {activeDomain.specimen.type === 'pipeline' && (
                      <div className={styles.listRows}>
                        {activeDomain.specimen.stages?.map((st) => (
                          <div key={st.name} className={styles.listRow}>
                            <span>{st.name}</span>
                            <em className={styles.statusTag}>{st.status}</em>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

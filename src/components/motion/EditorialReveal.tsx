'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MOTION_EASE } from '@/motion/motionConfig';

interface EditorialRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: 'div' | 'span';
  y?: number;
}

export default function EditorialReveal({
  children,
  delay = 0,
  className,
  as = 'div',
  y = 28,
}: EditorialRevealProps) {
  const prefersReduced = useReducedMotion();
  const isSpan = as === 'span';

  const maskStyle: React.CSSProperties = {
    display: isSpan ? 'inline-block' : 'block',
    overflow: 'hidden',
    padding: '0.06em 0.04em 0.14em 0',
    margin: '-0.06em -0.04em -0.14em 0',
  };

  if (prefersReduced) {
    return isSpan ? (
      <span className={className}>{children}</span>
    ) : (
      <div className={className}>{children}</div>
    );
  }

  const MotionTag = isSpan ? motion.span : motion.div;

  return (
    <span style={maskStyle}>
      <MotionTag
        className={className}
        style={isSpan ? { display: 'inline-block' } : undefined}
        initial={{ opacity: 0, y }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.68, delay, ease: MOTION_EASE.editorial }}
      >
        {children}
      </MotionTag>
    </span>
  );
}

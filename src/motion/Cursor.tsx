'use client';

import React, { useEffect, useRef, useState } from 'react';
import styles from './Cursor.module.scss';

type CursorMode = 'default' | 'pointer' | 'view' | 'case' | 'arrow' | 'copy' | 'drag';

const LABELS: Record<CursorMode, string> = {
  default: '',
  pointer: '',
  view: 'VIEW',
  case: 'DOSSIER',
  arrow: '↗',
  copy: 'COPY',
  drag: 'DRAG',
};

export default function Cursor({ theme }: { theme: 'light' | 'dark' }) {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return undefined;

    setEnabled(true);

    let rafId = 0;
    let tx = -120;
    let ty = -120;
    let rx = -120;
    let ry = -120;
    let isVis = false;
    let currentMode: CursorMode = 'default';

    const tick = () => {
      rx += (tx - rx) * 0.22;
      ry += (ty - ry) * 0.22;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
      }
      if (Math.abs(tx - rx) < 0.2 && Math.abs(ty - ry) < 0.2) {
        rx = tx;
        ry = ty;
        rafId = 0;
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    const resolveMode = (target: EventTarget | null): CursorMode => {
      if (!(target instanceof HTMLElement)) return 'default';
      const custom = target.closest('[data-cursor]') as HTMLElement | null;
      if (custom) {
        const val = custom.dataset.cursor as CursorMode;
        if (val && val in LABELS) return val;
      }
      if (target.closest('input, textarea, select')) return 'default';
      if (target.closest('a, button, [role="button"], [role="tab"]')) return 'pointer';
      return 'default';
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      tx = e.clientX;
      ty = e.clientY;
      if (!isVis) {
        isVis = true;
        rx = tx;
        ry = ty;
        setVisible(true);
      }
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onOver = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const next = resolveMode(e.target);
      if (next !== currentMode) {
        currentMode = next;
        setMode(next);
      }
    };

    const onLeave = () => {
      isVis = false;
      setVisible(false);
      currentMode = 'default';
      setMode('default');
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerover', onOver, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerover', onOver);
      document.removeEventListener('mouseleave', onLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  const showDot = mode === 'default' || mode === 'pointer';

  return (
    <div
      className={`${styles.root} ${theme === 'dark' ? styles.dark : styles.light} ${
        visible ? styles.visible : ''
      }`}
      aria-hidden="true"
    >
      <div ref={dotRef} className={`${styles.dot} ${!showDot ? styles.hidden : ''}`} />
      <div ref={ringRef} className={styles.ringOuter}>
        <div className={`${styles.ring} ${styles[`mode_${mode}`]}`}>
          {LABELS[mode] && <span className={styles.label}>{LABELS[mode]}</span>}
        </div>
      </div>
    </div>
  );
}

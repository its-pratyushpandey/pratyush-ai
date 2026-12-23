'use client';

import React, { useEffect, useRef, useState } from 'react';
import styles from './InteractiveCursor.module.scss';

const CURSOR_CONFIG = {
  default: { label: '', isArrow: false },
  pointer: { label: '', isArrow: false },
  view: { label: 'VIEW ↗', isArrow: false },
  case: { label: 'CASE STUDY', isArrow: false },
  arrow: { label: '↗', isArrow: true },
  copy: { label: 'COPY', isArrow: false },
  drag: { label: 'DRAG', isArrow: false },
  explore: { label: 'EXPLORE', isArrow: false },
  talk: { label: '↗', isArrow: true },
};

export default function InteractiveCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState('default');
  const [surface, setSurface] = useState('dark');

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return undefined;

    setEnabled(true);

    let rafId = 0;
    let tx = -120;
    let ty = -120;
    let rx = -120;
    let ry = -120;
    let isVis = false;
    let activeMode = 'default';

    const updateTheme = () => {
      const snapZone = document.querySelector('[data-snap-theme]');
      const theme = snapZone?.getAttribute('data-snap-theme') || 'hero';
      setSurface(theme === 'hero' || theme === 'work' || theme === 'contact' ? 'dark' : 'light');
    };

    updateTheme();

    const observer = new MutationObserver(updateTheme);
    const snapZone = document.querySelector('[data-snap-theme]');
    if (snapZone) {
      observer.observe(snapZone, { attributes: true, attributeFilter: ['data-snap-theme'] });
    }

    const tick = () => {
      const dotEl = dotRef.current;
      const ringEl = ringRef.current;
      rx += (tx - rx) * 0.22;
      ry += (ty - ry) * 0.22;

      if (dotEl) {
        dotEl.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`;
      }
      if (ringEl) {
        ringEl.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
      }

      if (Math.abs(tx - rx) < 0.2 && Math.abs(ty - ry) < 0.2) {
        rx = tx;
        ry = ty;
        if (ringEl) {
          ringEl.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
        }
        rafId = 0;
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    const resolveMode = (target) => {
      if (!target || typeof target.closest !== 'function') return 'default';
      const custom = target.closest('[data-cursor]');
      if (custom) {
        const val = custom.getAttribute('data-cursor');
        if (val && CURSOR_CONFIG[val]) return val;
      }
      if (target.closest('input, textarea, select')) return 'default';
      if (target.closest('a, button, [role="button"], [role="tab"]')) return 'pointer';
      return 'default';
    };

    const onPointerMove = (e) => {
      if (e.pointerType === 'touch') return;
      tx = e.clientX;
      ty = e.clientY;
      if (!isVis) {
        isVis = true;
        rx = tx;
        ry = ty;
        setVisible(true);
      }
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onPointerOver = (e) => {
      if (e.pointerType === 'touch') return;
      const next = resolveMode(e.target);
      if (next !== activeMode) {
        activeMode = next;
        setMode(next);
      }
    };

    const onPointerLeave = () => {
      isVis = false;
      setVisible(false);
      activeMode = 'default';
      setMode('default');
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onPointerDown = () => {
      ringRef.current?.classList.add(styles.pressing);
    };

    const onPointerUp = () => {
      ringRef.current?.classList.remove(styles.pressing);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerover', onPointerOver, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerover', onPointerOver);
      document.removeEventListener('mouseleave', onPointerLeave);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  const cfg = CURSOR_CONFIG[mode] || CURSOR_CONFIG.default;
  const surfaceClass = surface === 'dark' ? styles.dark : styles.light;
  const showDot = mode === 'default' || mode === 'pointer';

  return (
    <div
      className={`${styles.cursorRoot} ${surfaceClass} ${visible ? styles.visible : ''}`}
      aria-hidden="true"
    >
      <div ref={dotRef} className={`${styles.dot} ${!showDot ? styles.dotHidden : ''}`} />
      <div ref={ringRef} className={styles.ringOuter}>
        <div className={`${styles.ring} ${styles[`mode_${mode}`] || ''}`}>
          {cfg.label && (
            <span className={`${styles.ringLabel} ${cfg.isArrow ? styles.ringArrow : ''}`}>
              {cfg.label}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

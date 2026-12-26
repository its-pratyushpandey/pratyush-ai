'use client';

import React, { useEffect, useRef } from 'react';
import type { PointerState } from './NeuralOrbCanvas';

export interface RippleState {
  x: number;
  y: number;
  t: number;
}

interface StarItem {
  x: number;
  y: number;
  depth: number;
  radius: number;
  baseAlpha: number;
  twinkleSpeed: number;
  phase: number;
  isBright: boolean;
  glintSize: number;
}

interface NetworkNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  depth: number;
  radius: number;
  phase: number;
  baseAlpha: number;
}

interface EdgePulse {
  a: number;
  b: number;
  p: number;
  speed: number;
}

interface MeteorItem {
  x: number;
  y: number;
  vx: number;
  vy: number;
  len: number;
  life: number;
  maxLife: number;
}

interface NeuralFieldCanvasProps {
  pointerRef?: React.MutableRefObject<PointerState>;
  ripplesRef?: React.MutableRefObject<RippleState[]>;
  paused?: boolean;
  reducedMotion?: boolean;
  className?: string;
}

function createGlowSprite(size = 64) {
  const off = document.createElement('canvas');
  off.width = size;
  off.height = size;
  const octx = off.getContext('2d');
  if (!octx) return null;
  const half = size / 2;
  const g = octx.createRadialGradient(half, half, 0, half, half, half);
  g.addColorStop(0, 'rgba(255, 255, 255, 1)');
  g.addColorStop(0.28, 'rgba(255, 255, 255, 0.45)');
  g.addColorStop(1, 'rgba(255, 255, 255, 0)');
  octx.fillStyle = g;
  octx.fillRect(0, 0, size, size);
  return off;
}

function createStars(count: number, width: number, height: number): StarItem[] {
  const list: StarItem[] = [];
  for (let i = 0; i < count; i += 1) {
    const depth = i % 3;
    const isBright = i < Math.max(8, Math.round(count * 0.1));
    list.push({
      x: Math.random() * width,
      y: Math.random() * height,
      depth,
      radius: isBright ? 1.15 + Math.random() * 0.75 : 0.45 + depth * 0.25 + Math.random() * 0.35,
      baseAlpha: isBright ? 0.65 + Math.random() * 0.3 : 0.18 + depth * 0.12 + Math.random() * 0.22,
      twinkleSpeed: 0.7 + Math.random() * 1.6,
      phase: Math.random() * Math.PI * 2,
      isBright,
      glintSize: isBright ? 4.5 + Math.random() * 4 : 0,
    });
  }
  return list;
}

function createNetworkNodes(count: number, width: number, height: number): NetworkNode[] {
  const list: NetworkNode[] = [];
  for (let i = 0; i < count; i += 1) {
    const depth = i % 3;
    const speedScale = 0.1 + depth * 0.085;
    const angle = Math.random() * Math.PI * 2;
    list.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: Math.cos(angle) * speedScale,
      vy: Math.sin(angle) * speedScale,
      depth,
      radius: 0.85 + depth * 0.48 + Math.random() * 0.3,
      phase: Math.random() * Math.PI * 2,
      baseAlpha: 0.2 + depth * 0.16,
    });
  }
  return list;
}

/**
 * Optimized monochrome night sky starfield & neural constellation.
 * Uses a cached radial-glow offscreen sprite, DPR capping (1.5x mobile / 2x desktop),
 * and pauses on tab hide or offscreen.
 */
export default function NeuralFieldCanvas({
  pointerRef,
  ripplesRef,
  paused = false,
  reducedMotion = false,
  className = '',
}: NeuralFieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === 'undefined') return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const glowSprite = createGlowSprite(64);

    let width = 1;
    let height = 1;
    let stars: StarItem[] = [];
    let particles: NetworkNode[] = [];
    let sxArr = new Float32Array(0);
    let syArr = new Float32Array(0);
    let boostArr = new Float32Array(0);
    let pulses: EdgePulse[] = [];
    let meteors: MeteorItem[] = [];
    let lastPulseTime = 0;
    let nextMeteorAt = performance.now() + 2600;
    let rafId = 0;
    let prevIsMobile = window.innerWidth < 768;
    let isTabHidden = document.hidden;

    const initSize = () => {
      const rect = canvas.getBoundingClientRect();
      const isMobile = window.innerWidth < 768;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const nextW = Math.max(1, Math.round(rect.width));
      const nextH = Math.max(1, Math.round(rect.height));

      canvas.width = Math.round(nextW * dpr);
      canvas.height = Math.round(nextH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (particles.length === 0 || isMobile !== prevIsMobile) {
        stars = createStars(isMobile ? 56 : 116, nextW, nextH);
        particles = createNetworkNodes(isMobile ? 22 : 46, nextW, nextH);
        sxArr = new Float32Array(particles.length);
        syArr = new Float32Array(particles.length);
        boostArr = new Float32Array(particles.length);
        pulses = [];
        meteors = [];
        prevIsMobile = isMobile;
      } else {
        const sx = nextW / width;
        const sy = nextH / height;
        for (let i = 0; i < stars.length; i += 1) {
          stars[i].x *= sx;
          stars[i].y *= sy;
        }
        for (let i = 0; i < particles.length; i += 1) {
          particles[i].x *= sx;
          particles[i].y *= sy;
        }
      }
      width = nextW;
      height = nextH;
    };

    initSize();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(initSize) : null;
    ro?.observe(canvas);

    const drawGlow = (x: number, y: number, radius: number, alpha: number) => {
      if (!glowSprite || alpha <= 0.01) return;
      ctx.globalAlpha = alpha;
      ctx.drawImage(glowSprite, x - radius, y - radius, radius * 2, radius * 2);
      ctx.globalAlpha = 1;
    };

    const draw = (now: number) => {
      const t = now * 0.001;
      const isMobile = width < 768;
      const linkDist = isMobile ? 124 : 162;
      const linkDistSq = linkDist * linkDist;

      const pxNorm = pointerRef?.current?.x ?? 0;
      const pyNorm = pointerRef?.current?.y ?? 0;
      const hasPointer =
        typeof pointerRef?.current?.rawX === 'number' && pointerRef.current.rawX >= 0;
      const mx = hasPointer && pointerRef?.current ? pointerRef.current.rawX : (pxNorm * 0.5 + 0.5) * width;
      const my = hasPointer && pointerRef?.current ? pointerRef.current.rawY : (pyNorm * 0.5 + 0.5) * height;
      const pointerRadius = 185;
      const pointerRadiusSq = pointerRadius * pointerRadius;

      ctx.clearRect(0, 0, width, height);

      // 1. Twinkling starfield (non-bright dots batched into 3 alpha buckets)
      const starBuckets: [number, number, number][][] = [[], [], []];
      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        const par = (s.depth + 1) * 3.0;
        const sx = s.x - pxNorm * par;
        const sy = s.y - pyNorm * par;
        const twinkle = reducedMotion ? 1 : 0.62 + Math.sin(t * s.twinkleSpeed + s.phase) * 0.38;
        const alpha = Math.max(0.08, Math.min(1, s.baseAlpha * twinkle));

        if (s.isBright && alpha > 0.38) {
          drawGlow(sx, sy, s.radius * 4.5, alpha * 0.42);
          const gl = s.glintSize * (0.75 + twinkle * 0.35);
          ctx.strokeStyle = `rgba(255, 255, 255, ${(alpha * 0.55).toFixed(3)})`;
          ctx.lineWidth = 0.65;
          ctx.beginPath();
          ctx.moveTo(sx - gl, sy);
          ctx.lineTo(sx + gl, sy);
          ctx.moveTo(sx, sy - gl);
          ctx.lineTo(sx, sy + gl);
          ctx.stroke();

          ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(sx, sy, s.radius, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const bIdx = alpha < 0.28 ? 0 : alpha < 0.55 ? 1 : 2;
          starBuckets[bIdx].push([sx, sy, s.radius]);
        }
      }
      const bucketStyles = [
        'rgba(255, 255, 255, 0.2)',
        'rgba(255, 255, 255, 0.42)',
        'rgba(255, 255, 255, 0.72)',
      ];
      for (let b = 0; b < 3; b += 1) {
        const list = starBuckets[b];
        if (!list.length) continue;
        ctx.fillStyle = bucketStyles[b];
        ctx.beginPath();
        for (let i = 0; i < list.length; i += 1) {
          const [sx, sy, r] = list[i];
          ctx.moveTo(sx + r, sy);
          ctx.arc(sx, sy, r, 0, Math.PI * 2);
        }
        ctx.fill();
      }

      // 2. Occasional diagonal shooting star
      if (!reducedMotion && now >= nextMeteorAt && meteors.length < 1) {
        nextMeteorAt = now + 4800 + Math.random() * 2800;
        const startX = width * (0.18 + Math.random() * 0.55);
        const startY = height * (0.04 + Math.random() * 0.24);
        const speed = 7 + Math.random() * 3.5;
        meteors.push({
          x: startX,
          y: startY,
          vx: speed * 0.88,
          vy: speed * 0.46,
          len: isMobile ? 80 : 132,
          life: 0,
          maxLife: 48,
        });
      }

      for (let i = meteors.length - 1; i >= 0; i -= 1) {
        const m = meteors[i];
        m.x += m.vx;
        m.y += m.vy;
        m.life += 1;
        if (m.life >= m.maxLife) {
          meteors.splice(i, 1);
          continue;
        }
        const env = Math.sin((m.life / m.maxLife) * Math.PI);
        const mag = Math.hypot(m.vx, m.vy) || 1;
        const tailX = m.x - (m.vx / mag) * m.len;
        const tailY = m.y - (m.vy / mag) * m.len;

        const mGrad = ctx.createLinearGradient(tailX, tailY, m.x, m.y);
        mGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
        mGrad.addColorStop(0.75, `rgba(255, 255, 255, ${(env * 0.35).toFixed(3)})`);
        mGrad.addColorStop(1, `rgba(255, 255, 255, ${(env * 0.92).toFixed(3)})`);

        ctx.strokeStyle = mGrad;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(m.x, m.y);
        ctx.stroke();

        drawGlow(m.x, m.y, 5.5, env * 0.95);
      }

      // 3. Neural network constellation drift & click ripples
      const activeRipples = ripplesRef?.current || [];
      for (let i = activeRipples.length - 1; i >= 0; i -= 1) {
        if (now - activeRipples[i].t > 1400) {
          activeRipples.splice(i, 1);
        }
      }

      if (!reducedMotion) {
        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];
          p.x += p.vx + Math.sin(t * 0.45 + p.phase) * 0.08;
          p.y += p.vy + Math.cos(t * 0.38 + p.phase * 1.1) * 0.08;
          if (p.x < -30) p.x = width + 30;
          else if (p.x > width + 30) p.x = -30;
          if (p.y < -30) p.y = height + 30;
          else if (p.y > height + 30) p.y = -30;
        }
      }

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        const par = (p.depth + 1) * 6.5;
        let sx = p.x - pxNorm * par;
        let sy = p.y - pyNorm * par;
        let boost = 0;

        if (hasPointer) {
          const dx = mx - sx;
          const dy = my - sy;
          const dSq = dx * dx + dy * dy;
          if (dSq < pointerRadiusSq) {
            const d = Math.sqrt(dSq) || 1;
            const factor = 1 - d / pointerRadius;
            boost = factor * 0.7;
            sx += (dx / d) * factor * (4 + p.depth * 2.5);
            sy += (dy / d) * factor * (4 + p.depth * 2.5);
          }
        }

        for (let r = 0; r < activeRipples.length; r += 1) {
          const rip = activeRipples[r];
          const age = (now - rip.t) / 1400;
          const ringR = age * Math.max(width, height) * 0.42;
          const dx = sx - rip.x;
          const dy = sy - rip.y;
          const d = Math.hypot(dx, dy) || 1;
          const band = Math.abs(d - ringR);
          if (band < 64) {
            const wave = (1 - band / 64) * (1 - age);
            boost = Math.min(1, boost + wave * 0.95);
            sx += (dx / d) * wave * 5;
            sy += (dy / d) * wave * 5;
          }
        }

        sxArr[i] = sx;
        syArr[i] = sy;
        boostArr[i] = boost;
      }

      const candidateEdges: [number, number][] = [];
      ctx.lineWidth = 0.72;
      for (let i = 0; i < particles.length; i += 1) {
        const pi = particles[i];
        const x1 = sxArr[i];
        const y1 = syArr[i];

        for (let j = i + 1; j < particles.length; j += 1) {
          const pj = particles[j];
          if (Math.abs(pi.depth - pj.depth) > 1) continue;

          const dx = sxArr[j] - x1;
          const dy = syArr[j] - y1;
          const dSq = dx * dx + dy * dy;
          if (dSq > linkDistSq) continue;

          const d = Math.sqrt(dSq);
          const fade = 1 - d / linkDist;
          const hoverBoost = Math.max(boostArr[i], boostArr[j]);
          const alpha = fade * (0.14 + hoverBoost * 0.28);
          if (alpha < 0.015) continue;

          ctx.strokeStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(sxArr[j], syArr[j]);
          ctx.stroke();

          if (!reducedMotion && fade > 0.26 && candidateEdges.length < 40) {
            candidateEdges.push([i, j]);
          }
        }
      }

      if (
        !reducedMotion &&
        candidateEdges.length > 0 &&
        now - lastPulseTime > 440 &&
        pulses.length < (isMobile ? 4 : 7)
      ) {
        lastPulseTime = now;
        const edge = candidateEdges[Math.floor(Math.random() * candidateEdges.length)];
        pulses.push({
          a: edge[0],
          b: edge[1],
          p: 0,
          speed: 0.014 + Math.random() * 0.014,
        });
      }

      for (let i = pulses.length - 1; i >= 0; i -= 1) {
        const pulse = pulses[i];
        pulse.p += pulse.speed;
        if (pulse.p >= 1) {
          pulses.splice(i, 1);
          continue;
        }
        const ax = sxArr[pulse.a];
        const ay = syArr[pulse.a];
        const bx = sxArr[pulse.b];
        const by = syArr[pulse.b];
        const tailP = Math.max(0, pulse.p - 0.26);
        const tx = ax + (bx - ax) * tailP;
        const ty = ay + (by - ay) * tailP;
        const x = ax + (bx - ax) * pulse.p;
        const y = ay + (by - ay) * pulse.p;
        const env = Math.sin(pulse.p * Math.PI);

        ctx.strokeStyle = `rgba(255, 255, 255, ${(env * 0.72).toFixed(3)})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(x, y);
        ctx.stroke();

        drawGlow(x, y, 10, env * 0.85);
        ctx.fillStyle = `rgba(255, 255, 255, ${(env * 0.98).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.lineWidth = 0.72;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        const sx = sxArr[i];
        const sy = syArr[i];
        const twinkle = reducedMotion ? 1 : 0.78 + Math.sin(t * 1.3 + p.phase) * 0.22;
        const alpha = Math.min(0.98, p.baseAlpha * twinkle + boostArr[i] * 0.55);
        const radius = p.radius + boostArr[i] * 0.9;

        if (boostArr[i] > 0.12) {
          drawGlow(sx, sy, radius * 4.5, boostArr[i] * 0.4);
        }

        ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let r = 0; r < activeRipples.length; r += 1) {
        const rip = activeRipples[r];
        const age = (now - rip.t) / 1400;
        const radius = age * Math.max(width, height) * 0.42;
        const alpha = (1 - age) * (1 - age) * 0.32;
        ctx.strokeStyle = `rgba(128, 232, 224, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, radius, 0, Math.PI * 2);
        ctx.stroke();
      }
    };

    const tick = (now: number) => {
      if (paused || reducedMotion || isTabHidden) {
        rafId = 0;
        return;
      }
      draw(now);
      rafId = requestAnimationFrame(tick);
    };

    const onVisibilityChange = () => {
      isTabHidden = document.hidden;
      if (!isTabHidden && !paused && !reducedMotion && !rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    draw(performance.now());
    if (!paused && !reducedMotion && !isTabHidden) {
      rafId = requestAnimationFrame(tick);
    }

    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      ro?.disconnect();
    };
  }, [pointerRef, ripplesRef, paused, reducedMotion]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}

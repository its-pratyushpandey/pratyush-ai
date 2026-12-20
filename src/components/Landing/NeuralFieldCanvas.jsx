'use client';

import React, { useEffect, useRef } from 'react';

function createStars(count, width, height) {
  const list = [];
  for (let i = 0; i < count; i += 1) {
    const depth = i % 3; // 0 far, 1 mid, 2 near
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

function createNetworkNodes(count, width, height) {
  const list = [];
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
 * Pure-white night sky starfield with occasional diagonal shooting stars,
 * twinkling 4-point star glints, white neural network constellation,
 * fiber-optic white signal pulses, and expanding white click ripples.
 */
export default function NeuralFieldCanvas({
  pointerRef,
  ripplesRef,
  paused = false,
  reducedMotion = false,
  className = '',
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === 'undefined') return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = 1;
    let height = 1;
    let stars = [];
    let particles = [];
    let pulses = [];
    let meteors = [];
    let lastPulseTime = 0;
    let nextMeteorAt = performance.now() + 2600;
    let rafId = 0;
    let prevIsMobile = window.innerWidth < 768;

    const initSize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextW = Math.max(1, Math.round(rect.width));
      const nextH = Math.max(1, Math.round(rect.height));
      const isMobile = window.innerWidth < 768;

      canvas.width = Math.round(nextW * dpr);
      canvas.height = Math.round(nextH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (particles.length === 0 || isMobile !== prevIsMobile) {
        stars = createStars(isMobile ? 72 : 140, nextW, nextH);
        particles = createNetworkNodes(isMobile ? 28 : 58, nextW, nextH);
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

    const draw = (now) => {
      const t = now * 0.001;
      const isMobile = width < 768;
      const linkDist = isMobile ? 128 : 164;
      const linkDistSq = linkDist * linkDist;

      const pxNorm = pointerRef?.current?.x ?? 0;
      const pyNorm = pointerRef?.current?.y ?? 0;
      const hasPointer =
        typeof pointerRef?.current?.rawX === 'number' && pointerRef.current.rawX >= 0;
      const mx = hasPointer ? pointerRef.current.rawX : (pxNorm * 0.5 + 0.5) * width;
      const my = hasPointer ? pointerRef.current.rawY : (pyNorm * 0.5 + 0.5) * height;
      const pointerRadius = 185;
      const pointerRadiusSq = pointerRadius * pointerRadius;

      ctx.clearRect(0, 0, width, height);

      // 1. Deep night sky pure-white twinkling starfield
      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        const par = (s.depth + 1) * 3.2;
        const sx = s.x - pxNorm * par;
        const sy = s.y - pyNorm * par;
        const twinkle = reducedMotion ? 1 : 0.62 + Math.sin(t * s.twinkleSpeed + s.phase) * 0.38;
        const alpha = Math.max(0.08, Math.min(1, s.baseAlpha * twinkle));

        if (s.isBright && alpha > 0.38) {
          const halo = ctx.createRadialGradient(sx, sy, 0, sx, sy, s.radius * 4.5);
          halo.addColorStop(0, `rgba(255, 255, 255, ${(alpha * 0.4).toFixed(3)})`);
          halo.addColorStop(1, 'rgba(255, 255, 255, 0)');
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(sx, sy, s.radius * 4.5, 0, Math.PI * 2);
          ctx.fill();

          // Delicate 4-point star glint crosshair
          const gl = s.glintSize * (0.75 + twinkle * 0.35);
          ctx.strokeStyle = `rgba(255, 255, 255, ${(alpha * 0.58).toFixed(3)})`;
          ctx.lineWidth = 0.65;
          ctx.beginPath();
          ctx.moveTo(sx - gl, sy);
          ctx.lineTo(sx + gl, sy);
          ctx.moveTo(sx, sy - gl);
          ctx.lineTo(sx, sy + gl);
          ctx.stroke();
        }

        ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, s.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Subtle pure-white diagonal shooting stars
      if (!reducedMotion && now >= nextMeteorAt && meteors.length < 1) {
        nextMeteorAt = now + 4600 + Math.random() * 2800;
        const startX = width * (0.18 + Math.random() * 0.55);
        const startY = height * (0.04 + Math.random() * 0.24);
        const speed = 7 + Math.random() * 3.5;
        meteors.push({
          x: startX,
          y: startY,
          vx: speed * 0.88,
          vy: speed * 0.46,
          len: isMobile ? 85 : 135,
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

        const headGlow = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, 5.5);
        headGlow.addColorStop(0, `rgba(255, 255, 255, ${(env * 0.95).toFixed(3)})`);
        headGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = headGlow;
        ctx.beginPath();
        ctx.arc(m.x, m.y, 5.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. White neural network constellation drift & ripples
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

      const sxArr = new Float32Array(particles.length);
      const syArr = new Float32Array(particles.length);
      const boostArr = new Float32Array(particles.length);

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

      // Draw crisp pure-white neural network links
      const candidateEdges = [];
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

          if (!reducedMotion && fade > 0.26 && candidateEdges.length < 48) {
            candidateEdges.push([i, j]);
          }
        }
      }

      // Spawn pure-white signal pulses along active edges
      if (
        !reducedMotion &&
        candidateEdges.length > 0 &&
        now - lastPulseTime > 420 &&
        pulses.length < (isMobile ? 4 : 8)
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

      // Pure-white fiber-optic comet signal pulses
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

        const tailGrad = ctx.createLinearGradient(tx, ty, x, y);
        tailGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
        tailGrad.addColorStop(0.7, `rgba(255, 255, 255, ${(env * 0.55).toFixed(3)})`);
        tailGrad.addColorStop(1, `rgba(255, 255, 255, ${(env * 0.95).toFixed(3)})`);
        ctx.strokeStyle = tailGrad;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(x, y);
        ctx.stroke();

        const glow = ctx.createRadialGradient(x, y, 0, x, y, 10);
        glow.addColorStop(0, `rgba(255, 255, 255, ${(env * 0.85).toFixed(3)})`);
        glow.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(x, y, 10, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(255, 255, 255, ${(env * 0.98).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.lineWidth = 0.72;

      // Crisp white neural network nodes
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        const sx = sxArr[i];
        const sy = syArr[i];
        const twinkle = reducedMotion ? 1 : 0.78 + Math.sin(t * 1.3 + p.phase) * 0.22;
        const alpha = Math.min(0.98, p.baseAlpha * twinkle + boostArr[i] * 0.55);
        const radius = p.radius + boostArr[i] * 0.9;

        if (boostArr[i] > 0.12) {
          const halo = ctx.createRadialGradient(sx, sy, 0, sx, sy, radius * 4.5);
          halo.addColorStop(0, `rgba(255, 255, 255, ${(boostArr[i] * 0.36).toFixed(3)})`);
          halo.addColorStop(1, 'rgba(255, 255, 255, 0)');
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(sx, sy, radius * 4.5, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Crisp double pure-white click shockwave ripples
      for (let r = 0; r < activeRipples.length; r += 1) {
        const rip = activeRipples[r];
        const age = (now - rip.t) / 1400;
        const radius = age * Math.max(width, height) * 0.42;
        const alpha = (1 - age) * (1 - age) * 0.32;
        ctx.strokeStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, radius, 0, Math.PI * 2);
        ctx.stroke();

        if (age > 0.08) {
          const innerR = (age - 0.08) * Math.max(width, height) * 0.32;
          const innerA = (1 - age) * 0.16;
          ctx.strokeStyle = `rgba(228, 228, 231, ${innerA.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(rip.x, rip.y, innerR, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
    };

    const tick = (now) => {
      draw(now);
      rafId = requestAnimationFrame(tick);
    };

    draw(performance.now());

    if (!paused && !reducedMotion) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(rafId);
      ro?.disconnect();
    };
  }, [pointerRef, ripplesRef, paused, reducedMotion]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}

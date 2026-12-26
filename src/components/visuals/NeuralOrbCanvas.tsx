'use client';

import React, { useEffect, useRef } from 'react';

const NODE_COUNT = 360;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
const COMPASS_TICKS = 36;
const WAVE_DURATION = 1100;

const LATITUDES = [-60, -30, 0, 30, 60];
const LONGITUDE_COUNT = 8;
const WIRE_SEGS = 48;

const ORBIT_RINGS = [
  { rx: 0.42, rz: 0.28, radiusScale: 1.13, speed: 0.14, alpha: 0.22 },
  { rx: -0.58, rz: -0.34, radiusScale: 1.2, speed: -0.1, alpha: 0.16 },
  { rx: 1.18, rz: 0.16, radiusScale: 1.07, speed: 0.08, alpha: 0.14 },
];

type Vec3 = [number, number, number];

interface SphereNode {
  x: number;
  y: number;
  z: number;
  phase: number;
  size: number;
  isHub: boolean;
}

interface LatRing {
  pts: Vec3[];
  isEquator: boolean;
}

interface SynapticArc {
  curve: Vec3[];
  speed: number;
  offset: number;
}

export interface PointerState {
  x: number;
  y: number;
  rawX: number;
  rawY: number;
}

interface NeuralOrbCanvasProps {
  pointerRef?: React.MutableRefObject<PointerState>;
  pulseSignalRef?: React.MutableRefObject<number>;
  paused?: boolean;
  reducedMotion?: boolean;
  className?: string;
}

/** Build immutable Fibonacci lattice nodes, neural lattice edges, wireframe, and arcs. */
function buildSphereData() {
  const nodes: SphereNode[] = new Array(NODE_COUNT);
  for (let i = 0; i < NODE_COUNT; i += 1) {
    const y = 1 - (i / (NODE_COUNT - 1)) * 2;
    const ringR = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = GOLDEN_ANGLE * i;
    const x = Math.cos(theta) * ringR;
    const z = Math.sin(theta) * ringR;

    const isHub = i % 31 === 0;
    nodes[i] = {
      x,
      y,
      z,
      phase: (i * 0.47) % (Math.PI * 2),
      size: isHub ? 2.1 : 0.9 + (i % 4) * 0.24,
      isHub,
    };
  }

  const edgeSet = new Set<number>();
  const latticeEdges: [number, number][] = [];
  const maxDistSq = 0.242 * 0.242;
  for (let i = 0; i < NODE_COUNT; i += 1) {
    const a = nodes[i];
    const neighbors: [number, number][] = [];
    for (let j = 0; j < NODE_COUNT; j += 1) {
      if (i === j) continue;
      const b = nodes[j];
      const dx = a.x - b.x;
      const dy = a.y - b.y;
      const dz = a.z - b.z;
      const dSq = dx * dx + dy * dy + dz * dz;
      if (dSq < maxDistSq) neighbors.push([j, dSq]);
    }
    neighbors.sort((m, n) => m[1] - n[1]);
    const limit = Math.min(2, neighbors.length);
    for (let k = 0; k < limit; k += 1) {
      const j = neighbors[k][0];
      const lo = i < j ? i : j;
      const hi = i < j ? j : i;
      const key = lo * NODE_COUNT + hi;
      if (!edgeSet.has(key)) {
        edgeSet.add(key);
        latticeEdges.push([lo, hi]);
      }
    }
  }

  const latRings: LatRing[] = LATITUDES.map((deg) => {
    const rad = (deg * Math.PI) / 180;
    const y = Math.sin(rad);
    const r = Math.cos(rad);
    const pts: Vec3[] = new Array(WIRE_SEGS + 1);
    for (let s = 0; s <= WIRE_SEGS; s += 1) {
      const a = (s / WIRE_SEGS) * Math.PI * 2;
      pts[s] = [Math.cos(a) * r, y, Math.sin(a) * r];
    }
    return { pts, isEquator: deg === 0 };
  });

  const lonRings: Vec3[][] = Array.from({ length: LONGITUDE_COUNT }, (_, idx) => {
    const lon = (idx / LONGITUDE_COUNT) * Math.PI;
    const cl = Math.cos(lon);
    const sl = Math.sin(lon);
    const pts: Vec3[] = new Array(WIRE_SEGS + 1);
    for (let s = 0; s <= WIRE_SEGS; s += 1) {
      const a = (s / WIRE_SEGS) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      pts[s] = [ca * cl, sa, ca * sl];
    }
    return pts;
  });

  const arcs: SynapticArc[] = [];
  const pairs: [number, number][] = [
    [12, 178],
    [34, 255],
    [58, 202],
    [79, 312],
    [101, 286],
    [128, 231],
    [144, 339],
    [22, 298],
    [66, 162],
    [93, 221],
    [183, 344],
    [47, 128],
  ];
  for (let p = 0; p < pairs.length; p += 1) {
    const a = nodes[pairs[p][0]];
    const b = nodes[pairs[p][1]];
    const dotVal = Math.max(-1, Math.min(1, a.x * b.x + a.y * b.y + a.z * b.z));
    const omega = Math.acos(dotVal) || 0.001;
    const sinOmega = Math.sin(omega) || 1;
    const samples = 24;
    const curve: Vec3[] = new Array(samples + 1);
    for (let s = 0; s <= samples; s += 1) {
      const f = s / samples;
      const w0 = Math.sin((1 - f) * omega) / sinOmega;
      const w1 = Math.sin(f * omega) / sinOmega;
      const lift = 1 + Math.sin(f * Math.PI) * 0.145;
      curve[s] = [
        (a.x * w0 + b.x * w1) * lift,
        (a.y * w0 + b.y * w1) * lift,
        (a.z * w0 + b.z * w1) * lift,
      ];
    }
    arcs.push({
      curve,
      speed: 0.28 + (p % 4) * 0.08,
      offset: (p * 0.19) % 1,
    });
  }

  return { nodes, latticeEdges, latRings, lonRings, arcs };
}

const SPHERE_DATA = buildSphereData();

function createOrbGlowSprite(colorStops: [number, string][], size = 64) {
  const off = document.createElement('canvas');
  off.width = size;
  off.height = size;
  const octx = off.getContext('2d');
  if (!octx) return null;
  const half = size / 2;
  const g = octx.createRadialGradient(half, half, 0, half, half, half);
  for (const [stop, color] of colorStops) {
    g.addColorStop(stop, color);
  }
  octx.fillStyle = g;
  octx.fillRect(0, 0, size, size);
  return off;
}

/**
 * 3D volumetric planetary neural globe rendered on HTML5 Canvas:
 * solid dark body + directional specular sheen + 360° Fresnel rim +
 * depth-occluded lat/lon wireframe + 360 Fibonacci nodes + neural mesh +
 * arched great-circle arcs + calibrated compass ring + drag inertia & luminous cyan-white pulse wave.
 */
export default function NeuralOrbCanvas({
  pointerRef,
  pulseSignalRef,
  paused = false,
  reducedMotion = false,
  className = '',
}: NeuralOrbCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === 'undefined') return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const glowSprite = createOrbGlowSprite(
      [
        [0, 'rgba(255, 255, 255, 1)'],
        [0.32, 'rgba(255, 255, 255, 0.4)'],
        [1, 'rgba(255, 255, 255, 0)'],
      ],
      64
    );
    const pulseSprite = createOrbGlowSprite(
      [
        [0, 'rgba(205, 252, 248, 1)'],
        [0.35, 'rgba(128, 232, 224, 0.58)'],
        [1, 'rgba(128, 232, 224, 0)'],
      ],
      64
    );

    let isTabHidden = document.hidden;
    let width = 1;
    let height = 1;
    let dpr = 1;
    let staticSphereCache: HTMLCanvasElement | null = null;
    let rafId = 0;
    let yaw = 0.44;
    let pitch = 0.26;
    let velYaw = 0;
    let velPitch = 0;
    let hoverAmt = 0;
    let localHover = { active: false, x: 0, y: 0 };

    let dragging = false;
    let dragMoved = false;
    let lastDragX = 0;
    let lastDragY = 0;

    let lastSeenPulse = pulseSignalRef?.current || 0;
    let waveStart = -99999;

    const projX = new Float32Array(NODE_COUNT);
    const projY = new Float32Array(NODE_COUNT);
    const projZ = new Float32Array(NODE_COUNT);
    const waveBoost = new Float32Array(NODE_COUNT);
    const order = new Int32Array(NODE_COUNT);
    for (let i = 0; i < NODE_COUNT; i += 1) order[i] = i;

    const buildStaticSphereCache = () => {
      const off = document.createElement('canvas');
      off.width = Math.round(width * dpr);
      off.height = Math.round(height * dpr);
      const octx = off.getContext('2d');
      if (!octx) return null;
      octx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const midX = width / 2;
      const midY = height / 2;
      const baseR = Math.min(width, height) * 0.34;
      const sphereR = baseR * 1.01;

      // Idle outer corona
      const corona = octx.createRadialGradient(midX, midY, baseR * 0.85, midX, midY, baseR * 1.28);
      corona.addColorStop(0, 'rgba(255, 255, 255, 0.14)');
      corona.addColorStop(0.38, 'rgba(255, 255, 255, 0.05)');
      corona.addColorStop(1, 'rgba(0, 0, 0, 0)');
      octx.fillStyle = corona;
      octx.beginPath();
      octx.arc(midX, midY, baseR * 1.28, 0, Math.PI * 2);
      octx.fill();

      // Solid 3D volumetric sphere body
      octx.fillStyle = 'rgba(4, 5, 8, 0.96)';
      octx.beginPath();
      octx.arc(midX, midY, sphereR, 0, Math.PI * 2);
      octx.fill();

      const specGrad = octx.createRadialGradient(
        midX - sphereR * 0.36,
        midY - sphereR * 0.36,
        0,
        midX - sphereR * 0.18,
        midY - sphereR * 0.18,
        sphereR * 0.98
      );
      specGrad.addColorStop(0, 'rgba(255, 255, 255, 0.14)');
      specGrad.addColorStop(0.42, 'rgba(255, 255, 255, 0.05)');
      specGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      octx.save();
      octx.beginPath();
      octx.arc(midX, midY, sphereR, 0, Math.PI * 2);
      octx.clip();
      octx.fillStyle = specGrad;
      octx.fillRect(midX - sphereR, midY - sphereR, sphereR * 2, sphereR * 2);

      const rimGrad = octx.createRadialGradient(midX, midY, sphereR * 0.68, midX, midY, sphereR);
      rimGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
      rimGrad.addColorStop(0.82, 'rgba(255, 255, 255, 0.04)');
      rimGrad.addColorStop(1, 'rgba(255, 255, 255, 0.16)');
      octx.fillStyle = rimGrad;
      octx.fillRect(midX - sphereR, midY - sphereR, sphereR * 2, sphereR * 2);
      octx.restore();

      // Crisp 360° Fresnel rim stroke + specular highlight arc
      octx.strokeStyle = 'rgba(255, 255, 255, 0.26)';
      octx.lineWidth = 1;
      octx.beginPath();
      octx.arc(midX, midY, sphereR, 0, Math.PI * 2);
      octx.stroke();

      octx.strokeStyle = 'rgba(255, 255, 255, 0.58)';
      octx.lineWidth = 1.4;
      octx.beginPath();
      octx.arc(midX, midY, sphereR + 0.5, Math.PI * 0.95, Math.PI * 1.58);
      octx.stroke();

      return off;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      staticSphereCache = buildStaticSphereCache();
    };

    const drawGlow = (
      x: number,
      y: number,
      radius: number,
      alpha: number,
      useCyan = false
    ) => {
      const sprite = useCyan && pulseSprite ? pulseSprite : glowSprite;
      if (!sprite || alpha <= 0.01) return;
      ctx.globalAlpha = alpha;
      ctx.drawImage(sprite, x - radius, y - radius, radius * 2, radius * 2);
      ctx.globalAlpha = 1;
    };

    resize();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    ro?.observe(canvas);

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      dragMoved = false;
      lastDragX = e.clientX;
      lastDragY = e.clientY;
      canvas.setPointerCapture?.(e.pointerId);
    };

    const onLocalMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      localHover = {
        active: true,
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
      if (dragging) {
        const dx = e.clientX - lastDragX;
        const dy = e.clientY - lastDragY;
        if (Math.abs(dx) + Math.abs(dy) > 2) dragMoved = true;
        yaw += dx * 0.008;
        pitch = Math.max(-1.05, Math.min(1.05, pitch + dy * 0.006));
        velYaw = dx * 0.0065;
        velPitch = dy * 0.0045;
        lastDragX = e.clientX;
        lastDragY = e.clientY;
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (dragging && !dragMoved && !reducedMotion) {
        waveStart = performance.now();
      }
      dragging = false;
      canvas.releasePointerCapture?.(e.pointerId);
    };

    const onLocalLeave = () => {
      localHover.active = false;
      dragging = false;
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onLocalMove, { passive: true });
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerUp);
    canvas.addEventListener('pointerleave', onLocalLeave);

    const { nodes, latticeEdges, latRings, lonRings, arcs } = SPHERE_DATA;

    const drawWireRingBatched = (
      pts: Vec3[],
      cy: number,
      sy: number,
      cx: number,
      sx: number,
      midX: number,
      midY: number,
      baseR: number,
      perspective: number,
      frontPath: Path2D,
      backPath: Path2D
    ) => {
      for (let s = 0; s < pts.length - 1; s += 1) {
        const p0 = pts[s];
        const p1 = pts[s + 1];

        const x1a = p0[0] * cy + p0[2] * sy;
        const z1a = -p0[0] * sy + p0[2] * cy;
        const y2a = p0[1] * cx - z1a * sx;
        const z2a = p0[1] * sx + z1a * cx;

        const x1b = p1[0] * cy + p1[2] * sy;
        const z1b = -p1[0] * sy + p1[2] * cy;
        const y2b = p1[1] * cx - z1b * sx;
        const z2b = p1[1] * sx + z1b * cx;

        const pa = perspective / (perspective - z2a * 0.78);
        const pb = perspective / (perspective - z2b * 0.78);
        const target = z2a + z2b > 0 ? frontPath : backPath;
        target.moveTo(midX + x1a * baseR * pa, midY + y2a * baseR * pa);
        target.lineTo(midX + x1b * baseR * pb, midY + y2b * baseR * pb);
      }
    };

    const draw = (now: number) => {
      const t = now * 0.001;
      const midX = width / 2;
      const midY = height / 2;
      const baseR = Math.min(width, height) * 0.34;
      const perspective = 3.1;

      const currentPulse = pulseSignalRef?.current || 0;
      if (currentPulse !== lastSeenPulse) {
        lastSeenPulse = currentPulse;
        if (!reducedMotion) waveStart = now;
      }

      const px = pointerRef?.current?.x || 0;
      const py = pointerRef?.current?.y || 0;

      if (!reducedMotion && !dragging) {
        yaw += 0.0034 + hoverAmt * 0.0018 + velYaw;
        pitch = Math.max(-1.05, Math.min(1.05, pitch + velPitch));
        velYaw *= 0.94;
        velPitch *= 0.94;
        const targetPitch = 0.26 + py * 0.26;
        pitch += (targetPitch - pitch) * 0.025;
      }
      hoverAmt += ((localHover.active || dragging ? 1 : 0) - hoverAmt) * 0.08;

      const ry = yaw + px * 0.38;
      const rx = pitch;
      const cy = Math.cos(ry);
      const sy = Math.sin(ry);
      const cx = Math.cos(rx);
      const sx = Math.sin(rx);

      const waveAge = (now - waveStart) / WAVE_DURATION;
      const waveActive = !reducedMotion && waveAge >= 0 && waveAge <= 1;
      const waveFrontY = waveActive ? 1.15 - waveAge * 2.3 : -99;

      ctx.clearRect(0, 0, width, height);

      const sphereR = baseR * 1.01;

      // 1-4. Draw cached idle corona + sphere body + specular + Fresnel rim in one blit
      if (staticSphereCache && !waveActive) {
        ctx.drawImage(staticSphereCache, 0, 0, width, height);
      } else {
        if (staticSphereCache) {
          ctx.drawImage(staticSphereCache, 0, 0, width, height);
        }
        if (waveActive) {
          const pulseA = Math.sin(waveAge * Math.PI) * 0.16;
          const corona = ctx.createRadialGradient(midX, midY, baseR * 0.85, midX, midY, baseR * 1.28);
          corona.addColorStop(0, `rgba(180, 245, 240, ${pulseA.toFixed(3)})`);
          corona.addColorStop(0.38, `rgba(128, 232, 224, ${(pulseA * 0.5).toFixed(3)})`);
          corona.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = corona;
          ctx.beginPath();
          ctx.arc(midX, midY, baseR * 1.28, 0, Math.PI * 2);
          ctx.fill();

          const ringR = sphereR * (0.28 + waveAge * 1.18);
          const ringA = Math.sin(waveAge * Math.PI) * 0.48;
          ctx.strokeStyle = `rgba(128, 232, 224, ${ringA.toFixed(3)})`;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(midX, midY, ringR, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // 2. Calibrated outer gyroscopic compass ring (36 ticks, batched)
      const compassR = baseR * 1.24;
      const compassRot = reducedMotion ? 0 : -t * 0.06;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.arc(midX, midY, compassR, 0, Math.PI * 2);
      ctx.stroke();

      const minorTicks = new Path2D();
      const majorTicks = new Path2D();
      for (let k = 0; k < COMPASS_TICKS; k += 1) {
        const a = (k / COMPASS_TICKS) * Math.PI * 2 + compassRot;
        const isMajor = k % 9 === 0;
        const inner = compassR - (isMajor ? 6.5 : 3);
        const outer = compassR + (isMajor ? 3 : 0);
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        const target = isMajor ? majorTicks : minorTicks;
        target.moveTo(midX + ca * inner, midY + sa * inner);
        target.lineTo(midX + ca * outer, midY + sa * outer);
      }
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
      ctx.lineWidth = 0.65;
      ctx.stroke(minorTicks);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.42)';
      ctx.lineWidth = 1;
      ctx.stroke(majorTicks);

      // 5. Depth-occluded 3D latitude & longitude wireframe (2 batched strokes total)
      const wireFront = new Path2D();
      const wireBack = new Path2D();
      for (let i = 0; i < latRings.length; i += 1) {
        drawWireRingBatched(
          latRings[i].pts,
          cy,
          sy,
          cx,
          sx,
          midX,
          midY,
          baseR,
          perspective,
          wireFront,
          wireBack
        );
      }
      for (let i = 0; i < lonRings.length; i += 1) {
        drawWireRingBatched(
          lonRings[i],
          cy,
          sy,
          cx,
          sx,
          midX,
          midY,
          baseR,
          perspective,
          wireFront,
          wireBack
        );
      }
      ctx.lineWidth = 0.65;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
      ctx.stroke(wireBack);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.13)';
      ctx.stroke(wireFront);

      // 6. Three tilted orbital rings + satellite beacons
      const ringSegs = 68;
      for (let r = 0; r < ORBIT_RINGS.length; r += 1) {
        const ring = ORBIT_RINGS[r];
        const ringR = baseR * ring.radiusScale;
        const spin = reducedMotion ? 0 : t * ring.speed;
        const crx = Math.cos(ring.rx + py * 0.16);
        const srx = Math.sin(ring.rx + py * 0.16);
        const crz = Math.cos(ring.rz + spin * 0.35 + px * 0.12);
        const srz = Math.sin(ring.rz + spin * 0.35 + px * 0.12);

        ctx.strokeStyle = `rgba(255, 255, 255, ${(ring.alpha + hoverAmt * 0.08).toFixed(3)})`;
        ctx.lineWidth = 0.78;
        ctx.beginPath();
        for (let s = 0; s <= ringSegs; s += 1) {
          const a = (s / ringSegs) * Math.PI * 2;
          const x0 = Math.cos(a) * ringR;
          const z0 = Math.sin(a) * ringR;
          const y1 = -z0 * srx;
          const z1 = z0 * crx;
          const x2 = x0 * crz - y1 * srz;
          const y2 = x0 * srz + y1 * crz;
          const p = perspective / (perspective - (z1 / baseR) * 0.72);
          const sxp = midX + x2 * p;
          const syp = midY + y2 * p;
          if (s === 0) ctx.moveTo(sxp, syp);
          else ctx.lineTo(sxp, syp);
        }
        ctx.stroke();

        const satA = reducedMotion ? r * 2.1 : t * ring.speed * 2.2 + r * 2.1;
        const sx0 = Math.cos(satA) * ringR;
        const sz0 = Math.sin(satA) * ringR;
        const sy1 = -sz0 * srx;
        const sz1 = sz0 * crx;
        const sx2 = sx0 * crz - sy1 * srz;
        const sy2 = sx0 * srz + sy1 * crz;
        const sp = perspective / (perspective - (sz1 / baseR) * 0.72);
        const satX = midX + sx2 * sp;
        const satY = midY + sy2 * sp;
        const frontFade = sz1 > 0 ? 1 : 0.35;
        drawGlow(satX, satY, 7, frontFade * 0.92, waveActive);
      }

      // 7. Project Fibonacci neural nodes with breathing & 3D pulse wave
      for (let i = 0; i < NODE_COUNT; i += 1) {
        const n = nodes[i];
        let wBoost = 0;
        if (waveActive) {
          const dist = Math.abs(n.y - waveFrontY);
          if (dist < 0.38) {
            wBoost = (1 - dist / 0.38) * (1 - waveAge * 0.38);
          }
        }
        waveBoost[i] = wBoost;

        const breathe = reducedMotion
          ? 1
          : 1 +
            Math.sin(t * 1.4 + n.y * 2.8 + n.phase) * 0.025 +
            hoverAmt * 0.015 +
            wBoost * 0.095;
        const x0 = n.x * breathe;
        const y0 = n.y * breathe;
        const z0 = n.z * breathe;

        const x1 = x0 * cy + z0 * sy;
        const z1 = -x0 * sy + z0 * cy;
        const y2 = y0 * cx - z1 * sx;
        const z2 = y0 * sx + z1 * cx;

        const p = perspective / (perspective - z2 * 0.78);
        let sxp = midX + x1 * baseR * p;
        let syp = midY + y2 * baseR * p;

        if (localHover.active && !dragging && z2 > -0.1) {
          const dx = sxp - localHover.x;
          const dy = syp - localHover.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < 6400) {
            const d = Math.sqrt(dSq) || 1;
            const push = (1 - d / 80) * 9;
            sxp += (dx / d) * push;
            syp += (dy / d) * push;
          }
        }

        projX[i] = sxp;
        projY[i] = syp;
        projZ[i] = z2;
      }

      // 8. Front-hemisphere neural lattice chords (batched into 2 alpha buckets + wave tint)
      const latticeLow = new Path2D();
      const latticeHigh = new Path2D();
      const latticeWave = new Path2D();
      let hasWaveEdges = false;
      for (let e = 0; e < latticeEdges.length; e += 1) {
        const i = latticeEdges[e][0];
        const j = latticeEdges[e][1];
        const zMid = (projZ[i] + projZ[j]) * 0.5;
        if (zMid <= 0.08) continue;

        const wb = Math.max(waveBoost[i], waveBoost[j]);
        if (wb > 0.14) {
          hasWaveEdges = true;
          latticeWave.moveTo(projX[i], projY[i]);
          latticeWave.lineTo(projX[j], projY[j]);
        } else if (zMid > 0.54) {
          latticeHigh.moveTo(projX[i], projY[i]);
          latticeHigh.lineTo(projX[j], projY[j]);
        } else {
          latticeLow.moveTo(projX[i], projY[i]);
          latticeLow.lineTo(projX[j], projY[j]);
        }
      }
      ctx.lineWidth = 0.65;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.09)';
      ctx.stroke(latticeLow);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.19)';
      ctx.stroke(latticeHigh);
      if (hasWaveEdges) {
        ctx.strokeStyle = 'rgba(128, 232, 224, 0.44)';
        ctx.stroke(latticeWave);
      }

      // 9. Great-circle synaptic arcs with travelling beads
      for (let a = 0; a < arcs.length; a += 1) {
        const arc = arcs[a];
        const pts = arc.curve;
        const progress = reducedMotion ? 0.5 : (t * arc.speed + arc.offset) % 1;
        const headIdx = Math.floor(progress * (pts.length - 1));

        ctx.beginPath();
        let avgZ = 0;
        let headX = 0;
        let headY = 0;
        for (let s = 0; s < pts.length; s += 1) {
          const [x0, y0, z0] = pts[s];
          const x1 = x0 * cy + z0 * sy;
          const z1 = -x0 * sy + z0 * cy;
          const y2 = y0 * cx - z1 * sx;
          const z2 = y0 * sx + z1 * cx;
          const p = perspective / (perspective - z2 * 0.78);
          const xp = midX + x1 * baseR * p;
          const yp = midY + y2 * baseR * p;
          avgZ += z2;
          if (s === headIdx) {
            headX = xp;
            headY = yp;
          }
          if (s === 0) ctx.moveTo(xp, yp);
          else ctx.lineTo(xp, yp);
        }
        avgZ /= pts.length;
        const depthA = avgZ > -0.1 ? 0.3 : 0.06;
        ctx.strokeStyle = waveActive
          ? `rgba(180, 245, 240, ${(depthA + 0.08).toFixed(3)})`
          : `rgba(255, 255, 255, ${depthA.toFixed(3)})`;
        ctx.lineWidth = 0.85;
        ctx.stroke();

        if (avgZ > -0.25) {
          drawGlow(headX, headY, 7.5, 0.95, waveActive);
          ctx.fillStyle = waveActive ? '#d5fcf8' : '#ffffff';
          ctx.beginPath();
          ctx.arc(headX, headY, 1.45, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 10. Depth-sorted Fibonacci nodes + starlight cross glints on hub nodes
      order.sort((ia, ib) => projZ[ia] - projZ[ib]);

      for (let k = 0; k < NODE_COUNT; k += 1) {
        const idx = order[k];
        const n = nodes[idx];
        const z = projZ[idx];
        const wb = waveBoost[idx];
        const depthNorm = Math.max(0, Math.min(1, (z + 1.05) / 2.1));
        const alpha = Math.min(1, 0.1 + Math.pow(depthNorm, 1.45) * 0.9 + wb * 0.45);
        const r = n.size * (0.55 + depthNorm * 0.72) + wb * 1.15;

        const sxp = projX[idx];
        const syp = projY[idx];

        if ((n.isHub && depthNorm > 0.54) || wb > 0.38) {
          const glowR = r * (n.isHub ? 4.4 : 3.4);
          drawGlow(sxp, syp, glowR, alpha * 0.65, wb > 0.2);

          if (n.isHub && depthNorm > 0.62) {
            const gl = 5.5 + depthNorm * 2.5;
            ctx.strokeStyle =
              wb > 0.2
                ? `rgba(180, 245, 240, ${(alpha * 0.6).toFixed(3)})`
                : `rgba(255, 255, 255, ${(alpha * 0.5).toFixed(3)})`;
            ctx.lineWidth = 0.65;
            ctx.beginPath();
            ctx.moveTo(sxp - gl, syp);
            ctx.lineTo(sxp + gl, syp);
            ctx.moveTo(sxp, syp - gl);
            ctx.lineTo(sxp, syp + gl);
            ctx.stroke();
          }
        }

        if (wb > 0.18) {
          const mix = Math.min(1, wb);
          const red = Math.round(255 - mix * (255 - 140));
          const green = Math.round(255 - mix * (255 - 242));
          const blue = Math.round(255 - mix * (255 - 235));
          ctx.fillStyle = `rgba(${red}, ${green}, ${blue}, ${alpha.toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        }
        ctx.beginPath();
        ctx.arc(sxp, syp, r, 0, Math.PI * 2);
        ctx.fill();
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
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onLocalMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
      canvas.removeEventListener('pointerleave', onLocalLeave);
      ro?.disconnect();
    };
  }, [pointerRef, pulseSignalRef, paused, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{ touchAction: 'pan-y' }}
      aria-hidden="true"
    />
  );
}

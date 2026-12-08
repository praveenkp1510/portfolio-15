import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SOLAR_CONFIG } from '../../config/motion';
import { useMotion } from '../../hooks/useMotion';

gsap.registerPlugin(ScrollTrigger);

const DEFAULT_CAMERA_STOPS = [
  { at: 0.0, focusX: 0.72, focusY: 0.38, zoom: 1.05, tilt: 0.24 }, // Hero: Sun & inner planets
  { at: 0.2, focusX: 0.56, focusY: 0.45, zoom: 1.16, tilt: 0.3 },  // About: Earth-like planet + moon
  { at: 0.4, focusX: 0.42, focusY: 0.48, zoom: 1.1, tilt: 0.36 },  // Skills: Ringed planet
  { at: 0.62, focusX: 0.62, focusY: 0.44, zoom: 1.06, tilt: 0.28 }, // Projects: Gas giant
  { at: 0.82, focusX: 0.48, focusY: 0.5, zoom: 0.96, tilt: 0.22 },  // Experience: Outer drift
  { at: 1.0, focusX: 0.5, focusY: 0.52, zoom: 0.88, tilt: 0.18 },   // Contact: Distant planets & stars
];

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function sampleCamera(progress) {
  const clamped = Math.max(0, Math.min(1, progress));
  let prev = DEFAULT_CAMERA_STOPS[0];
  let next = DEFAULT_CAMERA_STOPS[DEFAULT_CAMERA_STOPS.length - 1];

  for (let i = 0; i < DEFAULT_CAMERA_STOPS.length - 1; i += 1) {
    if (clamped >= DEFAULT_CAMERA_STOPS[i].at && clamped <= DEFAULT_CAMERA_STOPS[i + 1].at) {
      prev = DEFAULT_CAMERA_STOPS[i];
      next = DEFAULT_CAMERA_STOPS[i + 1];
      break;
    }
  }

  const span = Math.max(0.0001, next.at - prev.at);
  const localT = (clamped - prev.at) / span;
  const smoothT = localT * localT * (3 - 2 * localT);

  return {
    focusX: lerp(prev.focusX, next.focusX, smoothT),
    focusY: lerp(prev.focusY, next.focusY, smoothT),
    zoom: lerp(prev.zoom, next.zoom, smoothT),
    tilt: lerp(prev.tilt, next.tilt, smoothT),
  };
}

/** Pre-bake Sun glow + sphere sprites onto offscreen canvases once for steady 60fps. */
function createSunSprite(colors) {
  const size = 256;
  const off = document.createElement('canvas');
  off.width = size;
  off.height = size;
  const octx = off.getContext('2d');
  const half = size / 2;

  const corona = octx.createRadialGradient(half, half, 6, half, half, half);
  corona.addColorStop(0, colors.sunCore);
  corona.addColorStop(0.16, colors.sunMid);
  corona.addColorStop(0.38, 'rgba(199, 120, 221, 0.34)');
  corona.addColorStop(1, 'rgba(40, 44, 51, 0)');

  octx.fillStyle = corona;
  octx.beginPath();
  octx.arc(half, half, half, 0, Math.PI * 2);
  octx.fill();

  const core = octx.createRadialGradient(half - 6, half - 6, 3, half, half, 28);
  core.addColorStop(0, colors.sunCore);
  core.addColorStop(0.7, colors.sunMid);
  core.addColorStop(1, colors.sunHalo);
  octx.fillStyle = core;
  octx.beginPath();
  octx.arc(half, half, 28, 0, Math.PI * 2);
  octx.fill();

  return off;
}

function createPlanetSprite(palette, banded) {
  const size = 64;
  const off = document.createElement('canvas');
  off.width = size;
  off.height = size;
  const octx = off.getContext('2d');
  const half = size / 2;
  const r = half - 2;

  const grad = octx.createRadialGradient(half - r * 0.32, half - r * 0.32, r * 0.1, half, half, r);
  grad.addColorStop(0, palette.primary);
  grad.addColorStop(0.72, palette.secondary);
  grad.addColorStop(1, '#1E1F29');

  octx.fillStyle = grad;
  octx.beginPath();
  octx.arc(half, half, r, 0, Math.PI * 2);
  octx.fill();

  if (banded) {
    octx.save();
    octx.beginPath();
    octx.arc(half, half, r, 0, Math.PI * 2);
    octx.clip();
    octx.fillStyle = 'rgba(255, 255, 255, 0.16)';
    octx.fillRect(0, half - r * 0.38, size, r * 0.16);
    octx.fillStyle = 'rgba(199, 120, 221, 0.22)';
    octx.fillRect(0, half + r * 0.1, size, r * 0.22);
    octx.restore();
  }

  return off;
}

/**
 * High-FPS Scroll-Reactive Canvas 2D Solar System background (30% opacity).
 * Pre-bakes sphere & corona sprites once to avoid per-frame gradient allocations.
 */
export const SolarBackground = ({ config = SOLAR_CONFIG }) => {
  const { prefersReducedMotion } = useMotion();
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let isMobile = width < 768;
    // Cap DPR at 1.5 for 30% ambient canvas to keep fill-rate ultra fast on HiDPI screens
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      isMobile = width < 768;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const counts = isMobile ? config.mobile : config.desktop;
    const baseRadius = Math.min(width, height) * 0.44;

    // Pre-bake offscreen sprites once
    const sunSprite = createSunSprite(config.colors);
    const planetDefs = [
      { rRatio: 0.18, size: 5, speed: 0.72, angle: 0.6, hasMoon: false, hasRings: false, banded: false },
      { rRatio: 0.27, size: 7, speed: 0.48, angle: 2.2, hasMoon: false, hasRings: false, banded: false },
      { rRatio: 0.38, size: 10.5, speed: 0.34, angle: 4.1, hasMoon: true, hasRings: false, banded: false },
      { rRatio: 0.48, size: 7.5, speed: 0.25, angle: 1.3, hasMoon: false, hasRings: false, banded: false },
      { rRatio: 0.68, size: 17, speed: 0.16, angle: 3.4, hasMoon: false, hasRings: false, banded: true },
      { rRatio: 0.84, size: 14.5, speed: 0.12, angle: 5.1, hasMoon: false, hasRings: true, banded: false },
      { rRatio: 1.02, size: 11, speed: 0.085, angle: 2.8, hasMoon: false, hasRings: false, banded: false },
    ]
      .slice(0, counts.planets)
      .map((p, idx) => ({
        ...p,
        palette: config.colors.planets[idx % config.colors.planets.length],
        sprite: createPlanetSprite(
          config.colors.planets[idx % config.colors.planets.length],
          p.banded
        ),
      }));

    const stars = Array.from({ length: counts.stars }, (_, i) => ({
      xRatio: ((i * 73 + 17) % 1000) / 1000,
      yRatio: ((i * 197 + 43) % 1000) / 1000,
      size: 0.9 + ((i * 13) % 10) * 0.14,
      depth: 0.25 + ((i * 29) % 10) * 0.08,
      phase: (i * 0.7) % (Math.PI * 2),
      accent: i % 5 === 0,
    }));

    const asteroids = Array.from({ length: counts.asteroids }, (_, i) => ({
      angle: (i / counts.asteroids) * Math.PI * 2 + (i % 3) * 0.12,
      radiusRatio: 0.56 + ((i * 37) % 100) * 0.001,
      size: 1.1 + (i % 3) * 0.5,
      speed: 0.16 + (i % 5) * 0.025,
    }));

    const scrollState = {
      targetProgress: 0,
      smoothProgress: 0,
      velocityBoost: 0,
    };

    const st = ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        const delta = Math.abs(self.progress - scrollState.targetProgress);
        scrollState.targetProgress = self.progress;
        scrollState.velocityBoost = Math.min(1.6, scrollState.velocityBoost + delta * 18);
      },
    });

    let elapsed = 0;
    let lastTime = performance.now();
    let rafId = null;
    let isHidden = document.hidden;

    const drawScene = (dt) => {
      ctx.clearRect(0, 0, width, height);

      scrollState.smoothProgress = lerp(
        scrollState.smoothProgress,
        scrollState.targetProgress,
        prefersReducedMotion ? 1 : 0.09
      );
      scrollState.velocityBoost *= 0.9;

      const cam = sampleCamera(scrollState.smoothProgress);
      const speedFactor =
        config.idleOrbitSpeed +
        scrollState.velocityBoost * config.scrollSpeedBoost +
        scrollState.smoothProgress * 0.22;

      if (!prefersReducedMotion) {
        elapsed += dt * speedFactor;
      }

      const cx = width * cam.focusX;
      const cy = height * cam.focusY;
      const scale = cam.zoom * 1.05;
      const ellipseY = cam.tilt;
      const tiltAngle = -0.14 + scrollState.smoothProgress * 0.16;
      const cosT = Math.cos(tiltAngle);
      const sinT = Math.sin(tiltAngle);

      // 1. Twinkling parallax starfield
      for (let i = 0; i < stars.length; i += 1) {
        const star = stars[i];
        const px =
          ((star.xRatio * width - scrollState.smoothProgress * 120 * star.depth) % width +
            width) %
          width;
        const py =
          ((star.yRatio * height - scrollState.smoothProgress * 180 * star.depth) % height +
            height) %
          height;

        ctx.globalAlpha = prefersReducedMotion
          ? 0.7
          : 0.42 + 0.58 * Math.sin(elapsed * 2.1 + star.phase);
        ctx.fillStyle = star.accent ? config.colors.starAccent : config.colors.star;
        ctx.fillRect(px, py, star.size, star.size);
      }
      ctx.globalAlpha = 1;

      // 2. Elliptical Orbit Rings
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(tiltAngle);
      ctx.lineWidth = 1;
      ctx.strokeStyle = config.colors.orbitLine;
      for (let i = 0; i < planetDefs.length; i += 1) {
        const rx = baseRadius * planetDefs[i].rRatio * cam.zoom;
        const ry = rx * ellipseY;
        ctx.globalAlpha = i === 5 ? 0.28 : 0.16;
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // 3. Asteroid / star-dust belt
      ctx.fillStyle = config.colors.asteroid;
      ctx.globalAlpha = 0.45;
      for (let i = 0; i < asteroids.length; i += 1) {
        const rock = asteroids[i];
        const a = rock.angle + elapsed * rock.speed;
        const rx = baseRadius * rock.radiusRatio * cam.zoom;
        const ry = rx * ellipseY;
        ctx.fillRect(Math.cos(a) * rx, Math.sin(a) * ry, rock.size, rock.size);
      }
      ctx.restore();
      ctx.globalAlpha = 1;

      // 4. Depth-sorted Sun + Planets using cached sprites
      const sunPulse = prefersReducedMotion ? 1 : 1 + Math.sin(elapsed * 2.4) * 0.04;
      const sunDrawSize = 230 * cam.zoom * sunPulse;

      const items = [
        {
          depthY: 0,
          draw: () => {
            ctx.drawImage(
              sunSprite,
              cx - sunDrawSize / 2,
              cy - sunDrawSize / 2,
              sunDrawSize,
              sunDrawSize
            );
          },
        },
      ];

      for (let idx = 0; idx < planetDefs.length; idx += 1) {
        const p = planetDefs[idx];
        const theta =
          p.angle + elapsed * p.speed + scrollState.smoothProgress * (1.2 + idx * 0.25);
        const rx = baseRadius * p.rRatio * cam.zoom;
        const ry = rx * ellipseY;
        const lx = Math.cos(theta) * rx;
        const ly = Math.sin(theta) * ry;
        const px = cx + lx * cosT - ly * sinT;
        const py = cy + lx * sinT + ly * cosT;
        const pSize = p.size * scale;

        items.push({
          depthY: ly,
          draw: () => {
            if (p.hasRings) {
              ctx.save();
              ctx.translate(px, py);
              ctx.rotate(-0.32);
              ctx.strokeStyle = p.palette.secondary;
              ctx.lineWidth = 2.2 * scale;
              ctx.globalAlpha = 0.55;
              ctx.beginPath();
              ctx.ellipse(0, 0, pSize * 2.35, pSize * 0.65, 0, Math.PI, Math.PI * 2);
              ctx.stroke();
              ctx.restore();
            }

            ctx.globalAlpha = 1;
            const spriteDim = pSize * 2.15;
            ctx.drawImage(
              p.sprite,
              px - spriteDim / 2,
              py - spriteDim / 2,
              spriteDim,
              spriteDim
            );

            if (p.hasRings) {
              ctx.save();
              ctx.translate(px, py);
              ctx.rotate(-0.32);
              ctx.strokeStyle = p.palette.secondary;
              ctx.lineWidth = 2.2 * scale;
              ctx.globalAlpha = 0.72;
              ctx.beginPath();
              ctx.ellipse(0, 0, pSize * 2.35, pSize * 0.65, 0, 0, Math.PI);
              ctx.stroke();
              ctx.restore();
            }

            if (p.hasMoon) {
              const moonAngle = elapsed * 1.85 + scrollState.smoothProgress * 4;
              const mx = px + Math.cos(moonAngle) * pSize * 2.15;
              const my = py + Math.sin(moonAngle) * pSize * 1.15;
              ctx.fillStyle = '#FFFFFF';
              ctx.globalAlpha = 0.85;
              ctx.beginPath();
              ctx.arc(mx, my, Math.max(2, pSize * 0.24), 0, Math.PI * 2);
              ctx.fill();
            }
          },
        });
      }

      items.sort((a, b) => a.depthY - b.depthY);
      for (let i = 0; i < items.length; i += 1) {
        items[i].draw();
      }
      ctx.globalAlpha = 1;
    };

    const animate = (now) => {
      if (isHidden) return;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      drawScene(dt);
      rafId = requestAnimationFrame(animate);
    };

    const handleVisibilityChange = () => {
      isHidden = document.hidden;
      if (isHidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!isHidden && !prefersReducedMotion) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(animate);
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);

    if (prefersReducedMotion) {
      drawScene(0);
    } else if (!isHidden) {
      rafId = requestAnimationFrame(animate);
    }

    return () => {
      st.kill();
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [config, prefersReducedMotion]);

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: -1,
        pointerEvents: 'none',
        opacity: config.opacity,
      }}
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
};

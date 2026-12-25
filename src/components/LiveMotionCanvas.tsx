import { useEffect, useRef } from 'react';

interface LiveMotionCanvasProps {
  expressMode: boolean;
}

interface WetReflection {
  progress: number;
  laneOffset: number;
  speed: number;
  widthScale: number;
  alpha: number;
}

interface MistHaze {
  x: number;
  y: number;
  speed: number;
  radiusX: number;
  radiusY: number;
  alpha: number;
}

interface RainStreak {
  x: number;
  y: number;
  speed: number;
  len: number;
  alpha: number;
}

export function LiveMotionCanvas({ expressMode }: LiveMotionCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const expressRef = useRef(expressMode);

  useEffect(() => {
    expressRef.current = expressMode;
  }, [expressMode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let blend = expressRef.current ? 1 : 0;
    let lastTime = performance.now();

    let reflections: WetReflection[] = [];
    let hazeLayers: MistHaze[] = [];
    let rainStreaks: RainStreak[] = [];

    const spawnReflection = (randomProgress = false): WetReflection => ({
      progress: randomProgress ? Math.random() : -0.1,
      laneOffset: Math.random(),
      speed: 0.22 + Math.random() * 0.26,
      widthScale: 0.7 + Math.random() * 0.85,
      alpha: 0.08 + Math.random() * 0.14,
    });

    const spawnHaze = (w: number, h: number, randomX = true): MistHaze => ({
      x: randomX ? Math.random() * w : -w * 0.35,
      y: h * (0.14 + Math.random() * 0.32),
      speed: 12 + Math.random() * 16,
      radiusX: w * (0.24 + Math.random() * 0.18),
      radiusY: h * (0.12 + Math.random() * 0.08),
      alpha: 0.04 + Math.random() * 0.05,
    });

    const spawnRain = (w: number, h: number, randomY = false): RainStreak => ({
      x: Math.random() * w,
      y: randomY ? Math.random() * h : -24,
      speed: 340 + Math.random() * 240,
      len: 12 + Math.random() * 16,
      alpha: 0.06 + Math.random() * 0.14,
    });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (reflections.length === 0) {
        reflections = Array.from({ length: 12 }, () => spawnReflection(true));
        hazeLayers = Array.from({ length: 5 }, () => spawnHaze(width, height, true));
        rainStreaks = Array.from({ length: 30 }, () => spawnRain(width, height, true));
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const draw = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const targetBlend = expressRef.current ? 1 : 0;
      blend += (targetBlend - blend) * Math.min(1, dt * 3.0);

      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'screen';

      // Daylight mountain Cruise ambience: gentle sunlit valley haze & cloud drift
      const dayAlpha = 1 - blend;
      if (dayAlpha > 0.02) {
        for (let i = 0; i < hazeLayers.length; i += 1) {
          const m = hazeLayers[i];
          m.x += m.speed * dt;
          if (m.x - m.radiusX > width) {
            hazeLayers[i] = spawnHaze(width, height, false);
            continue;
          }
          ctx.save();
          ctx.translate(m.x, m.y);
          ctx.scale(1, m.radiusY / m.radiusX);
          const hg = ctx.createRadialGradient(0, 0, 0, 0, 0, m.radiusX);
          hg.addColorStop(0, `rgba(255, 248, 224, ${(m.alpha * dayAlpha).toFixed(3)})`);
          hg.addColorStop(1, 'rgba(255, 248, 224, 0)');
          ctx.fillStyle = hg;
          ctx.beginPath();
          ctx.arc(0, 0, m.radiusX, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Subtle warm golden sun shimmer sweeping softly across upper right hills
        const sunPulse = 0.85 + Math.sin(now * 0.0014) * 0.15;
        const sg = ctx.createRadialGradient(
          width * 0.78,
          height * 0.14,
          4,
          width * 0.78,
          height * 0.2,
          width * 0.42
        );
        sg.addColorStop(0, `rgba(255, 232, 168, ${(0.12 * dayAlpha * sunPulse).toFixed(3)})`);
        sg.addColorStop(1, 'rgba(255, 232, 168, 0)');
        ctx.fillStyle = sg;
        ctx.fillRect(0, 0, width, height);
      }

      // Wet-night Express ambience: soft headlight shimmer, wet-road glow, and gentle night rain
      if (blend > 0.02) {
        const flicker = 0.92 + Math.sin(now * 0.008) * 0.05 + Math.sin(now * 0.019) * 0.03;

        // Soft ambient glow anchored around the approaching headlights on left-mid road
        const hlX = width * 0.26;
        const hlY = height * 0.38;
        const hg = ctx.createRadialGradient(hlX, hlY, 2, hlX, hlY + 12, width * 0.28);
        hg.addColorStop(0, `rgba(255, 244, 206, ${(0.22 * blend * flicker).toFixed(3)})`);
        hg.addColorStop(0.42, `rgba(255, 212, 110, ${(0.08 * blend * flicker).toFixed(3)})`);
        hg.addColorStop(1, 'rgba(255, 204, 0, 0)');
        ctx.fillStyle = hg;
        ctx.beginPath();
        ctx.arc(hlX, hlY + 12, width * 0.28, 0, Math.PI * 2);
        ctx.fill();

        // Shimmering wet-pavement reflection bands
        const roadTop = height * 0.62;
        const roadH = height - roadTop;
        for (let i = 0; i < reflections.length; i += 1) {
          const r = reflections[i];
          r.progress += r.speed * dt;
          if (r.progress > 1.15) {
            reflections[i] = spawnReflection(false);
            continue;
          }
          const p = Math.max(0, r.progress);
          const rx = width * (0.04 + r.laneOffset * 0.92);
          const ry = roadTop + roadH * p;
          const rw = (22 + p * 75) * r.widthScale;
          const rh = 4 + p * 10;
          const fade = Math.sin(Math.min(1, p) * Math.PI);
          const a = r.alpha * fade * blend;

          ctx.save();
          ctx.translate(rx, ry);
          ctx.scale(1, rh / rw);
          const rg = ctx.createRadialGradient(0, 0, 0, 0, 0, rw);
          rg.addColorStop(0, `rgba(255, 214, 96, ${a.toFixed(3)})`);
          rg.addColorStop(1, 'rgba(255, 214, 96, 0)');
          ctx.fillStyle = rg;
          ctx.beginPath();
          ctx.arc(0, 0, rw, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Delicate diagonal night rain streaks
        ctx.lineCap = 'round';
        for (let i = 0; i < rainStreaks.length; i += 1) {
          const s = rainStreaks[i];
          s.y += s.speed * dt;
          s.x += s.speed * 0.14 * dt;
          if (s.y > height + 20 || s.x > width + 20) {
            rainStreaks[i] = spawnRain(width, height, false);
            continue;
          }
          ctx.strokeStyle = `rgba(240, 244, 255, ${(s.alpha * blend).toFixed(3)})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(s.x + s.len * 0.18, s.y + s.len);
          ctx.stroke();
        }
      }

      ctx.globalCompositeOperation = 'source-over';
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none z-[5]"
    />
  );
}

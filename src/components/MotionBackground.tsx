"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

type Scene = "home" | "projects" | "about" | "contact" | "detail";

function resolveScene(pathname: string): Scene {
  if (pathname === "/") return "home";
  if (pathname === "/projects") return "projects";
  if (pathname.startsWith("/projects/")) return "detail";
  if (pathname.startsWith("/about")) return "about";
  if (pathname.startsWith("/contact")) return "contact";
  return "home";
}

function getPalette(scene: Scene, isDark: boolean) {
  const palettes: Record<
    Scene,
    {
      node: string;
      line: string;
      glowA: string;
      glowB: string;
      accent: string;
    }
  > = {
    home: isDark
      ? {
          node: "rgba(129, 140, 248, 0.55)",
          line: "rgba(99, 102, 241, 0.16)",
          glowA: "rgba(79, 70, 229, 0.18)",
          glowB: "rgba(6, 182, 212, 0.12)",
          accent: "rgba(34, 211, 238, 0.45)",
        }
      : {
          node: "rgba(79, 70, 229, 0.38)",
          line: "rgba(79, 70, 229, 0.13)",
          glowA: "rgba(99, 102, 241, 0.12)",
          glowB: "rgba(6, 182, 212, 0.09)",
          accent: "rgba(8, 145, 178, 0.35)",
        },
    projects: isDark
      ? {
          node: "rgba(52, 211, 153, 0.35)",
          line: "rgba(16, 185, 129, 0.1)",
          glowA: "rgba(16, 185, 129, 0.15)",
          glowB: "rgba(20, 184, 166, 0.1)",
          accent: "rgba(52, 211, 153, 0.55)",
        }
      : {
          node: "rgba(5, 150, 105, 0.25)",
          line: "rgba(5, 150, 105, 0.08)",
          glowA: "rgba(16, 185, 129, 0.1)",
          glowB: "rgba(13, 148, 136, 0.07)",
          accent: "rgba(5, 150, 105, 0.38)",
        },
    detail: isDark
      ? {
          node: "rgba(96, 165, 250, 0.3)",
          line: "rgba(96, 165, 250, 0.08)",
          glowA: "rgba(59, 130, 246, 0.14)",
          glowB: "rgba(139, 92, 246, 0.1)",
          accent: "rgba(96, 165, 250, 0.42)",
        }
      : {
          node: "rgba(37, 99, 235, 0.22)",
          line: "rgba(37, 99, 235, 0.07)",
          glowA: "rgba(59, 130, 246, 0.09)",
          glowB: "rgba(139, 92, 246, 0.06)",
          accent: "rgba(37, 99, 235, 0.3)",
        },
    about: isDark
      ? {
          node: "rgba(167, 139, 250, 0.42)",
          line: "rgba(139, 92, 246, 0.2)",
          glowA: "rgba(139, 92, 246, 0.17)",
          glowB: "rgba(59, 130, 246, 0.12)",
          accent: "rgba(96, 165, 250, 0.32)",
        }
      : {
          node: "rgba(109, 40, 217, 0.28)",
          line: "rgba(124, 58, 237, 0.15)",
          glowA: "rgba(139, 92, 246, 0.1)",
          glowB: "rgba(59, 130, 246, 0.08)",
          accent: "rgba(37, 99, 235, 0.22)",
        },
    contact: isDark
      ? {
          node: "rgba(56, 189, 248, 0.42)",
          line: "rgba(14, 165, 233, 0.18)",
          glowA: "rgba(14, 165, 233, 0.16)",
          glowB: "rgba(99, 102, 241, 0.1)",
          accent: "rgba(56, 189, 248, 0.35)",
        }
      : {
          node: "rgba(2, 132, 199, 0.28)",
          line: "rgba(2, 132, 199, 0.14)",
          glowA: "rgba(14, 165, 233, 0.1)",
          glowB: "rgba(99, 102, 241, 0.06)",
          accent: "rgba(2, 132, 199, 0.26)",
        },
  };
  return palettes[scene];
}

export default function MotionBackground() {
  const pathname = usePathname() || "/";
  const scene = resolveScene(pathname);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let isDark = document.documentElement.classList.contains("dark");
    let hidden = document.hidden;

    const pointer = { x: -9999, y: -9999 };

    // Deterministic-feel particle pool for home constellation
    const nodes: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      highlight: boolean;
    }[] = [];

    // QA pipeline pulses for /projects
    const pulses: {
      row: number;
      x: number;
      speed: number;
      len: number;
    }[] = [];

    function initEntities() {
      nodes.length = 0;
      const count = Math.min(48, Math.max(20, Math.floor((width * height) / 28000)));
      for (let i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.28,
          r: Math.random() < 0.2 ? 2.6 : 1.7,
          highlight: Math.random() < 0.22,
        });
      }

      pulses.length = 0;
      const gap = 48;
      const rows = Math.max(4, Math.floor(height / gap));
      const pulseCount = Math.min(10, Math.max(4, Math.floor(rows / 2)));
      for (let i = 0; i < pulseCount; i++) {
        pulses.push({
          row: Math.floor(Math.random() * rows) * gap + gap / 2,
          x: Math.random() * width,
          speed: 0.45 + Math.random() * 0.55,
          len: 70 + Math.random() * 110,
        });
      }
    }

    function resize() {
      if (!canvas || !ctx) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initEntities();
    }

    function drawAmbientGlow(pal: ReturnType<typeof getPalette>) {
      if (!ctx) return;
      const g1 = ctx.createRadialGradient(
        width * 0.16,
        height * 0.12,
        0,
        width * 0.16,
        height * 0.12,
        Math.max(width, height) * 0.55
      );
      g1.addColorStop(0, pal.glowA);
      g1.addColorStop(1, "transparent");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      const g2 = ctx.createRadialGradient(
        width * 0.86,
        height * 0.28,
        0,
        width * 0.86,
        height * 0.28,
        Math.max(width, height) * 0.48
      );
      g2.addColorStop(0, pal.glowB);
      g2.addColorStop(1, "transparent");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);
    }

    function drawConstellation(pal: ReturnType<typeof getPalette>, step: boolean) {
      if (!ctx) return;
      const maxDist = 145;

      for (const n of nodes) {
        if (step) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;
        }
      }

      // Connect nearby data nodes
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d < maxDist) {
            ctx.globalAlpha = (1 - d / maxDist) * 0.9;
            ctx.strokeStyle = pal.line;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // Subtle pointer link
        const pd = Math.hypot(a.x - pointer.x, a.y - pointer.y);
        if (pd < 160) {
          ctx.globalAlpha = (1 - pd / 160) * 0.65;
          ctx.strokeStyle = pal.accent;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }

      ctx.globalAlpha = 1;
      for (const n of nodes) {
        ctx.fillStyle = n.highlight ? pal.accent : pal.node;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function drawPipelineGrid(
      pal: ReturnType<typeof getPalette>,
      step: boolean,
      withPulses: boolean
    ) {
      if (!ctx) return;
      const gap = 48;

      // Architectural QA verification dot grid
      ctx.fillStyle = pal.node;
      ctx.globalAlpha = withPulses ? 0.5 : 0.32;
      for (let y = gap / 2; y < height; y += gap) {
        for (let x = gap / 2; x < width; x += gap) {
          ctx.beginPath();
          ctx.arc(x, y, 1.15, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (withPulses) {
        // Horizontal faint guide lines on active lanes
        ctx.globalAlpha = 0.8;
        ctx.strokeStyle = pal.line;
        ctx.lineWidth = 1;
        for (const p of pulses) {
          ctx.beginPath();
          ctx.moveTo(0, p.row);
          ctx.lineTo(width, p.row);
          ctx.stroke();

          if (step) {
            p.x += p.speed;
            if (p.x - p.len > width) {
              p.x = -p.len;
              const rows = Math.max(4, Math.floor(height / gap));
              p.row = Math.floor(Math.random() * rows) * gap + gap / 2;
            }
          }

          const grad = ctx.createLinearGradient(p.x - p.len, 0, p.x, 0);
          grad.addColorStop(0, "transparent");
          grad.addColorStop(0.85, pal.accent);
          grad.addColorStop(1, "transparent");
          ctx.strokeStyle = grad;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(p.x - p.len, p.row);
          ctx.lineTo(p.x, p.row);
          ctx.stroke();
          ctx.lineWidth = 1;
        }
      }
      ctx.globalAlpha = 1;
    }

    function drawTimeSeriesWaves(pal: ReturnType<typeof getPalette>, t: number) {
      if (!ctx) return;
      const waves = [
        { base: 0.34, amp: 24, freq: 0.0042, speed: 0.00055, color: pal.line, width: 1.5 },
        { base: 0.52, amp: 32, freq: 0.0034, speed: 0.00042, color: pal.node, width: 1.8 },
        { base: 0.72, amp: 20, freq: 0.0052, speed: 0.00068, color: pal.accent, width: 1.4 },
      ];

      for (const w of waves) {
        ctx.strokeStyle = w.color;
        ctx.lineWidth = w.width;
        ctx.beginPath();
        for (let x = 0; x <= width; x += 14) {
          const y =
            height * w.base +
            Math.sin(x * w.freq + t * w.speed) * w.amp +
            Math.cos(x * w.freq * 0.55 - t * w.speed * 0.65) * (w.amp * 0.45);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    }

    function drawSignalRings(pal: ReturnType<typeof getPalette>, t: number) {
      if (!ctx) return;
      const cx = width * 0.82;
      const cy = height * 0.42;
      const maxR = Math.max(width, height) * 0.52;
      const ringCount = 5;

      for (let i = 0; i < ringCount; i++) {
        const progress = ((t * 0.00011 + i / ringCount) % 1 + 1) % 1;
        const r = 24 + progress * maxR;
        ctx.globalAlpha = (1 - progress) * 0.55;
        ctx.strokeStyle = i % 2 === 0 ? pal.line : pal.accent;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.globalAlpha = 0.7;
      ctx.fillStyle = pal.accent;
      ctx.beginPath();
      ctx.arc(cx, cy, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    function renderFrame(t: number) {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      const pal = getPalette(scene, isDark);
      drawAmbientGlow(pal);

      const step = !reducedMotion;
      if (scene === "home") {
        drawConstellation(pal, step);
      } else if (scene === "projects") {
        drawPipelineGrid(pal, step, true);
      } else if (scene === "detail") {
        drawPipelineGrid(pal, false, false);
      } else if (scene === "about") {
        drawTimeSeriesWaves(pal, step ? t : 0);
      } else if (scene === "contact") {
        drawSignalRings(pal, step ? t : 2500);
      }
    }

    function loop(t: number) {
      if (!hidden) {
        renderFrame(t);
      }
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(loop);
      }
    }

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };
    const onPointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };
    const onVisibility = () => {
      hidden = document.hidden;
    };

    const observer = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains("dark");
      if (reducedMotion) renderFrame(0);
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibility);

    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [scene]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10"
    />
  );
}

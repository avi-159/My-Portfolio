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
      glowC: string;
      baseTint?: string;
      accent: string;
    }
  > = {
    home: isDark
      ? {
          node: "rgba(129, 140, 248, 0.55)",
          line: "rgba(99, 102, 241, 0.16)",
          glowA: "rgba(79, 70, 229, 0.18)",
          glowB: "rgba(6, 182, 212, 0.12)",
          glowC: "rgba(0, 0, 0, 0)",
          accent: "rgba(34, 211, 238, 0.45)",
        }
      : {
          baseTint: "rgba(238, 242, 255, 0.72)",
          node: "rgba(67, 56, 202, 0.58)",
          line: "rgba(79, 70, 229, 0.22)",
          glowA: "rgba(99, 102, 241, 0.24)",
          glowB: "rgba(6, 182, 212, 0.2)",
          glowC: "rgba(165, 180, 252, 0.16)",
          accent: "rgba(8, 145, 178, 0.62)",
        },
    projects: isDark
      ? {
          node: "rgba(52, 211, 153, 0.35)",
          line: "rgba(16, 185, 129, 0.1)",
          glowA: "rgba(16, 185, 129, 0.15)",
          glowB: "rgba(20, 184, 166, 0.1)",
          glowC: "rgba(0, 0, 0, 0)",
          accent: "rgba(52, 211, 153, 0.55)",
        }
      : {
          baseTint: "rgba(236, 253, 245, 0.68)",
          node: "rgba(5, 150, 105, 0.42)",
          line: "rgba(5, 150, 105, 0.16)",
          glowA: "rgba(16, 185, 129, 0.22)",
          glowB: "rgba(20, 184, 166, 0.18)",
          glowC: "rgba(110, 231, 183, 0.14)",
          accent: "rgba(4, 120, 87, 0.68)",
        },
    detail: isDark
      ? {
          node: "rgba(96, 165, 250, 0.3)",
          line: "rgba(96, 165, 250, 0.08)",
          glowA: "rgba(59, 130, 246, 0.14)",
          glowB: "rgba(139, 92, 246, 0.1)",
          glowC: "rgba(0, 0, 0, 0)",
          accent: "rgba(96, 165, 250, 0.42)",
        }
      : {
          baseTint: "rgba(239, 246, 255, 0.65)",
          node: "rgba(37, 99, 235, 0.34)",
          line: "rgba(37, 99, 235, 0.12)",
          glowA: "rgba(59, 130, 246, 0.2)",
          glowB: "rgba(139, 92, 246, 0.14)",
          glowC: "rgba(147, 197, 253, 0.14)",
          accent: "rgba(29, 78, 216, 0.48)",
        },
    about: isDark
      ? {
          node: "rgba(167, 139, 250, 0.42)",
          line: "rgba(139, 92, 246, 0.2)",
          glowA: "rgba(139, 92, 246, 0.17)",
          glowB: "rgba(59, 130, 246, 0.12)",
          glowC: "rgba(0, 0, 0, 0)",
          accent: "rgba(96, 165, 250, 0.32)",
        }
      : {
          baseTint: "rgba(245, 243, 255, 0.72)",
          node: "rgba(109, 40, 217, 0.42)",
          line: "rgba(124, 58, 237, 0.26)",
          glowA: "rgba(139, 92, 246, 0.22)",
          glowB: "rgba(59, 130, 246, 0.18)",
          glowC: "rgba(196, 181, 253, 0.18)",
          accent: "rgba(37, 99, 235, 0.42)",
        },
    contact: isDark
      ? {
          node: "rgba(56, 189, 248, 0.42)",
          line: "rgba(14, 165, 233, 0.18)",
          glowA: "rgba(14, 165, 233, 0.16)",
          glowB: "rgba(99, 102, 241, 0.1)",
          glowC: "rgba(0, 0, 0, 0)",
          accent: "rgba(56, 189, 248, 0.35)",
        }
      : {
          baseTint: "rgba(240, 249, 255, 0.75)",
          node: "rgba(2, 132, 199, 0.45)",
          line: "rgba(2, 132, 199, 0.24)",
          glowA: "rgba(14, 165, 233, 0.22)",
          glowB: "rgba(99, 102, 241, 0.14)",
          glowC: "rgba(125, 211, 252, 0.18)",
          accent: "rgba(3, 105, 161, 0.44)",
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

    const nodes: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      highlight: boolean;
    }[] = [];

    const pulses: {
      row: number;
      x: number;
      speed: number;
      len: number;
    }[] = [];

    function initEntities() {
      nodes.length = 0;
      const count = Math.min(50, Math.max(22, Math.floor((width * height) / 26000)));
      for (let i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.28,
          r: Math.random() < 0.22 ? 2.8 : 1.85,
          highlight: Math.random() < 0.24,
        });
      }

      pulses.length = 0;
      const gap = 48;
      const rows = Math.max(4, Math.floor(height / gap));
      const pulseCount = Math.min(11, Math.max(5, Math.floor(rows / 2)));
      for (let i = 0; i < pulseCount; i++) {
        pulses.push({
          row: Math.floor(Math.random() * rows) * gap + gap / 2,
          x: Math.random() * width,
          speed: 0.45 + Math.random() * 0.55,
          len: 75 + Math.random() * 115,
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

      // Subtle atmospheric base wash in light mode so each page has distinct character
      if (pal.baseTint) {
        ctx.fillStyle = pal.baseTint;
        ctx.fillRect(0, 0, width, height);
      }

      const g1 = ctx.createRadialGradient(
        width * 0.14,
        height * 0.1,
        0,
        width * 0.14,
        height * 0.1,
        Math.max(width, height) * 0.58
      );
      g1.addColorStop(0, pal.glowA);
      g1.addColorStop(1, "transparent");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      const g2 = ctx.createRadialGradient(
        width * 0.88,
        height * 0.25,
        0,
        width * 0.88,
        height * 0.25,
        Math.max(width, height) * 0.52
      );
      g2.addColorStop(0, pal.glowB);
      g2.addColorStop(1, "transparent");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      if (!isDark) {
        const g3 = ctx.createRadialGradient(
          width * 0.5,
          height * 0.92,
          0,
          width * 0.5,
          height * 0.92,
          Math.max(width, height) * 0.48
        );
        g3.addColorStop(0, pal.glowC);
        g3.addColorStop(1, "transparent");
        ctx.fillStyle = g3;
        ctx.fillRect(0, 0, width, height);
      }
    }

    function drawConstellation(pal: ReturnType<typeof getPalette>, step: boolean) {
      if (!ctx) return;
      const maxDist = 150;

      for (const n of nodes) {
        if (step) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;
        }
      }

      ctx.lineWidth = isDark ? 1 : 1.15;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d < maxDist) {
            ctx.globalAlpha = (1 - d / maxDist) * (isDark ? 0.9 : 1);
            ctx.strokeStyle = pal.line;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        const pd = Math.hypot(a.x - pointer.x, a.y - pointer.y);
        if (pd < 165) {
          ctx.globalAlpha = (1 - pd / 165) * 0.7;
          ctx.strokeStyle = pal.accent;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }

      ctx.globalAlpha = 1;
      for (const n of nodes) {
        // Soft halo on highlighted nodes in light mode for crisp depth
        if (n.highlight && !isDark) {
          ctx.fillStyle = pal.glowB;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r * 3.4, 0, Math.PI * 2);
          ctx.fill();
        }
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

      ctx.fillStyle = pal.node;
      ctx.globalAlpha = withPulses ? (isDark ? 0.5 : 0.62) : isDark ? 0.32 : 0.42;
      for (let y = gap / 2; y < height; y += gap) {
        for (let x = gap / 2; x < width; x += gap) {
          ctx.beginPath();
          ctx.arc(x, y, isDark ? 1.15 : 1.35, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (withPulses) {
        ctx.globalAlpha = 0.85;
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
          grad.addColorStop(0.82, pal.accent);
          grad.addColorStop(1, "transparent");
          ctx.strokeStyle = grad;
          ctx.lineWidth = isDark ? 2 : 2.5;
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
        { base: 0.32, amp: 24, freq: 0.0042, speed: 0.00055, color: pal.line, fill: pal.glowC, width: isDark ? 1.5 : 1.8 },
        { base: 0.52, amp: 32, freq: 0.0034, speed: 0.00042, color: pal.node, fill: pal.glowA, width: isDark ? 1.8 : 2 },
        { base: 0.72, amp: 20, freq: 0.0052, speed: 0.00068, color: pal.accent, fill: pal.glowB, width: isDark ? 1.4 : 1.7 },
      ];

      for (const w of waves) {
        ctx.beginPath();
        for (let x = 0; x <= width; x += 14) {
          const y =
            height * w.base +
            Math.sin(x * w.freq + t * w.speed) * w.amp +
            Math.cos(x * w.freq * 0.55 - t * w.speed * 0.65) * (w.amp * 0.45);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = w.color;
        ctx.lineWidth = w.width;
        ctx.stroke();

        // Soft translucent fill under waves in light mode for a sleek layered chart feel
        if (!isDark) {
          ctx.lineTo(width, height);
          ctx.lineTo(0, height);
          ctx.closePath();
          ctx.globalAlpha = 0.2;
          ctx.fillStyle = w.fill;
          ctx.fill();
          ctx.globalAlpha = 1;
        }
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
        ctx.globalAlpha = (1 - progress) * (isDark ? 0.55 : 0.68);
        ctx.strokeStyle = i % 2 === 0 ? pal.line : pal.accent;
        ctx.lineWidth = isDark ? 1.25 : 1.65;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (!isDark) {
        ctx.globalAlpha = 0.35;
        ctx.fillStyle = pal.glowA;
        ctx.beginPath();
        ctx.arc(cx, cy, 18, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 0.85;
      ctx.fillStyle = pal.accent;
      ctx.beginPath();
      ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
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

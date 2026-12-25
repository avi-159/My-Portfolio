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

type Palette = {
  node: string;
  line: string;
  glowA: string;
  glowB: string;
  glowC: string;
  baseTint?: string;
  accent: string;
  secondaryAccent: string;
};

function getPalette(scene: Scene, isDark: boolean): Palette {
  const palettes: Record<Scene, Palette> = {
    home: isDark
      ? {
          node: "rgba(129, 140, 248, 0.58)",
          line: "rgba(99, 102, 241, 0.18)",
          glowA: "rgba(79, 70, 229, 0.2)",
          glowB: "rgba(6, 182, 212, 0.15)",
          glowC: "rgba(56, 189, 248, 0.08)",
          accent: "rgba(34, 211, 238, 0.65)",
          secondaryAccent: "rgba(165, 180, 252, 0.6)",
        }
      : {
          baseTint: "rgba(238, 242, 255, 0.72)",
          node: "rgba(67, 56, 202, 0.52)",
          line: "rgba(79, 70, 229, 0.2)",
          glowA: "rgba(99, 102, 241, 0.22)",
          glowB: "rgba(6, 182, 212, 0.18)",
          glowC: "rgba(165, 180, 252, 0.16)",
          accent: "rgba(8, 145, 178, 0.62)",
          secondaryAccent: "rgba(79, 70, 229, 0.5)",
        },
    projects: isDark
      ? {
          node: "rgba(52, 211, 153, 0.38)",
          line: "rgba(16, 185, 129, 0.11)",
          glowA: "rgba(16, 185, 129, 0.17)",
          glowB: "rgba(20, 184, 166, 0.12)",
          glowC: "rgba(6, 182, 212, 0.07)",
          accent: "rgba(52, 211, 153, 0.68)",
          secondaryAccent: "rgba(45, 212, 191, 0.55)",
        }
      : {
          baseTint: "rgba(236, 253, 245, 0.68)",
          node: "rgba(5, 150, 105, 0.38)",
          line: "rgba(5, 150, 105, 0.14)",
          glowA: "rgba(16, 185, 129, 0.2)",
          glowB: "rgba(20, 184, 166, 0.16)",
          glowC: "rgba(110, 231, 183, 0.14)",
          accent: "rgba(4, 120, 87, 0.62)",
          secondaryAccent: "rgba(13, 148, 136, 0.5)",
        },
    detail: isDark
      ? {
          node: "rgba(96, 165, 250, 0.34)",
          line: "rgba(96, 165, 250, 0.09)",
          glowA: "rgba(59, 130, 246, 0.16)",
          glowB: "rgba(139, 92, 246, 0.11)",
          glowC: "rgba(56, 189, 248, 0.06)",
          accent: "rgba(96, 165, 250, 0.55)",
          secondaryAccent: "rgba(167, 139, 250, 0.45)",
        }
      : {
          baseTint: "rgba(239, 246, 255, 0.65)",
          node: "rgba(37, 99, 235, 0.34)",
          line: "rgba(37, 99, 235, 0.12)",
          glowA: "rgba(59, 130, 246, 0.18)",
          glowB: "rgba(139, 92, 246, 0.13)",
          glowC: "rgba(147, 197, 253, 0.14)",
          accent: "rgba(29, 78, 216, 0.5)",
          secondaryAccent: "rgba(109, 40, 217, 0.38)",
        },
    about: isDark
      ? {
          node: "rgba(167, 139, 250, 0.44)",
          line: "rgba(139, 92, 246, 0.2)",
          glowA: "rgba(139, 92, 246, 0.19)",
          glowB: "rgba(59, 130, 246, 0.14)",
          glowC: "rgba(196, 181, 253, 0.07)",
          accent: "rgba(96, 165, 250, 0.52)",
          secondaryAccent: "rgba(196, 181, 253, 0.6)",
        }
      : {
          baseTint: "rgba(245, 243, 255, 0.72)",
          node: "rgba(109, 40, 217, 0.38)",
          line: "rgba(124, 58, 237, 0.22)",
          glowA: "rgba(139, 92, 246, 0.2)",
          glowB: "rgba(59, 130, 246, 0.16)",
          glowC: "rgba(196, 181, 253, 0.18)",
          accent: "rgba(37, 99, 235, 0.45)",
          secondaryAccent: "rgba(124, 58, 237, 0.48)",
        },
    contact: isDark
      ? {
          node: "rgba(56, 189, 248, 0.45)",
          line: "rgba(14, 165, 233, 0.18)",
          glowA: "rgba(14, 165, 233, 0.18)",
          glowB: "rgba(99, 102, 241, 0.12)",
          glowC: "rgba(34, 211, 238, 0.07)",
          accent: "rgba(56, 189, 248, 0.52)",
          secondaryAccent: "rgba(125, 211, 252, 0.5)",
        }
      : {
          baseTint: "rgba(240, 249, 255, 0.75)",
          node: "rgba(2, 132, 199, 0.42)",
          line: "rgba(2, 132, 199, 0.2)",
          glowA: "rgba(14, 165, 233, 0.2)",
          glowB: "rgba(99, 102, 241, 0.13)",
          glowC: "rgba(125, 211, 252, 0.18)",
          accent: "rgba(3, 105, 161, 0.48)",
          secondaryAccent: "rgba(14, 165, 233, 0.42)",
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

    // Home: drifting telemetry nodes + flowing data packets
    const nodes: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      phase: number;
      highlight: boolean;
    }[] = [];

    const packets: {
      from: number;
      to: number;
      t: number;
      speed: number;
      active: boolean;
    }[] = [];

    // Projects / Detail: horizontal & vertical pipeline pulses
    const hPulses: {
      row: number;
      x: number;
      speed: number;
      len: number;
      dir: 1 | -1;
    }[] = [];

    const vPulses: {
      col: number;
      y: number;
      speed: number;
      len: number;
    }[] = [];

    // Twinkling checkpoints for calm analytical blueprint (detail scene)
    const sparkles: {
      x: number;
      y: number;
      phase: number;
      speed: number;
    }[] = [];

    function pickPacketRoute(p: (typeof packets)[number]) {
      const maxDist = 170;
      const start = Math.floor(Math.random() * nodes.length);
      const a = nodes[start];
      if (!a) return;
      for (let attempt = 0; attempt < 12; attempt++) {
        const idx = Math.floor(Math.random() * nodes.length);
        if (idx === start) continue;
        const b = nodes[idx];
        if (Math.hypot(a.x - b.x, a.y - b.y) < maxDist) {
          p.from = start;
          p.to = idx;
          p.t = 0;
          p.speed = 0.008 + Math.random() * 0.01;
          p.active = true;
          return;
        }
      }
      p.active = false;
    }

    function initEntities() {
      // Constellation nodes
      nodes.length = 0;
      const count = Math.min(64, Math.max(26, Math.floor((width * height) / 21000)));
      for (let i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.42,
          vy: (Math.random() - 0.5) * 0.42,
          r: Math.random() < 0.24 ? 2.7 : 1.75,
          phase: Math.random() * Math.PI * 2,
          highlight: Math.random() < 0.26,
        });
      }

      // Data packets riding along edges
      packets.length = 0;
      const packetCount = Math.min(12, Math.max(5, Math.floor(count / 5)));
      for (let i = 0; i < packetCount; i++) {
        const p = { from: 0, to: 0, t: Math.random(), speed: 0.01, active: false };
        pickPacketRoute(p);
        packets.push(p);
      }

      // Pipeline grid pulses
      const gap = 48;
      const rows = Math.max(4, Math.floor(height / gap));
      const cols = Math.max(4, Math.floor(width / gap));

      hPulses.length = 0;
      const hCount = Math.min(14, Math.max(6, Math.floor(rows * 0.65)));
      for (let i = 0; i < hCount; i++) {
        const dir: 1 | -1 = Math.random() < 0.28 ? -1 : 1;
        hPulses.push({
          row: Math.floor(Math.random() * rows) * gap + gap / 2,
          x: Math.random() * width,
          speed: 0.65 + Math.random() * 0.85,
          len: 75 + Math.random() * 130,
          dir,
        });
      }

      vPulses.length = 0;
      const vCount = Math.min(6, Math.max(3, Math.floor(cols / 6)));
      for (let i = 0; i < vCount; i++) {
        vPulses.push({
          col: Math.floor(Math.random() * cols) * gap + gap / 2,
          y: Math.random() * height,
          speed: 0.45 + Math.random() * 0.6,
          len: 65 + Math.random() * 105,
        });
      }

      // Sparse twinkling dots for /projects/[slug]
      sparkles.length = 0;
      const sCount = Math.min(28, Math.max(12, Math.floor((rows * cols) / 14)));
      for (let i = 0; i < sCount; i++) {
        sparkles.push({
          x: Math.floor(Math.random() * cols) * gap + gap / 2,
          y: Math.floor(Math.random() * rows) * gap + gap / 2,
          phase: Math.random() * Math.PI * 2,
          speed: 0.0012 + Math.random() * 0.0016,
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

    function drawAmbientGlow(pal: Palette, t: number, animate: boolean) {
      if (!ctx) return;

      if (pal.baseTint) {
        ctx.fillStyle = pal.baseTint;
        ctx.fillRect(0, 0, width, height);
      }

      const driftX1 = animate ? Math.sin(t * 0.00018) * width * 0.06 : 0;
      const driftY1 = animate ? Math.cos(t * 0.00015) * height * 0.05 : 0;
      const g1 = ctx.createRadialGradient(
        width * 0.14 + driftX1,
        height * 0.12 + driftY1,
        0,
        width * 0.14 + driftX1,
        height * 0.12 + driftY1,
        Math.max(width, height) * 0.56
      );
      g1.addColorStop(0, pal.glowA);
      g1.addColorStop(1, "transparent");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      const driftX2 = animate ? Math.cos(t * 0.00021) * width * 0.07 : 0;
      const driftY2 = animate ? Math.sin(t * 0.00017) * height * 0.06 : 0;
      const g2 = ctx.createRadialGradient(
        width * 0.86 + driftX2,
        height * 0.28 + driftY2,
        0,
        width * 0.86 + driftX2,
        height * 0.28 + driftY2,
        Math.max(width, height) * 0.52
      );
      g2.addColorStop(0, pal.glowB);
      g2.addColorStop(1, "transparent");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      const driftX3 = animate ? Math.sin(t * 0.00014 + 1.4) * width * 0.08 : 0;
      const g3 = ctx.createRadialGradient(
        width * 0.48 + driftX3,
        height * 0.88,
        0,
        width * 0.48 + driftX3,
        height * 0.88,
        Math.max(width, height) * 0.46
      );
      g3.addColorStop(0, pal.glowC);
      g3.addColorStop(1, "transparent");
      ctx.fillStyle = g3;
      ctx.fillRect(0, 0, width, height);
    }

    function drawConstellation(pal: Palette, t: number, step: boolean) {
      if (!ctx) return;
      const maxDist = 158;

      for (const n of nodes) {
        if (step) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;
        }
      }

      // Connect nearby data nodes
      ctx.lineWidth = isDark ? 1 : 1.1;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < maxDist) {
            ctx.globalAlpha = (1 - d / maxDist) * (isDark ? 0.85 : 0.92);
            ctx.strokeStyle = pal.line;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        const pd = Math.hypot(a.x - pointer.x, a.y - pointer.y);
        if (pd < 185) {
          ctx.globalAlpha = (1 - pd / 185) * 0.65;
          ctx.strokeStyle = pal.accent;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }

      // Flowing telemetry packets along active edges
      if (step) {
        for (const p of packets) {
          if (!p.active) {
            pickPacketRoute(p);
            continue;
          }
          const a = nodes[p.from];
          const b = nodes[p.to];
          if (!a || !b || Math.hypot(a.x - b.x, a.y - b.y) > maxDist * 1.18) {
            pickPacketRoute(p);
            continue;
          }
          p.t += p.speed;
          if (p.t >= 1) {
            pickPacketRoute(p);
            continue;
          }
          const px = a.x + (b.x - a.x) * p.t;
          const py = a.y + (b.y - a.y) * p.t;
          const fade = Math.sin(p.t * Math.PI);

          ctx.globalAlpha = fade * 0.25;
          ctx.fillStyle = pal.accent;
          ctx.beginPath();
          ctx.arc(px, py, 6, 0, Math.PI * 2);
          ctx.fill();

          ctx.globalAlpha = fade * 0.85;
          ctx.beginPath();
          ctx.arc(px, py, 2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Nodes with gentle orbital pulse on highlighted nodes
      ctx.globalAlpha = 1;
      for (const n of nodes) {
        if (n.highlight) {
          const pulse = step ? 0.5 + 0.5 * Math.sin(t * 0.002 + n.phase) : 0.6;
          ctx.globalAlpha = (isDark ? 0.14 : 0.18) + pulse * 0.12;
          ctx.fillStyle = pal.accent;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r * (2.6 + pulse * 1.1), 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        }
        ctx.fillStyle = n.highlight ? pal.accent : pal.node;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function drawPipelineGrid(
      pal: Palette,
      t: number,
      step: boolean,
      mode: "active" | "calm"
    ) {
      if (!ctx) return;
      const gap = 48;

      // Architectural QA verification dot grid
      ctx.fillStyle = pal.node;
      ctx.globalAlpha = mode === "active" ? (isDark ? 0.45 : 0.52) : isDark ? 0.28 : 0.34;
      for (let y = gap / 2; y < height; y += gap) {
        for (let x = gap / 2; x < width; x += gap) {
          ctx.beginPath();
          ctx.arc(x, y, isDark ? 1.15 : 1.3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (mode === "calm") {
        // Gentle twinkling checkpoints & slow edge pulses for case-study reading
        for (const s of sparkles) {
          const glow = step ? 0.5 + 0.5 * Math.sin(t * s.speed + s.phase) : 0.4;
          if (glow > 0.25) {
            ctx.globalAlpha = glow * 0.2;
            ctx.fillStyle = pal.accent;
            ctx.beginPath();
            ctx.arc(s.x, s.y, 3 + glow * 4, 0, Math.PI * 2);
            ctx.fill();

            ctx.globalAlpha = glow * 0.6;
            ctx.beginPath();
            ctx.arc(s.x, s.y, 1.8, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Just 4 very soft horizontal scans so the page still feels alive
        const calmPulses = hPulses.slice(0, 4);
        ctx.lineWidth = 1.6;
        for (const p of calmPulses) {
          if (step) {
            p.x += p.speed * 0.55 * p.dir;
            if (p.dir === 1 && p.x - p.len > width) p.x = -p.len;
            if (p.dir === -1 && p.x + p.len < 0) p.x = width + p.len;
          }
          const x0 = p.dir === 1 ? p.x - p.len : p.x + p.len;
          const grad = ctx.createLinearGradient(x0, 0, p.x, 0);
          grad.addColorStop(0, "transparent");
          grad.addColorStop(0.85, pal.accent);
          grad.addColorStop(1, "transparent");
          ctx.globalAlpha = 0.35;
          ctx.strokeStyle = grad;
          ctx.beginPath();
          ctx.moveTo(x0, p.row);
          ctx.lineTo(p.x, p.row);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
        return;
      }

      // Active QA matrix: horizontal lanes with pass-bloom checkpoints
      ctx.lineWidth = 1;
      for (const p of hPulses) {
        ctx.globalAlpha = 0.65;
        ctx.strokeStyle = pal.line;
        ctx.beginPath();
        ctx.moveTo(0, p.row);
        ctx.lineTo(width, p.row);
        ctx.stroke();

        if (step) {
          p.x += p.speed * p.dir;
          if (p.dir === 1 && p.x - p.len > width) {
            p.x = -p.len;
            const rows = Math.max(4, Math.floor(height / gap));
            p.row = Math.floor(Math.random() * rows) * gap + gap / 2;
          } else if (p.dir === -1 && p.x + p.len < 0) {
            p.x = width + p.len;
            const rows = Math.max(4, Math.floor(height / gap));
            p.row = Math.floor(Math.random() * rows) * gap + gap / 2;
          }
        }

        const tailX = p.dir === 1 ? p.x - p.len : p.x + p.len;
        const grad = ctx.createLinearGradient(tailX, 0, p.x, 0);
        grad.addColorStop(0, "transparent");
        grad.addColorStop(0.84, pal.accent);
        grad.addColorStop(1, "transparent");
        ctx.globalAlpha = 0.85;
        ctx.strokeStyle = grad;
        ctx.lineWidth = isDark ? 2 : 2.3;
        ctx.beginPath();
        ctx.moveTo(tailX, p.row);
        ctx.lineTo(p.x, p.row);
        ctx.stroke();

        // Subtle "check passed" node bloom at pulse head
        const headCol = Math.round((p.x - gap / 2) / gap) * gap + gap / 2;
        const distToDot = Math.abs(p.x - headCol);
        if (distToDot < 18) {
          const hit = 1 - distToDot / 18;
          ctx.globalAlpha = hit * 0.28;
          ctx.fillStyle = pal.accent;
          ctx.beginPath();
          ctx.arc(headCol, p.row, 5 + hit * 5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.lineWidth = 1;
      }

      // Subtle vertical CI/CD sync lanes
      for (const vp of vPulses) {
        ctx.globalAlpha = 0.38;
        ctx.strokeStyle = pal.line;
        ctx.beginPath();
        ctx.moveTo(vp.col, 0);
        ctx.lineTo(vp.col, height);
        ctx.stroke();

        if (step) {
          vp.y += vp.speed;
          if (vp.y - vp.len > height) {
            vp.y = -vp.len;
            const cols = Math.max(4, Math.floor(width / gap));
            vp.col = Math.floor(Math.random() * cols) * gap + gap / 2;
          }
        }

        const grad = ctx.createLinearGradient(0, vp.y - vp.len, 0, vp.y);
        grad.addColorStop(0, "transparent");
        grad.addColorStop(0.82, pal.secondaryAccent);
        grad.addColorStop(1, "transparent");
        ctx.globalAlpha = 0.55;
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(vp.col, vp.y - vp.len);
        ctx.lineTo(vp.col, vp.y);
        ctx.stroke();
        ctx.lineWidth = 1;
      }

      ctx.globalAlpha = 1;
    }

    function drawTimeSeriesWaves(pal: Palette, t: number, step: boolean) {
      if (!ctx) return;
      const waves = [
        { base: 0.28, amp: 24, freq: 0.0044, speed: 0.00072, color: pal.line, fill: pal.glowC, width: 1.4, points: [0.22, 0.76] },
        { base: 0.46, amp: 34, freq: 0.0033, speed: 0.00056, color: pal.node, fill: pal.glowA, width: 1.85, points: [0.35, 0.84] },
        { base: 0.64, amp: 26, freq: 0.005, speed: 0.00084, color: pal.accent, fill: pal.glowB, width: 1.65, points: [0.16, 0.62] },
        { base: 0.8, amp: 18, freq: 0.0039, speed: 0.00062, color: pal.secondaryAccent, fill: pal.glowC, width: 1.35, points: [0.48] },
      ];

      const waveY = (w: (typeof waves)[number], x: number) =>
        height * w.base +
        Math.sin(x * w.freq + t * w.speed) * w.amp +
        Math.cos(x * w.freq * 0.55 - t * w.speed * 0.68) * (w.amp * 0.45);

      for (const w of waves) {
        ctx.beginPath();
        for (let x = 0; x <= width; x += 14) {
          const y = waveY(w, x);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = w.color;
        ctx.lineWidth = w.width;
        ctx.stroke();

        // Soft vertical fill for depth
        ctx.lineTo(width, height);
        ctx.lineTo(0, height);
        ctx.closePath();
        ctx.globalAlpha = isDark ? 0.14 : 0.18;
        ctx.fillStyle = w.fill;
        ctx.fill();
        ctx.globalAlpha = 1;

        // Floating analytics milestone markers gliding gently along the waves
        for (const frac of w.points) {
          const drift = step ? Math.sin(t * 0.00025 + frac * 10) * width * 0.08 : 0;
          const px = width * frac + drift;
          const py = waveY(w, px);

          // Subtle vertical crosshair line
          ctx.save();
          ctx.setLineDash([3, 6]);
          ctx.globalAlpha = isDark ? 0.18 : 0.22;
          ctx.strokeStyle = w.color;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(px, height);
          ctx.stroke();
          ctx.restore();

          // Glow + dot
          ctx.globalAlpha = 0.2;
          ctx.fillStyle = w.color;
          ctx.beginPath();
          ctx.arc(px, py, 8, 0, Math.PI * 2);
          ctx.fill();

          ctx.globalAlpha = 0.78;
          ctx.beginPath();
          ctx.arc(px, py, 2.8, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      }
    }

    function drawSignalRings(pal: Palette, t: number) {
      if (!ctx) return;

      // Primary beacon (upper right)
      const cx = width * 0.8;
      const cy = height * 0.4;
      const maxR = Math.max(width, height) * 0.54;
      const ringCount = 6;

      for (let i = 0; i < ringCount; i++) {
        const progress = ((t * 0.00016 + i / ringCount) % 1 + 1) % 1;
        const r = 22 + progress * maxR;
        ctx.globalAlpha = (1 - progress) * (isDark ? 0.52 : 0.6);
        ctx.strokeStyle = i % 2 === 0 ? pal.line : pal.accent;
        ctx.lineWidth = isDark ? 1.25 : 1.55;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Orbiting signal nodes on two calm rings
      const orbits = [
        { r: 105, speed: 0.00048, offset: 0.2 },
        { r: 175, speed: -0.00034, offset: 2.1 },
        { r: 245, speed: 0.00024, offset: 4.3 },
      ];
      for (const orb of orbits) {
        ctx.globalAlpha = isDark ? 0.14 : 0.18;
        ctx.strokeStyle = pal.secondaryAccent;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(cx, cy, orb.r, 0, Math.PI * 2);
        ctx.stroke();

        const angle = t * orb.speed + orb.offset;
        const ox = cx + Math.cos(angle) * orb.r;
        const oy = cy + Math.sin(angle) * orb.r;
        ctx.globalAlpha = 0.22;
        ctx.fillStyle = pal.accent;
        ctx.beginPath();
        ctx.arc(ox, oy, 8, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = 0.85;
        ctx.beginPath();
        ctx.arc(ox, oy, 2.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // Secondary subtle echo beacon (lower left)
      const cx2 = width * 0.12;
      const cy2 = height * 0.82;
      const maxR2 = Math.max(width, height) * 0.34;
      for (let i = 0; i < 3; i++) {
        const progress = ((t * 0.00012 + i / 3 + 0.33) % 1 + 1) % 1;
        const r = 18 + progress * maxR2;
        ctx.globalAlpha = (1 - progress) * (isDark ? 0.3 : 0.36);
        ctx.strokeStyle = pal.secondaryAccent;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(cx2, cy2, r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Center pulse core
      const corePulse = 0.5 + 0.5 * Math.sin(t * 0.003);
      ctx.globalAlpha = (isDark ? 0.22 : 0.3) + corePulse * 0.15;
      ctx.fillStyle = pal.accent;
      ctx.beginPath();
      ctx.arc(cx, cy, 12 + corePulse * 10, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalAlpha = 0.9;
      ctx.beginPath();
      ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    function renderFrame(t: number) {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      const pal = getPalette(scene, isDark);
      const step = !reducedMotion;

      drawAmbientGlow(pal, t, step);

      if (scene === "home") {
        drawConstellation(pal, t, step);
      } else if (scene === "projects") {
        drawPipelineGrid(pal, t, step, "active");
      } else if (scene === "detail") {
        drawPipelineGrid(pal, t, step, "calm");
      } else if (scene === "about") {
        drawTimeSeriesWaves(pal, step ? t : 0, step);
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

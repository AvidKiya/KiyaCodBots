/*!
 * KiyaBot Live 3D Orbital Plush Engine (kiyabot-3d.js)
 * Zero-dependency 60 FPS HTML5 Canvas renderer for KiyaBot by KiyaHub.
 * Features:
 *  - 6 soft-body 3D-shaded plush silhouettes (squircle, hexagone, galet, nuage, losange, capsule)
 *  - Real-time cursor-tracking eyes with glossy dual highlights & soft pupils
 *  - Natural random blinking, breathing, idle sway & spring-squish click bounce
 *  - TRUE 3D depth-layered orbital rings (back arc behind body, front arc in front)
 *    with glowing orbiting photon satellites
 *  - 6 interactive moods: idle, thinking, happy, wink, wide, asleep, failed
 *  - Burst of glowing star particles on click
 *  - Respects prefers-reduced-motion & pauses automatically off-screen
 */
(() => {
  const TAU = Math.PI * 2;
  const DEFAULT_ACCENT = "#14f1c6";
  const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;

  const pointer = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.35, active: false };
  window.addEventListener(
    "pointermove",
    (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    },
    { passive: true },
  );

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function hexToRgb(hex) {
    const clean = (hex || DEFAULT_ACCENT).replace("#", "");
    const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
    const n = parseInt(full, 16);
    if (Number.isNaN(n)) return { r: 20, g: 241, b: 198 };
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  }

  function shadeHex(hex, amount) {
    const { r, g, b } = hexToRgb(hex);
    const f = (v) =>
      clamp(Math.round(amount >= 0 ? v + (255 - v) * amount : v * (1 + amount)), 0, 255);
    return `rgb(${f(r)}, ${f(g)}, ${f(b)})`;
  }

  function rgba(hex, alpha) {
    const { r, g, b } = hexToRgb(hex);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function roundedPolygonPath(ctx, points, radius) {
    const len = points.length;
    ctx.beginPath();
    for (let i = 0; i < len; i++) {
      const prev = points[(i - 1 + len) % len];
      const curr = points[i];
      const next = points[(i + 1) % len];
      const dx1 = prev.x - curr.x;
      const dy1 = prev.y - curr.y;
      const dx2 = next.x - curr.x;
      const dy2 = next.y - curr.y;
      const l1 = Math.hypot(dx1, dy1) || 1;
      const l2 = Math.hypot(dx2, dy2) || 1;
      const r1 = Math.min(radius, l1 * 0.44);
      const r2 = Math.min(radius, l2 * 0.44);
      const sx = curr.x + (dx1 / l1) * r1;
      const sy = curr.y + (dy1 / l1) * r1;
      const ex = curr.x + (dx2 / l2) * r2;
      const ey = curr.y + (dy2 / l2) * r2;
      if (i === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
      ctx.quadraticCurveTo(curr.x, curr.y, ex, ey);
    }
    ctx.closePath();
  }

  function traceShape(ctx, shape, r) {
    switch (shape) {
      case "hexagone": {
        const pts = [];
        for (let i = 0; i < 6; i++) {
          const a = (i * TAU) / 6 - Math.PI / 2;
          pts.push({ x: Math.cos(a) * r * 1.06, y: Math.sin(a) * r * 1.02 });
        }
        roundedPolygonPath(ctx, pts, r * 0.34);
        break;
      }
      case "losange": {
        const pts = [
          { x: 0, y: -r * 1.08 },
          { x: r * 1.08, y: 0 },
          { x: 0, y: r * 1.05 },
          { x: -r * 1.08, y: 0 },
        ];
        roundedPolygonPath(ctx, pts, r * 0.42);
        break;
      }
      case "capsule": {
        const w = r * 1.72;
        const h = r * 2.02;
        const cr = w * 0.49;
        ctx.beginPath();
        ctx.roundRect(-w / 2, -h / 2, w, h, cr);
        ctx.closePath();
        break;
      }
      case "galet": {
        // Organic smooth pebble blob
        ctx.beginPath();
        const steps = 64;
        for (let i = 0; i <= steps; i++) {
          const a = (i / steps) * TAU;
          const mod = 1 + 0.08 * Math.cos(a * 2 + 0.45) + 0.055 * Math.sin(a * 3 - 0.3);
          const x = Math.cos(a) * r * 1.05 * mod;
          const y = Math.sin(a) * r * 0.94 * mod;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        break;
      }
      case "nuage": {
        // Fluffy cloud plush silhouette
        ctx.beginPath();
        const steps = 72;
        for (let i = 0; i <= steps; i++) {
          const a = (i / steps) * TAU;
          const puff = 1 + 0.1 * Math.cos(a * 5 - Math.PI / 2);
          const x = Math.cos(a) * r * 1.04 * puff;
          const y = Math.sin(a) * r * 0.93 * puff;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        break;
      }
      case "squircle":
      default: {
        // Superellipse n = 3.1 (signature KiyaBot plush squircle)
        ctx.beginPath();
        const steps = 72;
        const n = 3.1;
        for (let i = 0; i <= steps; i++) {
          const a = (i / steps) * TAU;
          const ca = Math.cos(a);
          const sa = Math.sin(a);
          const x = Math.sign(ca) * Math.pow(Math.abs(ca), 2 / n) * r * 1.03;
          const y = Math.sign(sa) * Math.pow(Math.abs(sa), 2 / n) * r * 0.98;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        break;
      }
    }
  }

  function drawOrbitArc(ctx, radius, tilt, frontHalf, primary, secondary, style, phase, size) {
    const rx = radius * 1.44;
    const ry = radius * (style === "aurora" ? 0.56 : 0.42);
    const start = frontHalf ? 0 : Math.PI;
    const end = frontHalf ? Math.PI : TAU;

    ctx.save();
    ctx.rotate(tilt);

    // Outer ambient ring glow
    ctx.beginPath();
    ctx.ellipse(0, radius * 0.06, rx, ry, 0, start, end);
    if (style === "radar") ctx.setLineDash([radius * 0.16, radius * 0.12]);
    const grad = ctx.createLinearGradient(-rx, 0, rx, 0);
    grad.addColorStop(0, secondary);
    grad.addColorStop(0.5, primary);
    grad.addColorStop(1, secondary);
    ctx.strokeStyle = grad;
    ctx.lineWidth = Math.max(1.5, size * 0.018);
    ctx.globalAlpha = frontHalf ? 0.92 : 0.42;
    ctx.shadowColor = primary;
    ctx.shadowBlur = frontHalf ? size * 0.09 : size * 0.03;
    ctx.stroke();

    // Inner thin white specular filament for dual/aurora rings
    if (frontHalf && (style === "dual" || style === "aurora")) {
      ctx.beginPath();
      ctx.ellipse(0, radius * 0.06, rx * 0.99, ry * 0.98, 0, 0.12, Math.PI - 0.12);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.48)";
      ctx.lineWidth = Math.max(0.8, size * 0.006);
      ctx.globalAlpha = 0.72;
      ctx.shadowBlur = 0;
      ctx.stroke();
    }

    // Orbiting glowing photon satellite
    const satAngle = phase % TAU;
    const onFront = Math.sin(satAngle) >= 0;
    if (onFront === frontHalf) {
      const sx = Math.cos(satAngle) * rx;
      const sy = Math.sin(satAngle) * ry + radius * 0.06;
      const sr = Math.max(2.6, size * 0.042);

      const trailAngle = satAngle - 0.24;
      const tx = Math.cos(trailAngle) * rx;
      const ty = Math.sin(trailAngle) * ry + radius * 0.06;
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(sx, sy);
      ctx.strokeStyle = primary;
      ctx.lineWidth = sr * 0.85;
      ctx.lineCap = "round";
      ctx.globalAlpha = 0.55;
      ctx.shadowColor = primary;
      ctx.shadowBlur = size * 0.08;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, TAU);
      ctx.fillStyle = "#ffffff";
      ctx.globalAlpha = 1;
      ctx.shadowColor = primary;
      ctx.shadowBlur = size * 0.12;
      ctx.fill();
    }

    // Secondary counter-orbiting micro spark for dual/diamond/satellite
    if (style === "dual" || style === "diamond" || style === "satellite") {
      const sat2 = (phase + Math.PI) % TAU;
      const onFront2 = Math.sin(sat2) >= 0;
      if (onFront2 === frontHalf) {
        const s2x = Math.cos(sat2) * rx;
        const s2y = Math.sin(sat2) * ry + radius * 0.06;
        ctx.beginPath();
        ctx.arc(s2x, s2y, Math.max(1.8, size * 0.026), 0, TAU);
        ctx.fillStyle = secondary;
        ctx.globalAlpha = 0.95;
        ctx.shadowColor = secondary;
        ctx.shadowBlur = size * 0.09;
        ctx.fill();
      }
    }

    ctx.restore();
  }

  class KiyaBot3DInstance {
    constructor(canvas, opts = {}) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.shape = opts.shape || canvas.dataset.shape || "squircle";
      this.color = opts.color || canvas.dataset.color || DEFAULT_ACCENT;
      this.secondary = opts.secondary || canvas.dataset.secondary || "#00d4ff";
      this.orbitStyle = opts.orbitStyle || canvas.dataset.orbit || "dual";
      this.mood = opts.mood || canvas.dataset.mood || "idle";
      this.interactive = opts.interactive !== false;
      this.hideOrbit = opts.hideOrbit === true;
      this.phase = Math.random() * TAU;
      this.orbitPhase = Math.random() * TAU;
      this.lookX = 0;
      this.lookY = 0;
      this.hover = false;
      this.squish = 0;
      this.squishVel = 0;
      this.blinkTimer = 1.8 + Math.random() * 2.8;
      this.blinkVal = 0;
      this.particles = [];
      this.visible = true;
      this.lastTime = performance.now();
      this.resize();

      if (this.interactive) {
        canvas.style.cursor = "pointer";
        canvas.addEventListener("pointerenter", () => {
          this.hover = true;
          this.squishVel -= 3.2;
        });
        canvas.addEventListener("pointerleave", () => {
          this.hover = false;
        });
        canvas.addEventListener("click", () => this.boop());
      }

      this.observer = new IntersectionObserver(
        (entries) => {
          this.visible = entries.some((entry) => entry.isIntersecting);
        },
        { threshold: 0.05 },
      );
      this.observer.observe(canvas);
    }

    resize() {
      const rect = this.canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cssW = Math.max(48, rect.width || Number(this.canvas.getAttribute("width")) || 120);
      const cssH = Math.max(48, rect.height || Number(this.canvas.getAttribute("height")) || 120);
      this.cssW = cssW;
      this.cssH = cssH;
      this.canvas.width = Math.round(cssW * dpr);
      this.canvas.height = Math.round(cssH * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    updateConfig(patch) {
      if (patch.shape) this.shape = patch.shape;
      if (patch.color) this.color = patch.color;
      if (patch.secondary) this.secondary = patch.secondary;
      if (patch.orbitStyle) this.orbitStyle = patch.orbitStyle;
      if (patch.mood) {
        this.mood = patch.mood;
        this.squishVel -= 2.4;
      }
    }

    boop() {
      this.squishVel = -7.5;
      const count = 12;
      const s = Math.min(this.cssW, this.cssH);
      for (let i = 0; i < count; i++) {
        const a = (i / count) * TAU + Math.random() * 0.4;
        const spd = (0.45 + Math.random() * 0.85) * s * 0.65;
        this.particles.push({
          x: 0,
          y: 0,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd - s * 0.14,
          life: 1,
          size: Math.max(2, s * (0.018 + Math.random() * 0.02)),
          color: i % 2 === 0 ? this.color : this.secondary,
        });
      }
    }

    drawEyes(ctx, r, expr, blink, lookX, lookY, t) {
      const eyeSpacing = r * 0.34;
      const eyeY = -r * 0.04 + lookY * r * 0.18;
      const eyeOffX = lookX * r * 0.2;
      const eyeR = r * (expr === "wide" ? 0.195 : 0.16);
      const dark = "#07131a";

      const leftX = -eyeSpacing + eyeOffX;
      const rightX = eyeSpacing + eyeOffX;

      ctx.save();
      for (let i = 0; i < 2; i++) {
        const ex = i === 0 ? leftX : rightX;
        const isRight = i === 1;
        ctx.save();
        ctx.translate(ex, eyeY);

        if (expr === "asleep") {
          ctx.beginPath();
          ctx.arc(0, 0, eyeR * 0.85, 0.2, Math.PI - 0.2);
          ctx.strokeStyle = dark;
          ctx.lineWidth = Math.max(2, r * 0.085);
          ctx.lineCap = "round";
          ctx.stroke();
        } else if (expr === "happy" || (expr === "wink" && isRight)) {
          ctx.beginPath();
          ctx.arc(0, eyeR * 0.32, eyeR * 0.86, Math.PI + 0.22, -0.22);
          ctx.strokeStyle = dark;
          ctx.lineWidth = Math.max(2.2, r * 0.092);
          ctx.lineCap = "round";
          ctx.stroke();
        } else if (expr === "failed") {
          const d = eyeR * 0.62;
          ctx.beginPath();
          ctx.moveTo(-d, -d);
          ctx.lineTo(d, d);
          ctx.moveTo(d, -d);
          ctx.lineTo(-d, d);
          ctx.strokeStyle = dark;
          ctx.lineWidth = Math.max(2.2, r * 0.09);
          ctx.lineCap = "round";
          ctx.stroke();
        } else {
          // Glossy 3D plush eyes with blink squash & dual sparkle catchlights
          const openY = Math.max(0.12, 1 - blink);
          ctx.scale(1, openY);
          ctx.beginPath();
          ctx.ellipse(0, 0, eyeR * 0.88, eyeR * 1.12, 0, 0, TAU);
          ctx.fillStyle = dark;
          ctx.fill();

          if (openY > 0.35) {
            // Subtle iris reflection rim
            ctx.beginPath();
            ctx.ellipse(0, eyeR * 0.45, eyeR * 0.56, eyeR * 0.36, 0, 0, TAU);
            ctx.fillStyle = rgba(this.color, 0.42);
            ctx.fill();

            // Primary studio catchlight
            ctx.beginPath();
            ctx.arc(-eyeR * 0.26 + lookX * r * 0.04, -eyeR * 0.34, eyeR * 0.31, 0, TAU);
            ctx.fillStyle = "#ffffff";
            ctx.fill();

            // Micro secondary sparkle
            ctx.beginPath();
            ctx.arc(eyeR * 0.28, eyeR * 0.14, eyeR * 0.13, 0, TAU);
            ctx.fillStyle = "rgba(255, 255, 255, 0.82)";
            ctx.fill();
          }
        }
        ctx.restore();
      }

      // Rosy soft-glass cheek blush
      ctx.globalAlpha = expr === "happy" || this.hover ? 0.52 : 0.28;
      ctx.fillStyle = "#ff8fc3";
      ctx.beginPath();
      ctx.ellipse(-eyeSpacing * 1.28 + eyeOffX * 0.6, eyeY + r * 0.24, r * 0.14, r * 0.075, 0, 0, TAU);
      ctx.ellipse(eyeSpacing * 1.28 + eyeOffX * 0.6, eyeY + r * 0.24, r * 0.14, r * 0.075, 0, 0, TAU);
      ctx.fill();
      ctx.globalAlpha = 1;

      // Expressive tiny mouth
      ctx.translate(eyeOffX * 0.8, eyeY + r * 0.31);
      ctx.strokeStyle = dark;
      ctx.lineWidth = Math.max(1.8, r * 0.068);
      ctx.lineCap = "round";
      if (expr === "wide") {
        ctx.beginPath();
        ctx.ellipse(0, 0, r * 0.11, r * 0.14, 0, 0, TAU);
        ctx.fillStyle = dark;
        ctx.fill();
      } else if (expr === "thinking") {
        ctx.beginPath();
        ctx.moveTo(-r * 0.12, Math.sin(t * 4) * r * 0.02);
        ctx.quadraticCurveTo(0, r * 0.04, r * 0.12, -Math.sin(t * 4) * r * 0.02);
        ctx.stroke();
      } else if (expr === "failed") {
        ctx.beginPath();
        ctx.arc(0, r * 0.14, r * 0.14, Math.PI + 0.45, -0.45);
        ctx.stroke();
      } else if (expr === "asleep") {
        ctx.beginPath();
        ctx.ellipse(0, 0, r * 0.075, r * 0.045 * (1 + 0.2 * Math.sin(t * 1.8)), 0, 0, TAU);
        ctx.fillStyle = dark;
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(0, -r * 0.04, r * (expr === "happy" || expr === "wink" ? 0.18 : 0.12), 0.28, Math.PI - 0.28);
        ctx.stroke();
      }

      ctx.restore();
    }

    drawMoodOverlay(ctx, r, t, expr) {
      if (expr === "thinking") {
        for (let i = 0; i < 3; i++) {
          const bounce = Math.sin(t * 5.2 - i * 0.85) * r * 0.08;
          const bx = r * (0.62 + i * 0.22);
          const by = -r * (0.72 + i * 0.12) + bounce;
          ctx.save();
          ctx.beginPath();
          ctx.arc(bx, by, r * (0.065 + i * 0.022), 0, TAU);
          ctx.fillStyle = "#ffffff";
          ctx.shadowColor = this.color;
          ctx.shadowBlur = r * 0.24;
          ctx.globalAlpha = 0.85 - i * 0.12;
          ctx.fill();
          ctx.restore();
        }
      } else if (expr === "asleep") {
        ctx.save();
        ctx.font = `700 ${Math.round(r * 0.34)}px "JetBrains Mono", monospace`;
        ctx.fillStyle = rgba(this.secondary, 0.85);
        ctx.textAlign = "center";
        const floatY = (t * 0.5) % 1;
        ctx.globalAlpha = 1 - floatY;
        ctx.fillText("z", r * 0.72 + floatY * r * 0.25, -r * 0.45 - floatY * r * 0.55);
        const floatY2 = (t * 0.5 + 0.5) % 1;
        ctx.globalAlpha = 1 - floatY2;
        ctx.fillText("Z", r * 0.9 + floatY2 * r * 0.25, -r * 0.68 - floatY2 * r * 0.55);
        ctx.restore();
      }
    }

    step(now) {
      const dt = Math.min(0.05, (now - this.lastTime) / 1000);
      this.lastTime = now;
      if (!this.visible) return;

      const motionMul = reducedMotion ? 0 : 1;
      const speedMul = this.mood === "thinking" ? 2.4 : this.mood === "asleep" ? 0.35 : 1;
      this.phase += dt * 1.9 * motionMul;
      this.orbitPhase += dt * 1.15 * speedMul * motionMul;

      // Cursor tracking gaze
      const rect = this.canvas.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.5;
      const dx = pointer.active ? pointer.x - cx : Math.sin(this.phase * 0.6) * 140;
      const dy = pointer.active ? pointer.y - cy : Math.cos(this.phase * 0.45) * 60;
      const dist = Math.hypot(dx, dy) || 1;
      const pull = clamp(dist / 260, 0, 1);
      const tx = (dx / dist) * pull;
      const ty = (dy / dist) * pull;
      this.lookX = lerp(this.lookX, this.mood === "thinking" ? 0.45 : tx, Math.min(1, dt * 8));
      this.lookY = lerp(this.lookY, this.mood === "thinking" ? -0.35 : ty, Math.min(1, dt * 8));

      // Spring squish physics
      const k = 120;
      const damp = 11;
      this.squishVel += (-k * this.squish - damp * this.squishVel) * dt;
      this.squish += this.squishVel * dt;

      // Natural blinking
      if (this.mood !== "asleep" && this.mood !== "happy" && !reducedMotion) {
        this.blinkTimer -= dt;
        if (this.blinkTimer <= 0) {
          this.blinkVal = Math.min(1, this.blinkVal + dt * 14);
          if (this.blinkVal >= 1 && this.blinkTimer < -0.09) {
            this.blinkTimer = 2.1 + Math.random() * 3.4;
          }
        } else {
          this.blinkVal = Math.max(0, this.blinkVal - dt * 12);
        }
      } else {
        this.blinkVal = 0;
      }

      // Particles update
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 120 * dt;
        p.life -= dt * 1.45;
        if (p.life <= 0) this.particles.splice(i, 1);
      }

      this.draw();
    }

    draw() {
      const ctx = this.ctx;
      const w = this.cssW;
      const h = this.cssH;
      const s = Math.min(w, h);
      const r = s * 0.275;
      const t = this.phase;

      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.5;
      const bobY = Math.sin(t * 1.35) * r * (this.mood === "asleep" ? 0.04 : 0.09);
      const cy = h * 0.49 + bobY;
      const breathe = 1 + Math.sin(t * 1.35 + 0.5) * 0.032;
      const sx = breathe - this.squish * 0.14;
      const sy = 1 / breathe + this.squish * 0.14;
      const tilt =
        this.orbitStyle === "diamond"
          ? 0.34
          : this.orbitStyle === "satellite"
            ? 0.24
            : this.orbitStyle === "aurora"
              ? -0.18
              : -0.28;
      const expr = this.hover && this.mood === "idle" ? "wink" : this.mood;
      const shakeX = expr === "failed" ? Math.sin(t * 18) * r * 0.05 : 0;

      // Ground contact glow shadow
      ctx.save();
      const shadowGrad = ctx.createRadialGradient(
        cx,
        h * 0.84,
        r * 0.08,
        cx,
        h * 0.84,
        r * 1.15,
      );
      shadowGrad.addColorStop(0, rgba(this.color, 0.36));
      shadowGrad.addColorStop(0.55, rgba(this.secondary, 0.1));
      shadowGrad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = shadowGrad;
      ctx.beginPath();
      ctx.ellipse(cx, h * 0.84, r * (1.05 - bobY / (r * 8)), r * 0.26, 0, 0, TAU);
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.translate(cx + shakeX, cy);

      // Ambient behind-body halo bloom
      const halo = ctx.createRadialGradient(0, 0, r * 0.25, 0, 0, r * 1.65);
      halo.addColorStop(0, rgba(this.color, 0.32));
      halo.addColorStop(0.55, rgba(this.secondary, 0.11));
      halo.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(0, 0, r * 1.65, 0, TAU);
      ctx.fill();

      // BACK half of 3D orbital ring
      if (!this.hideOrbit) {
        drawOrbitArc(ctx, r, tilt, false, this.color, this.secondary, this.orbitStyle, this.orbitPhase, s);
      }

      // Soft-body 3D plush torso
      ctx.save();
      ctx.rotate(this.lookX * 0.09 + Math.sin(t * 0.9) * 0.035);
      ctx.scale(sx, sy);

      traceShape(ctx, this.shape, r);

      // Multi-stop subsurface 3D studio lighting
      const bodyGrad = ctx.createRadialGradient(-r * 0.34, -r * 0.42, r * 0.08, 0, r * 0.08, r * 1.38);
      bodyGrad.addColorStop(0, shadeHex(this.color, 0.72));
      bodyGrad.addColorStop(0.28, shadeHex(this.color, 0.25));
      bodyGrad.addColorStop(0.68, this.color);
      bodyGrad.addColorStop(1, shadeHex(this.color, -0.52));
      ctx.fillStyle = bodyGrad;
      ctx.shadowColor = rgba(this.color, 0.55);
      ctx.shadowBlur = s * 0.085;
      ctx.fill();
      ctx.shadowBlur = 0;

      // Clip inside silhouette for inner rim light & glossy cushion highlight
      ctx.save();
      ctx.clip();

      // Bottom-right secondary bounce light
      const bounceGrad = ctx.createRadialGradient(r * 0.55, r * 0.65, r * 0.1, r * 0.4, r * 0.5, r * 0.95);
      bounceGrad.addColorStop(0, rgba(this.secondary, 0.62));
      bounceGrad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = bounceGrad;
      ctx.fillRect(-r * 1.5, -r * 1.5, r * 3, r * 3);

      // Soft top specular glass pill
      ctx.beginPath();
      ctx.ellipse(-r * 0.28, -r * 0.56, r * 0.42, r * 0.2, -0.35, 0, TAU);
      ctx.fillStyle = "rgba(255, 255, 255, 0.44)";
      ctx.fill();

      // Crisp inner rim stroke
      traceShape(ctx, this.shape, r);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.36)";
      ctx.lineWidth = Math.max(1.2, r * 0.05);
      ctx.stroke();

      ctx.restore();

      // Face eyes + cheeks + mouth
      this.drawEyes(ctx, r, expr, this.blinkVal, this.lookX, this.lookY, t);
      ctx.restore();

      // FRONT half of 3D orbital ring (passes in front of plush!)
      if (!this.hideOrbit) {
        drawOrbitArc(ctx, r, tilt, true, this.color, this.secondary, this.orbitStyle, this.orbitPhase, s);
      }

      // Mood floating overlays (thinking bubbles / Zzz)
      this.drawMoodOverlay(ctx, r, t, expr);

      // Click burst particles
      for (const p of this.particles) {
        ctx.save();
        ctx.globalAlpha = clamp(p.life, 0, 1);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = p.size * 3;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life, 0, TAU);
        ctx.fill();
        ctx.restore();
      }

      ctx.restore();
    }

    destroy() {
      this.observer.disconnect();
    }
  }

  const registry = new Map();
  let rafId = 0;

  function tick(now) {
    registry.forEach((inst) => inst.step(now));
    rafId = requestAnimationFrame(tick);
  }

  function mount(canvas, opts) {
    if (!canvas) return null;
    if (registry.has(canvas)) {
      const existing = registry.get(canvas);
      if (opts) existing.updateConfig(opts);
      return existing;
    }
    const inst = new KiyaBot3DInstance(canvas, opts);
    registry.set(canvas, inst);
    if (!rafId) rafId = requestAnimationFrame(tick);
    return inst;
  }

  function cleanupDisconnected() {
    registry.forEach((inst, c) => {
      if (!c.isConnected) {
        inst.destroy();
        registry.delete(c);
      }
    });
  }

  function mountAll(root = document) {
    cleanupDisconnected();
    root.querySelectorAll("canvas[data-kiyabot-3d]").forEach((canvas) => mount(canvas));
  }

  function unmount(canvas) {
    const inst = registry.get(canvas);
    if (inst) {
      inst.destroy();
      registry.delete(canvas);
    }
  }

  function setGlobalMood(mood, root = document) {
    root.querySelectorAll("canvas[data-kiyabot-3d]").forEach((canvas) => {
      const inst = registry.get(canvas);
      if (inst) inst.updateConfig({ mood });
    });
  }

  function initStarfield(canvas) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const stars = [];
    let w = 0;
    let h = 0;
    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      stars.length = 0;
      const count = Math.min(90, Math.floor((w * h) / 17000));
      for (let i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0.7 + Math.random() * 1.5,
          a: 0.18 + Math.random() * 0.55,
          s: 0.12 + Math.random() * 0.35,
          hue: i % 3 === 0 ? "#14f1c6" : i % 3 === 1 ? "#00d4ff" : "#a78bfa",
        });
      }
    }
    resize();
    window.addEventListener("resize", resize);
    function draw(now) {
      ctx.clearRect(0, 0, w, h);
      for (const st of stars) {
        const pulse = reducedMotion ? 1 : 0.65 + 0.35 * Math.sin(now * 0.0015 * st.s + st.x);
        ctx.globalAlpha = st.a * pulse;
        ctx.fillStyle = st.hue;
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, TAU);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (!reducedMotion) requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", () => {
    registry.forEach((inst) => inst.resize());
  });

  window.KiyaBot3D = { mount, mountAll, unmount, cleanupDisconnected, setGlobalMood, initStarfield, registry };
})();

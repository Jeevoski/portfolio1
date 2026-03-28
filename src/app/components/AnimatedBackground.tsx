import { useEffect, useRef } from "react";

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let time = 0;
    let lastTs = performance.now();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let logicalWidth = window.innerWidth;
    let logicalHeight = window.innerHeight;
    let pointerX = logicalWidth * 0.5;
    let pointerY = logicalHeight * 0.5;
    let pointerTargetX = pointerX;
    let pointerTargetY = pointerY;
    let pointerEnergy = 0;
    let idleDrift = 0;

    // Low-resolution fluid simulation buffer for fast full-screen rendering.
    let fieldScale = 5;
    let fieldWidth = 0;
    let fieldHeight = 0;
    let heights = new Float32Array(1);
    let offscreen = document.createElement("canvas");
    let offscreenCtx = offscreen.getContext("2d");
    let imageData = offscreenCtx?.createImageData(1, 1);

    const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

    const resize = () => {
      logicalWidth = window.innerWidth;
      logicalHeight = window.innerHeight;
      canvas.width = Math.floor(logicalWidth * dpr);
      canvas.height = Math.floor(logicalHeight * dpr);
      canvas.style.width = `${logicalWidth}px`;
      canvas.style.height = `${logicalHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Keep pixel work bounded for larger screens while maintaining fluid detail.
      const area = logicalWidth * logicalHeight;
      fieldScale = area > 1800000 ? 6 : 5;
      fieldWidth = Math.max(72, Math.floor(logicalWidth / fieldScale));
      fieldHeight = Math.max(40, Math.floor(logicalHeight / fieldScale));

      heights = new Float32Array(fieldWidth * fieldHeight);
      offscreen = document.createElement("canvas");
      offscreen.width = fieldWidth;
      offscreen.height = fieldHeight;
      offscreenCtx = offscreen.getContext("2d");
      imageData = offscreenCtx?.createImageData(fieldWidth, fieldHeight);
    };

    const setPointer = (x: number, y: number) => {
      const dx = x - pointerTargetX;
      const dy = y - pointerTargetY;
      pointerEnergy = Math.min(1.5, pointerEnergy + Math.sqrt(dx * dx + dy * dy) * 0.0028);
      pointerTargetX = x;
      pointerTargetY = y;
    };

    const handleMouseMove = (event: MouseEvent) => {
      setPointer(event.clientX, event.clientY);
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (!event.touches[0]) return;
      setPointer(event.touches[0].clientX, event.touches[0].clientY);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });

    const sampleHeight = (nx: number, ny: number, px: number, py: number, energy: number, t: number) => {
      // Domain-warped coordinates create a more continuous liquid flow field.
      const warpX = nx + Math.sin((ny * 3.2 + t * 0.55) * Math.PI) * 0.065;
      const warpY = ny + Math.cos((nx * 2.7 - t * 0.48) * Math.PI) * 0.06;

      const waveX = Math.sin(warpX * 14.5 + t * 1.85) * 0.62;
      const waveY = Math.cos(warpY * 12.2 - t * 1.55) * 0.56;
      const diagonal = Math.sin((warpX + warpY) * 18 + t * 1.25) * 0.4;
      const curl = Math.sin((warpX * 2.2 - warpY * 2.8 + t * 0.95) * Math.PI) * 0.28;
      const swirl = Math.cos(Math.hypot(warpX - 0.52, warpY - 0.46) * 27 - t * 1.8) * 0.32;

      const dx = nx - px;
      const dy = ny - py;
      const dist = Math.hypot(dx, dy);
      const pointerWave =
        Math.sin(dist * 46 - t * 4.2) * Math.exp(-dist * 9.5) * (0.65 + energy * 1.15);

      return waveX + waveY + diagonal + curl + swirl + pointerWave;
    };

    const render = (ts: number) => {
      const deltaSeconds = Math.min((ts - lastTs) / 1000, 0.05);
      lastTs = ts;
      time += deltaSeconds;

      // If no pointer movement, create subtle autonomous drift to keep interaction alive.
      idleDrift += deltaSeconds;
      const idleX = logicalWidth * (0.5 + Math.sin(idleDrift * 0.35) * 0.16);
      const idleY = logicalHeight * (0.5 + Math.cos(idleDrift * 0.28) * 0.12);
      const targetX = pointerEnergy > 0.018 ? pointerTargetX : idleX;
      const targetY = pointerEnergy > 0.018 ? pointerTargetY : idleY;

      pointerX += (targetX - pointerX) * Math.min(1, deltaSeconds * 11.5);
      pointerY += (targetY - pointerY) * Math.min(1, deltaSeconds * 11.5);
      pointerEnergy *= Math.max(0, 1 - deltaSeconds * 1.9);

      if (!offscreenCtx || !imageData) {
        animationId = requestAnimationFrame(render);
        return;
      }

      const px = pointerX / logicalWidth;
      const py = pointerY / logicalHeight;

      for (let y = 0; y < fieldHeight; y += 1) {
        const ny = y / fieldHeight;
        for (let x = 0; x < fieldWidth; x += 1) {
          const nx = x / fieldWidth;
          heights[y * fieldWidth + x] = sampleHeight(nx, ny, px, py, pointerEnergy, time);
        }
      }

      const data = imageData.data;
      const lightX = -0.36;
      const lightY = -0.24;
      const lightZ = 0.9;

      for (let y = 0; y < fieldHeight; y += 1) {
        for (let x = 0; x < fieldWidth; x += 1) {
          const idx = y * fieldWidth + x;
          const h = heights[idx];

          const hL = heights[y * fieldWidth + clamp(x - 1, 0, fieldWidth - 1)];
          const hR = heights[y * fieldWidth + clamp(x + 1, 0, fieldWidth - 1)];
          const hU = heights[clamp(y - 1, 0, fieldHeight - 1) * fieldWidth + x];
          const hD = heights[clamp(y + 1, 0, fieldHeight - 1) * fieldWidth + x];

          let nx = (hL - hR) * 1.35;
          let ny = (hU - hD) * 1.35;
          let nz = 1.0;
          const norm = Math.hypot(nx, ny, nz) || 1;
          nx /= norm;
          ny /= norm;
          nz /= norm;

          const diffuse = Math.max(0, nx * lightX + ny * lightY + nz * lightZ);
          const fresnel = Math.pow(1 - Math.max(0, nz), 2.2);
          const sparkle = Math.pow(diffuse, 7.5) * (0.11 + pointerEnergy * 0.08);

          const band = 0.5 + Math.sin((x / fieldWidth) * 10 + time * 1.2 + h * 0.9) * 0.5;
          const depthTone = y / fieldHeight;

          // Dark-green executive palette: deep base with elegant highlights.
          const patch = Math.max(0, Math.sin((x / fieldWidth) * 18 + time * 1.25 + h * 1.4));
          const r = 1 + diffuse * 4 + fresnel * 5 + sparkle * 24;
          const g = 3 + diffuse * 18 + band * 2 + fresnel * 5 + sparkle * 18 + patch * 8;
          const b = 2 + diffuse * 9 + depthTone * 4 + fresnel * 4 + sparkle * 10;
          const a = 126 + diffuse * 102 + fresnel * 18;

          const di = idx * 4;
          data[di] = Math.min(255, r);
          data[di + 1] = Math.min(255, g);
          data[di + 2] = Math.min(255, b);
          data[di + 3] = Math.min(255, a);
        }
      }

      offscreenCtx.putImageData(imageData, 0, 0);

      ctx.clearRect(0, 0, logicalWidth, logicalHeight);
      ctx.globalCompositeOperation = "source-over";

      const wash = ctx.createLinearGradient(0, 0, 0, logicalHeight);
      wash.addColorStop(0, "rgba(0, 0, 0, 0.9)");
      wash.addColorStop(0.55, "rgba(0, 0, 0, 0.84)");
      wash.addColorStop(1, "rgba(0, 0, 0, 0.92)");
      ctx.fillStyle = wash;
      ctx.fillRect(0, 0, logicalWidth, logicalHeight);

      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(offscreen, 0, 0, logicalWidth, logicalHeight);

      // Pointer caustic glow for immediate response feedback.
      const ripple = ctx.createRadialGradient(
        pointerX,
        pointerY,
        0,
        pointerX,
        pointerY,
        150 + pointerEnergy * 90,
      );
      ripple.addColorStop(0, `rgba(42, 156, 102, ${(0.05 + pointerEnergy * 0.035).toFixed(3)})`);
      ripple.addColorStop(0.42, "rgba(10, 52, 34, 0.02)");
      ripple.addColorStop(1, "transparent");

      ctx.globalCompositeOperation = "screen";
      ctx.fillStyle = ripple;
      ctx.beginPath();
      ctx.arc(pointerX, pointerY, 150 + pointerEnergy * 90, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalCompositeOperation = "source-over";
      animationId = requestAnimationFrame(render);
    };

    animationId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ mixBlendMode: "normal", opacity: 0.96 }}
    />
  );
}

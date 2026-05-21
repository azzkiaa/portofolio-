"use client";

import { useEffect, useRef } from "react";

const CHARS = [" ", ".", ":", "m", "w", "M", "W", "@", "#"];
const CANVAS_W = 420;
const CANVAS_H = 540;
const CELL = 8;

export default function AsciiPortrait() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const imageDataRef = useRef<Uint8ClampedArray | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = CANVAS_W * dpr;
    canvas.height = CANVAS_H * dpr;
    ctx.scale(dpr, dpr);

    const img = new Image();
    img.src = "/images/profile.jpg";

    const offscreenCanvas = document.createElement("canvas");
    offscreenCanvas.width = CANVAS_W;
    offscreenCanvas.height = CANVAS_H;
    const offCtx = offscreenCanvas.getContext("2d", { willReadFrequently: true });

    img.onload = () => {
      if (!offCtx) return;

      // Draw logic to show upper body (not just face)
      // zoomOut = 0.72 as recommended
      const zoomOut = 0.72;
      const scale = Math.min(CANVAS_W / img.width, CANVAS_H / img.height) * zoomOut;
      
      const drawWidth = img.width * scale;
      const drawHeight = img.height * scale;
      
      const dx = (CANVAS_W - drawWidth) / 2;
      const dy = (CANVAS_H - drawHeight) / 2 - 20; // Shift up slightly to center vertically

      offCtx.fillStyle = "black";
      offCtx.fillRect(0, 0, CANVAS_W, CANVAS_H);
      offCtx.drawImage(img, dx, dy, drawWidth, drawHeight);
      
      imageDataRef.current = offCtx.getImageData(0, 0, CANVAS_W, CANVAS_H).data;

      const render = () => {
        if (!imageDataRef.current) return;
        const imageData = imageDataRef.current;

        ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
        
        ctx.font = `bold ${CELL}px monospace`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        const rows = Math.floor(CANVAS_H / CELL);
        const cols = Math.floor(CANVAS_W / CELL);

        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < cols; x++) {
            const pixelX = Math.floor(x * CELL + CELL / 2);
            const pixelY = Math.floor(y * CELL + CELL / 2);
            const pixelIndex = (pixelY * CANVAS_W + pixelX) * 4;

            const r = imageData[pixelIndex];
            const g = imageData[pixelIndex + 1];
            const b = imageData[pixelIndex + 2];
            
            // Grayscale
            let brightness = 0.2126 * r + 0.7152 * g + 0.0722 * b;

            // Contrast boost and brightness adjustment
            brightness = Math.pow(brightness / 255, 0.9) * 255;
            brightness *= 1.3;

            // Subtle flicker / noise per frame
            const flicker = (Math.random() - 0.5) * 25;
            brightness = Math.max(0, Math.min(255, brightness + flicker));

            if (brightness > 12) {
              const charIndex = Math.floor((brightness / 255) * (CHARS.length - 1));
              let char = CHARS[Math.min(charIndex, CHARS.length - 1)];

              // Random character swap for noise effect
              if (Math.random() > 0.985) {
                char = CHARS[Math.floor(Math.random() * CHARS.length)];
              }

              // Blending fades
              const centerX = cols / 2;
              const centerY = rows * 0.4; // Fade focused slightly higher to keep face clear
              const distToCenter = Math.sqrt(Math.pow(x - centerX, 2) + Math.pow(y - centerY, 2));
              const maxDist = Math.sqrt(Math.pow(centerX, 2) + Math.pow(centerY, 2));
              
              const radialFade = Math.pow(Math.max(0, 1 - distToCenter / (maxDist * 1.0)), 1.1);
              const bottomFade = Math.pow(Math.max(0, 1 - (y / rows - 0.2)), 1.3);
              const totalFade = radialFade * bottomFade;

              const alpha = Math.min(1, (brightness / 210) * totalFade * (0.8 + Math.random() * 0.2));
              
              if (alpha > 0.04) {
                ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
                ctx.fillText(char, x * CELL + CELL / 2, y * CELL + CELL / 2);
              }
            }
          }
        }

        rafRef.current = requestAnimationFrame(render);
      };

      render();
    };

    img.onerror = () => {
      console.error("Failed to load /images/profile.jpg");
    };

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="block bg-transparent"
      style={{
        width: "100%",
        height: "auto",
        maxWidth: "420px",
        aspectRatio: "420 / 540",
        imageRendering: "pixelated",
      }}
    />
  );
}

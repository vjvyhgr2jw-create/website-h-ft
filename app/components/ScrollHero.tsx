"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

// Matches the committed frame sequence in public/frames/ (frame_0001.jpg .. frame_0120.jpg).
const FRAME_COUNT = 120;

function frameSrc(index: number) {
  const n = String(index + 1).padStart(4, "0");
  return `/frames/frame_${n}.jpg`;
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay, ease: "easeOut" as const },
  }),
};

export default function ScrollHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentIdxRef = useRef(-1);
  const rafRef = useRef<number>(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container || FRAME_COUNT <= 0) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    function sizeCanvas() {
      if (!canvas) return;
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawCover(img: HTMLImageElement) {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const cw = rect.width;
      const ch = rect.height;
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      if (!iw || !ih) return;

      ctx!.fillStyle = "#000";
      ctx!.fillRect(0, 0, cw, ch);

      const scale = Math.max(cw / iw, ch / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (cw - dw) / 2;
      const dy = (ch - dh) / 2;
      ctx!.drawImage(img, dx, dy, dw, dh);
    }

    function draw(index: number) {
      const img = imagesRef.current[index];
      if (img && img.complete && img.naturalWidth) {
        drawCover(img);
        currentIdxRef.current = index;
      }
    }

    sizeCanvas();

    const images: HTMLImageElement[] = [];
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = frameSrc(i);
      if (i === 0) {
        img.onload = () => {
          draw(0);
          setReady(true);
        };
      }
      images.push(img);
    }
    imagesRef.current = images;

    function loop() {
      if (container) {
        const top = container.getBoundingClientRect().top;
        const scrollable = container.offsetHeight - window.innerHeight;
        const progress = Math.max(
          0,
          Math.min(1, scrollable > 0 ? -top / scrollable : 0)
        );
        const target = Math.round(progress * (FRAME_COUNT - 1));
        if (target !== currentIdxRef.current) {
          draw(target);
        }
      }
      rafRef.current = requestAnimationFrame(loop);
    }
    rafRef.current = requestAnimationFrame(loop);

    function onResize() {
      sizeCanvas();
      const idx = Math.max(0, currentIdxRef.current);
      draw(idx);
    }
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div ref={containerRef} style={{ height: "300vh", position: "relative" }}>
      <div
        style={{
          position: "sticky",
          top: 0,
          width: "100vw",
          height: "100vh",
          overflow: "hidden",
          background: "#000",
        }}
      >
        <canvas
          ref={canvasRef}
          style={{ display: "block", width: "100%", height: "100%" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            padding: "0 6vw 8vh",
            background:
              "linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.35) 50%, transparent 100%)",
          }}
        >
          <motion.span
            initial="hidden"
            animate={ready ? "show" : "hidden"}
            custom={0.8}
            variants={fadeUp}
            style={{
              fontFamily: "var(--font-inter)",
              fontSize: "0.65rem",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "#C8A96E",
              marginBottom: "1.25rem",
            }}
          >
            Est. 1905 · Geneva
          </motion.span>
          <motion.h1
            initial="hidden"
            animate={ready ? "show" : "hidden"}
            custom={0.95}
            variants={fadeUp}
            style={{
              fontFamily: "var(--font-playfair)",
              fontWeight: 400,
              fontSize: "clamp(2.4rem, 6vw, 5.5rem)",
              lineHeight: 1.05,
              marginBottom: "1.25rem",
              maxWidth: "14ch",
            }}
          >
            The Méridien 41
          </motion.h1>
          <motion.p
            initial="hidden"
            animate={ready ? "show" : "hidden"}
            custom={1.1}
            variants={fadeUp}
            style={{
              fontFamily: "var(--font-inter)",
              fontWeight: 300,
              fontSize: "1.05rem",
              color: "#E5E5E5",
              maxWidth: "460px",
              marginBottom: "2.25rem",
            }}
          >
            Cast in 18-karat rose gold and finished entirely by hand, the
            Méridien 41 carries a century of Genevan watchmaking into a
            single, uncompromising object.
          </motion.p>
          <motion.a
            href="#features"
            initial="hidden"
            animate={ready ? "show" : "hidden"}
            custom={1.25}
            variants={fadeUp}
            style={{
              display: "inline-block",
              background: "#C8A96E",
              color: "#000",
              fontFamily: "var(--font-inter)",
              fontWeight: 500,
              fontSize: "0.7rem",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              padding: "0.9rem 2.6rem",
              textDecoration: "none",
              width: "fit-content",
              pointerEvents: "auto",
            }}
          >
            Explore Collection
          </motion.a>
        </div>
      </div>
    </div>
  );
}

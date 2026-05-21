"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";
import AsciiPortrait from "./AsciiPortrait";

export default function HeroProfile() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Scroll tracking for zoom
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Scroll-based mappings
  // scrollProgress 0.0 => scale 1.28 (zoomed in to face)
  // scrollProgress 0.5 => scale 1.05
  // scrollProgress 1.0 => scale 0.88 (zoomed out to show body)
  const scrollScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.28, 1.05, 0.88]);
  const scrollY = useTransform(scrollYProgress, [0, 0.5, 1], [16, 0, -18]);

  // Mouse tracking for horizontal pan and tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 30, stiffness: 100, mass: 0.5 };
  const mouseXSpring = useSpring(mouseX, springConfig);
  const mouseYSpring = useSpring(mouseY, springConfig);

  // Mouse-based mappings
  const x = useTransform(mouseXSpring, [-0.5, 0.5], [-18, 18]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [-5, 5]);
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [3, -3]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(normX);
    mouseY.set(normY);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex items-center justify-center w-full max-w-[420px] mx-auto py-12"
    >
      {/* Outer wrapper: Handles scroll-based zoom and vertical drift */}
      <motion.div
        style={{
          scale: scrollScale,
          y: scrollY,
          transformOrigin: "50% 28%", // Focus zoom around the face area
        }}
        className="w-full relative flex items-center justify-center"
      >
        {/* Inner wrapper: Handles mouse-based horizontal pan and tilt */}
        <motion.div
          style={{
            x,
            rotateX,
            rotateY,
            transformStyle: "preserve-3d",
          }}
          className="relative w-full [perspective:1200px]"
        >
          {/* Mask to blend portrait into background */}
          <div 
            className="relative pointer-events-none"
            style={{
              maskImage: `radial-gradient(circle at center, rgba(0,0,0,1) 35%, rgba(0,0,0,0.9) 52%, rgba(0,0,0,0.35) 70%, rgba(0,0,0,0) 82%), 
                          linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 68%, rgba(0,0,0,0) 100%)`,
              WebkitMaskImage: `radial-gradient(circle at center, rgba(0,0,0,1) 35%, rgba(0,0,0,0.9) 52%, rgba(0,0,0,0.35) 70%, rgba(0,0,0,0) 82%), 
                                linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 68%, rgba(0,0,0,0) 100%)`,
              maskComposite: 'intersect',
              WebkitMaskComposite: 'source-in'
            }}
          >
            <AsciiPortrait />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

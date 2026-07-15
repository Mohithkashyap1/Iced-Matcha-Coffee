"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform, useMotionValueEvent } from "framer-motion";

interface IcedMatchaSequenceProps {
  onProgress: (progress: number) => void;
  onLoaded: () => void;
}

export default function IcedMatchaSequence({ onProgress, onLoaded }: IcedMatchaSequenceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(0);

  // Hook into scroll position of the 400vh wrapper container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Smooth out the scroll input to prevent scroll stuttering / jittering
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Load and preload all 120 images
  useEffect(() => {
    let loadedCount = 0;
    const totalFrames = 120;
    const tempImages: HTMLImageElement[] = [];

    // Pre-create image elements
    for (let i = 0; i < totalFrames; i++) {
      const img = new Image();
      img.src = `/sequence/iced_matcha/matcha_${i}.webp`;
      
      img.onload = () => {
        loadedCount++;
        const progress = Math.round((loadedCount / totalFrames) * 100);
        onProgress(progress);

        if (loadedCount === totalFrames) {
          imagesRef.current = tempImages;
          setImagesLoaded(true);
          onLoaded();
        }
      };

      img.onerror = () => {
        // Increment even on error to avoid blocking the loader
        loadedCount++;
        const progress = Math.round((loadedCount / totalFrames) * 100);
        onProgress(progress);

        if (loadedCount === totalFrames) {
          imagesRef.current = tempImages;
          setImagesLoaded(true);
          onLoaded();
        }
      };

      tempImages.push(img);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Frame renderer
  const renderCanvasFrame = (index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = imagesRef.current[index];
    if (!img || !img.complete) return;

    const dpr = window.devicePixelRatio || 1;
    const parent = canvas.parentElement;
    const containerWidth = parent?.clientWidth || window.innerWidth;
    const containerHeight = parent?.clientHeight || window.innerHeight;

    // Set canvas logical size (CSS pixels)
    canvas.style.width = `${containerWidth}px`;
    canvas.style.height = `${containerHeight}px`;

    // Set canvas actual size (high DPI resolution)
    canvas.width = containerWidth * dpr;
    canvas.height = containerHeight * dpr;

    // Reset transform scale to prevent compounding scaling
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);

    const imgWidth = img.naturalWidth || img.width;
    const imgHeight = img.naturalHeight || img.height;

    // 'contain' image fitting logic
    const ratio = Math.min(containerWidth / imgWidth, containerHeight / imgHeight);
    const x = (containerWidth - imgWidth * ratio) / 2;
    const y = (containerHeight - imgHeight * ratio) / 2;
    const width = imgWidth * ratio;
    const height = imgHeight * ratio;

    ctx.clearRect(0, 0, containerWidth, containerHeight);
    ctx.drawImage(img, x, y, width, height);
    currentFrameRef.current = index;
  };

  // Listen to smooth scroll value and render the appropriate frame
  useMotionValueEvent(smoothScroll, "change", (latestValue) => {
    if (!imagesLoaded || imagesRef.current.length === 0) return;
    const frameIndex = Math.min(
      119,
      Math.max(0, Math.floor(latestValue * 120))
    );
    renderCanvasFrame(frameIndex);
  });

  // Render first frame on load and handle page resizing
  useEffect(() => {
    const canvasElement = canvasRef.current;
    if (!imagesLoaded || imagesRef.current.length === 0) return;

    // Small timeout to ensure DOM layout has finalized
    const timeoutId = setTimeout(() => {
      renderCanvasFrame(0);
    }, 50);

    const handleResize = () => {
      renderCanvasFrame(currentFrameRef.current);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener("resize", handleResize);
      
      // Clean up canvas context
      if (canvasElement) {
        const ctx = canvasElement.getContext("2d");
        ctx?.clearRect(0, 0, canvasElement.width, canvasElement.height);
      }
    };
  }, [imagesLoaded]);

  // Scrollytelling transitions for text overlays
  // Opacity & vertical movement mappings
  // Formula: [start, start + 0.1 * duration, end - 0.1 * duration, end]
  
  // Beat A: 0 - 20% scroll
  const opacityA = useTransform(scrollYProgress, [0.0, 0.02, 0.18, 0.20], [0, 1, 1, 0]);
  const yA = useTransform(scrollYProgress, [0.0, 0.02, 0.18, 0.20], [20, 0, 0, -20]);

  // Beat B: 25 - 45% scroll
  const opacityB = useTransform(scrollYProgress, [0.25, 0.27, 0.43, 0.45], [0, 1, 1, 0]);
  const yB = useTransform(scrollYProgress, [0.25, 0.27, 0.43, 0.45], [20, 0, 0, -20]);

  // Beat C: 50 - 70% scroll
  const opacityC = useTransform(scrollYProgress, [0.50, 0.52, 0.68, 0.70], [0, 1, 1, 0]);
  const yC = useTransform(scrollYProgress, [0.50, 0.52, 0.68, 0.70], [20, 0, 0, -20]);

  // Beat D: 75 - 95% scroll
  const opacityD = useTransform(scrollYProgress, [0.75, 0.77, 0.93, 0.95], [0, 1, 1, 0]);
  const yD = useTransform(scrollYProgress, [0.75, 0.77, 0.93, 0.95], [20, 0, 0, -20]);

  // "Scroll to Explore" indicator
  const exploreOpacity = useTransform(scrollYProgress, [0.0, 0.10], [1, 0]);
  const exploreY = useTransform(scrollYProgress, [0.0, 0.10], [0, 15]);

  return (
    <div ref={containerRef} className="relative w-full h-[400vh] bg-[#050505]">
      {/* Sticky viewport container */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden flex items-center justify-center">
        
        {/* Canvas Element with edge fading mask */}
        <canvas
          ref={canvasRef}
          style={{
            maskImage: "radial-gradient(circle at center, black 50%, transparent 92%)",
            WebkitMaskImage: "radial-gradient(circle at center, black 50%, transparent 92%)"
          }}
          className="block max-w-full max-h-full object-contain pointer-events-none select-none z-10"
        />

        {/* Backdrop subtle ambient green glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(40,82,51,0.12)_0%,rgba(0,0,0,0)_70%)] pointer-events-none z-0" />

        {/* TEXT OVERLAYS */}
        <div className="absolute inset-0 w-full h-full z-20 pointer-events-none">
          
          {/* Beat A: 0% - 20% */}
          <motion.div
            style={{ opacity: opacityA, y: yA }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
          >
            <h2 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter text-white/90 uppercase leading-none select-none">
              THE ICED MATCHA
            </h2>
            <p className="mt-4 sm:mt-6 text-base sm:text-xl lg:text-2xl text-white/60 tracking-wider font-light max-w-lg">
              Crafted clarity, suspended.
            </p>
          </motion.div>

          {/* Beat B: 25% - 45% */}
          <motion.div
            style={{ opacity: opacityB, y: yB }}
            className="absolute inset-y-0 left-0 right-0 md:right-auto md:w-3/5 flex flex-col justify-center items-start text-left px-8 sm:px-16 lg:px-28"
          >
            <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-white/90 uppercase leading-tight select-none">
              PRECISION<br />LAYERS
            </h2>
            <div className="w-16 h-[2px] bg-emerald-500 my-6" />
            <p className="text-base sm:text-lg lg:text-xl text-white/60 tracking-wide font-light max-w-md">
              Deep green matcha concentrate meets velvet espresso streams, blending in a pure studio void.
            </p>
          </motion.div>

          {/* Beat C: 50% - 70% */}
          <motion.div
            style={{ opacity: opacityC, y: yC }}
            className="absolute inset-y-0 right-0 left-0 md:left-auto md:w-3/5 flex flex-col justify-center items-end text-right px-8 sm:px-16 lg:px-28"
          >
            <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-white/90 uppercase leading-tight select-none">
              DYNAMIC<br />EXPLOSION
            </h2>
            <div className="w-16 h-[2px] bg-emerald-500 my-6 ml-auto" />
            <p className="text-base sm:text-lg lg:text-xl text-white/60 tracking-wide font-light max-w-md">
              Angular, crystal-clear ice cubes and suspended matcha powder dust burst dynamically into the frame.
            </p>
          </motion.div>

          {/* Beat D: 75% - 95% */}
          <motion.div
            style={{ opacity: opacityD, y: yD }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pointer-events-auto"
          >
            <h2 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter text-white/90 uppercase leading-none select-none">
              TASTE THE MOMENT
            </h2>
            <p className="mt-4 sm:mt-6 text-base sm:text-xl lg:text-2xl text-white/60 tracking-wider font-light max-w-xl">
              Unlock the multi-layered experience.
            </p>
            <button className="mt-8 sm:mt-10 px-8 py-4 bg-white hover:bg-neutral-100 text-black text-xs font-semibold tracking-[0.2em] uppercase rounded-full shadow-[0_0_40px_rgba(255,255,255,0.15)] hover:shadow-[0_0_50px_rgba(255,255,255,0.3)] transition-all duration-300 transform hover:scale-105">
              Order Now
            </button>
          </motion.div>

          {/* Explore Prompt (bottom indicator at 0%) */}
          <motion.div
            style={{ opacity: exploreOpacity, y: exploreY }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center justify-center gap-2"
          >
            <span className="text-[10px] tracking-[0.3em] text-white/40 uppercase font-medium">
              Scroll to explore
            </span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
              className="w-[2px] h-6 bg-gradient-to-b from-white/60 to-transparent rounded-full"
            />
          </motion.div>

        </div>
      </div>
    </div>
  );
}

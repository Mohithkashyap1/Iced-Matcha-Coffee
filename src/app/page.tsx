"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

// Disable Server-Side Rendering (SSR) for the canvas components to prevent Hydration mismatches.
const IcedMatchaSequence = dynamic(
  () => import("@/components/IcedMatchaSequence"),
  { ssr: false }
);
import FlavoursSection from "@/components/FlavoursSection";

export default function Home() {
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <main className="relative min-h-screen bg-[#050505] text-white font-sans">
      
      {/* Dynamic Loader Screen */}
      <AnimatePresence mode="wait">
        {!isLoaded && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505]"
          >
            <div className="w-4/5 max-w-md flex flex-col items-center gap-6">
              
              {/* Spinner/Brand Logo Indicator */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                className="w-8 h-8 rounded-full border border-emerald-500/20 border-t-emerald-500"
              />

              {/* Title */}
              <h1 className="text-xs tracking-[0.4em] text-white/50 font-light uppercase select-none mt-2">
                MATCHA LAB
              </h1>

              {/* Progress Percentage */}
              <div className="text-4xl md:text-5xl font-extralight tracking-tighter text-white tabular-nums select-none">
                {progress}%
              </div>

              {/* Progress Bar Container */}
              <div className="w-full h-[1px] bg-white/10 rounded-full overflow-hidden relative">
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{ width: `${progress}%` }}
                  transition={{ ease: "easeOut", duration: 0.1 }}
                  className="h-full bg-gradient-to-r from-emerald-600 via-emerald-400 to-amber-200"
                />
              </div>

              <div className="text-[10px] text-white/30 tracking-[0.2em] uppercase mt-2">
                Preloading Cinematic Assets
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Premium Header Navigation */}
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={isLoaded ? { y: 0, opacity: 1 } : {}}
        transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
        className="fixed top-0 left-0 w-full z-40 px-8 py-6 flex items-center justify-between pointer-events-none"
      >
        <div className="text-[10px] tracking-[0.3em] font-bold text-white/80 pointer-events-auto uppercase select-none">
          MATCHA <span className="text-emerald-500">/</span> COFFEE LAB
        </div>
        
        <div className="flex items-center gap-8 pointer-events-auto">
          <a
            href="#discover"
            className="hidden sm:inline-block text-[9px] tracking-[0.2em] font-semibold text-white/50 hover:text-white transition-colors uppercase"
          >
            Story
          </a>
          <a
            href="#process"
            className="hidden sm:inline-block text-[9px] tracking-[0.2em] font-semibold text-white/50 hover:text-white transition-colors uppercase"
          >
            Process
          </a>
          <button className="px-4 py-2 border border-white/10 hover:border-white/30 bg-black/40 hover:bg-black/80 backdrop-blur-md rounded-full text-[9px] tracking-[0.2em] font-bold text-white transition-all duration-300 uppercase">
            Taste Now
          </button>
        </div>
      </motion.header>

      {/* Primary Scroll-Linked Animation Section */}
      <div className="w-full">
        <IcedMatchaSequence
          onProgress={setProgress}
          onLoaded={() => setIsLoaded(true)}
        />
      </div>

      {/* Flavours Collection Section */}
      <div className="w-full">
        <FlavoursSection />
      </div>

      {/* Minimal Luxury Footer */}
      <footer className="w-full py-16 border-t border-white/5 text-center flex flex-col items-center justify-center gap-4 bg-[#050505]">
        <div className="text-[10px] tracking-[0.3em] font-bold text-white/50 uppercase select-none">
          MATCHA <span className="text-emerald-500">/</span> COFFEE LAB
        </div>
        <p className="text-[10px] tracking-[0.2em] text-white/30 uppercase mt-2">
          © {new Date().getFullYear()} Crafted with precision.
        </p>
      </footer>

    </main>
  );
}

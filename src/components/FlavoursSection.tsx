"use client";

import React from "react";
import { motion, Variants } from "framer-motion";

const flavours = [
  {
    id: 1,
    name: "The Original Dirty",
    description: "Our signature ceremonial grade matcha layered with a double shot of velvet espresso.",
    color: "from-emerald-500/10 to-[#0a0a0a]",
    accent: "text-emerald-400",
    price: "$6.50",
  },
  {
    id: 2,
    name: "Vanilla Bean Silk",
    description: "Smooth matcha whisked with Madagascar vanilla bean syrup and creamy oat milk.",
    color: "from-amber-100/10 to-[#0a0a0a]",
    accent: "text-amber-200",
    price: "$7.00",
  },
  {
    id: 3,
    name: "Roasted Hojicha",
    description: "Deeply roasted green tea with notes of cocoa and caramel, finished with a sea salt cold foam.",
    color: "from-orange-700/10 to-[#0a0a0a]",
    accent: "text-orange-400",
    price: "$6.75",
  },
  {
    id: 4,
    name: "Yuzu Sparkling",
    description: "A refreshing fusion of vibrant matcha, tart Japanese yuzu citrus, and sparkling water.",
    color: "from-yellow-400/10 to-[#0a0a0a]",
    accent: "text-yellow-300",
    price: "$6.50",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: "spring", stiffness: 80, damping: 20 }
  },
};

export default function FlavoursSection() {
  return (
    <section id="discover" className="relative w-full min-h-screen bg-[#050505] py-32 px-8 sm:px-16 lg:px-24 flex flex-col justify-center overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-900/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-20 text-center sm:text-left"
        >
          <h2 className="text-[10px] tracking-[0.4em] text-white/40 uppercase mb-4 font-semibold">
            The Collection
          </h2>
          <h3 className="text-5xl md:text-7xl font-black tracking-tighter text-white uppercase leading-none">
            Curated <br className="hidden sm:block" /> Flavours
          </h3>
        </motion.div>

        {/* Flavours Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8"
        >
          {flavours.map((flavour) => (
            <motion.div
              key={flavour.id}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              className={`group relative overflow-hidden rounded-[2rem] p-10 sm:p-12 border border-white/5 bg-gradient-to-br ${flavour.color} hover:border-white/15 transition-all duration-500`}
            >
              <div className="relative z-10 h-full flex flex-col justify-between min-h-[200px]">
                <div>
                  <h4 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
                    {flavour.name}
                  </h4>
                  <p className="text-white/60 text-lg leading-relaxed font-light max-w-sm">
                    {flavour.description}
                  </p>
                </div>
                
                <div className="mt-12 flex items-center justify-between">
                  <span className={`text-xl font-medium tracking-widest ${flavour.accent}`}>
                    {flavour.price}
                  </span>
                  <button className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black group-hover:border-transparent transition-all duration-300">
                    <svg className="w-5 h-5 translate-x-[1px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Subtle visual noise overlay to simulate high-end matte print texture */}
              <div 
                className="absolute inset-0 opacity-[0.02] mix-blend-overlay pointer-events-none" 
                style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

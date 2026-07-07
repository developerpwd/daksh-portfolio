"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import BlurText from "./BlurText";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6"
    >
      {/* Grid background */}
      <div
        className="absolute inset-0 -z-10 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, #222 1px, transparent 1px), linear-gradient(to bottom, #222 1px, transparent 1px)",
          backgroundSize: "4rem 4rem",
          maskImage:
            "radial-gradient(ellipse 80% 50% at 50% 50%, #000 70%, transparent 110%)",
        }}
      />

      {/* Gradient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[120px] -z-10 bg-gradient-to-br from-accent/10 to-accent-end/10" />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-sm uppercase tracking-[0.3em] text-accent mb-6 font-mono"
        >
          Graphic & UI/UX Designer
        </motion.p>

        <BlurText
          text="DAKSH"
          delay={80}
          animateBy="letters"
          direction="top"
          className="font-bold text-6xl sm:text-8xl md:text-9xl lg:text-[10rem] leading-[0.85] tracking-tighter justify-center"
        />
        <BlurText
          text="VERMA"
          delay={80}
          animateBy="letters"
          direction="top"
          className="font-bold text-5xl sm:text-7xl md:text-8xl lg:text-[8rem] leading-[0.85] tracking-tighter justify-center mt-2 gradient-text"
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-8 text-lg md:text-xl text-muted max-w-xl mx-auto"
        >
          Crafting stunning visuals, UI/UX designs & social media creatives.
          <br />
          <span className="gradient-text font-semibold">4+ years of creative experience.</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#portfolio"
            className="px-8 py-3 bg-gradient-to-r from-accent to-accent-end text-white rounded-full font-semibold hover:opacity-90 transition-opacity text-center"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="px-8 py-3 border border-border text-foreground rounded-full font-semibold hover:border-accent hover:text-accent transition-colors text-center"
          >
            Get In Touch
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown className="w-6 h-6 text-muted" />
        </motion.div>
      </motion.a>
    </section>
  );
}

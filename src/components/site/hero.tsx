"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Star } from "lucide-react";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const yImage = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scaleImage = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative min-h-[100svh] overflow-hidden bg-gradient-to-b from-blush/40 via-white to-white"
    >
      {/* Decorative blurred orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full bg-rosegold/20 blur-[120px]"
          animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/3 -right-32 w-[420px] h-[420px] rounded-full bg-[#f8e9ec]/60 blur-[120px]"
          animate={{ x: [0, -40, 0], y: [0, 20, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[calc(100svh-110px)] py-10 lg:py-0">
          {/* Left: Text */}
          <motion.div style={{ y: yText, opacity }} className="relative z-10 text-center lg:text-left order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-2 bg-white/70 backdrop-blur border border-rosegold/30 rounded-full px-4 py-1.5 mb-6"
            >
              <span className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-3 fill-rosegold text-rosegold" />
                ))}
              </span>
              <span className="text-[11px] editorial-tracking-sm text-noir/70 font-poppins">
                Rated 4.9 by 50,000+ beauties
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-serif-display text-5xl sm:text-7xl lg:text-8xl font-bold leading-[0.95] text-noir tracking-tight"
            >
              Elevate
              <br />
              <span className="italic font-cormorant font-medium text-gradient-gold">
                Your Beauty.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="mt-6 text-base sm:text-lg text-noir/65 font-poppins max-w-md mx-auto lg:mx-0 leading-relaxed"
            >
              Premium makeup crafted to make every look unforgettable.
              Dermatologist-tested, cruelty-free, and consciously formulated
              in India.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="mt-9 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start"
            >
              <a
                href="#trending"
                className="group shimmer bg-noir text-white px-8 py-4 text-sm editorial-tracking-sm hover:bg-rosegold transition-all duration-300 flex items-center justify-center gap-2"
              >
                Shop Now
                <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" strokeWidth={1.5} />
              </a>
              <a
                href="#collections"
                className="group border border-noir/20 hover:border-noir text-noir px-8 py-4 text-sm editorial-tracking-sm transition-all duration-300 flex items-center justify-center gap-2 bg-white/40 backdrop-blur"
              >
                Explore Collection
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="mt-10 flex items-center gap-6 sm:gap-10 justify-center lg:justify-start text-center sm:text-left"
            >
              {[
                { stat: "120+", label: "Luxury Products" },
                { stat: "50K+", label: "Happy Customers" },
                { stat: "4.9★", label: "Average Rating" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="font-serif-display text-2xl sm:text-3xl font-bold text-noir">{s.stat}</div>
                  <div className="text-[10px] sm:text-[11px] editorial-tracking-sm text-noir/55 mt-1">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Image */}
          <motion.div
            style={{ y: yImage }}
            className="relative order-1 lg:order-2 flex justify-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
              className="relative w-[78%] sm:w-[60%] lg:w-[88%] aspect-[3/4]"
            >
              <motion.div
                style={{ scale: scaleImage }}
                className="absolute inset-0 rounded-[200px_200px_24px_24px] overflow-hidden shadow-lux-lg bg-gradient-to-br from-blush via-cream to-rosegold/30"
              >
                <img
                  src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=85"
                  alt="Premium beauty model"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-noir/30 via-transparent to-transparent" />
              </motion.div>

              {/* Floating product card 1 */}
              <motion.div
                className="absolute -left-4 sm:-left-12 top-1/4 glass rounded-2xl p-3 shadow-lux"
                animate={{ y: [0, -14, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="flex items-center gap-2.5">
                  <div className="size-10 rounded-lg overflow-hidden bg-blush">
                    <img
                      src="https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=200&q=80"
                      alt="Velvet Matte Lipstick"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="text-[11px] font-semibold text-noir font-poppins">Velvet Matte</div>
                    <div className="text-[10px] text-rosegold font-poppins">₹1,290</div>
                  </div>
                </div>
              </motion.div>

              {/* Floating product card 2 */}
              <motion.div
                className="absolute -right-3 sm:-right-10 bottom-1/4 glass rounded-2xl p-3 shadow-lux"
                animate={{ y: [0, 16, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              >
                <div className="flex items-center gap-2.5">
                  <div className="size-10 rounded-lg overflow-hidden bg-blush">
                    <img
                      src="https://images.unsplash.com/photo-1457972729786-0411a3b2b626?auto=format&fit=crop&w=200&q=80"
                      alt="Highlighter"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="text-[11px] font-semibold text-noir font-poppins">Glow Highlighter</div>
                    <div className="text-[10px] text-rosegold font-poppins">₹1,690</div>
                  </div>
                </div>
              </motion.div>

              {/* Floating badge */}
              <motion.div
                className="absolute -top-2 right-6 sm:right-12 size-20 sm:size-24 rounded-full bg-noir text-white flex flex-col items-center justify-center shadow-lux-lg"
                animate={{ rotate: [0, 8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              >
                <span className="text-[9px] editorial-tracking-sm text-rosegold">New</span>
                <span className="font-serif-display text-base sm:text-lg font-bold">2026</span>
                <span className="text-[8px] editorial-tracking-sm text-white/60">Season</span>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        style={{ opacity }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2 text-noir/50"
      >
        <span className="text-[10px] editorial-tracking-sm">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-noir/40 to-transparent relative overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 w-full h-3 bg-rosegold"
            animate={{ y: [0, 28, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
}

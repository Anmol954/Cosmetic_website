"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { newArrivals } from "@/lib/data";
import { ProductCard } from "./product-card";

export function NewArrivals() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = scrollRef.current.clientWidth * 0.75;
    scrollRef.current.scrollBy({
      left: dir === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <section id="new-arrivals" className="py-20 lg:py-28 bg-white overflow-hidden relative">
      <div className="pointer-events-none absolute top-10 left-10 w-80 h-80 rounded-full bg-blush/40 blur-[100px]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 text-xs editorial-tracking text-rosegold font-poppins font-medium">
              <Sparkles className="size-3.5" strokeWidth={1.5} />
              Just Dropped
            </span>
            <h2 className="mt-3 font-serif-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-noir">
              New <span className="italic font-cormorant font-medium text-gradient-gold">Arrivals</span>
            </h2>
            <p className="mt-4 text-noir/60 font-poppins max-w-md">
              The latest luxury drops — be the first to own them.
            </p>
          </motion.div>

          <div className="flex gap-2">
            <button
              onClick={() => scroll("left")}
              className="size-11 rounded-full border border-noir/15 hover:border-rosegold hover:bg-rosegold hover:text-white transition-all flex items-center justify-center text-noir"
              aria-label="Scroll left"
            >
              <ChevronLeft className="size-5" strokeWidth={1.5} />
            </button>
            <button
              onClick={() => scroll("right")}
              className="size-11 rounded-full border border-noir/15 hover:border-rosegold hover:bg-rosegold hover:text-white transition-all flex items-center justify-center text-noir"
              aria-label="Scroll right"
            >
              <ChevronRight className="size-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal scroll */}
      <div
        ref={scrollRef}
        className="flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2 px-4 sm:px-6 lg:px-8 lux-scroll"
      >
        {newArrivals.map((p, i) => (
          <div
            key={p.id}
            className="snap-start shrink-0 w-[68vw] sm:w-[300px] lg:w-[340px]"
          >
            <ProductCard product={p} index={i} />
          </div>
        ))}
        <div className="shrink-0 w-1" />
      </div>
    </section>
  );
}

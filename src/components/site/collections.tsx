"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { collections } from "@/lib/data";

export function Collections() {
  return (
    <section id="collections" className="py-20 lg:py-28 bg-cream">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 lg:mb-20"
        >
          <span className="text-xs editorial-tracking text-rosegold font-poppins font-medium">
            Curated Edits
          </span>
          <h2 className="mt-3 font-serif-display text-4xl sm:text-5xl lg:text-6xl font-bold text-noir">
            Makeup <span className="italic font-cormorant font-medium">Collections</span>
          </h2>
          <p className="mt-4 text-noir/60 font-poppins max-w-xl mx-auto">
            Thoughtfully curated sets for every occasion — from bridal radiance
            to effortless everyday glow.
          </p>
        </motion.div>

        {/* Editorial grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {collections.map((col, i) => (
            <motion.a
              key={col.id}
              href="#trending"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
              className={`group relative overflow-hidden rounded-3xl ${
                i === 0 ? "lg:col-span-2 lg:row-span-2 min-h-[420px] lg:min-h-[640px]" : "min-h-[300px] sm:min-h-[320px]"
              }`}
            >
              <img
                src={col.image}
                alt={col.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-noir/80 via-noir/20 to-transparent" />

              <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-end">
                <div
                  className="size-2 rounded-full mb-3 transition-transform group-hover:scale-150"
                  style={{ backgroundColor: col.accent }}
                />
                <p className="text-[11px] editorial-tracking-sm text-white/70 font-poppins mb-1">
                  {col.tagline}
                </p>
                <h3 className={`font-serif-display font-bold text-white ${i === 0 ? "text-3xl sm:text-4xl lg:text-5xl" : "text-2xl"}`}>
                  {col.name}
                </h3>

                <div className="mt-4 inline-flex items-center gap-2 text-white/80 group-hover:text-white transition-colors">
                  <span className="text-xs editorial-tracking-sm font-poppins">Shop Collection</span>
                  <span className="size-7 rounded-full border border-white/30 group-hover:bg-rosegold group-hover:border-rosegold transition-all flex items-center justify-center">
                    <ArrowUpRight className="size-3.5" strokeWidth={1.5} />
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

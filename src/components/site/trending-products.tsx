"use client";

import { motion } from "framer-motion";
import { Flame, ArrowRight } from "lucide-react";
import { products } from "@/lib/data";
import { ProductCard } from "./product-card";

export function TrendingProducts() {
  return (
    <section id="trending" className="py-20 lg:py-28 bg-cream relative">
      {/* Decorative element */}
      <div className="pointer-events-none absolute top-20 right-0 w-96 h-96 rounded-full bg-rosegold/5 blur-[120px]" />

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
              <Flame className="size-3.5" strokeWidth={1.5} />
              Trending Now
            </span>
            <h2 className="mt-3 font-serif-display text-4xl sm:text-5xl lg:text-6xl font-bold text-noir leading-tight">
              Most Loved <span className="italic font-cormorant font-medium">This Week</span>
            </h2>
          </motion.div>

          <motion.a
            href="#best-sellers"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="group hidden sm:inline-flex items-center gap-2 text-sm editorial-tracking-sm text-noir hover:text-rosegold transition-colors"
          >
            View All Products
            <span className="size-9 rounded-full border border-noir/20 group-hover:border-rosegold group-hover:bg-rosegold group-hover:text-white transition-all flex items-center justify-center">
              <ArrowRight className="size-4 group-hover:translate-x-0.5 transition-transform" strokeWidth={1.5} />
            </span>
          </motion.a>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
          {products.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>

        {/* Mobile view all */}
        <div className="mt-10 text-center sm:hidden">
          <a
            href="#best-sellers"
            className="inline-flex items-center gap-2 text-sm editorial-tracking-sm text-noir hover:text-rosegold transition-colors"
          >
            View All Products
            <ArrowRight className="size-4" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </section>
  );
}

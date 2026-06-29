"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { categories } from "@/lib/data";

export function Categories() {
  return (
    <section id="categories" className="py-20 lg:py-28 bg-white">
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
            Curated Edit
          </span>
          <h2 className="mt-3 font-serif-display text-4xl sm:text-5xl lg:text-6xl font-bold text-noir">
            Shop by <span className="italic font-cormorant font-medium">Category</span>
          </h2>
          <p className="mt-4 text-noir/60 font-poppins max-w-xl mx-auto">
            From statement lips to luminous skin — discover our complete luxury
            makeup wardrobe, thoughtfully organized.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
          {categories.map((cat, i) => (
            <motion.a
              key={cat.id}
              href="#trending"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              className={`group relative overflow-hidden rounded-2xl bg-blush/30 ${
                i === 0 ? "sm:col-span-2 sm:row-span-2" : ""
              }`}
            >
              <div className={`relative ${i === 0 ? "aspect-square sm:aspect-auto sm:h-full" : "aspect-square"}`}>
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-noir/70 via-noir/10 to-transparent" />

                {/* Hover arrow */}
                <div className="absolute top-3 right-3 size-9 rounded-full glass flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                  <ArrowUpRight className="size-4 text-noir" strokeWidth={1.5} />
                </div>

                {/* Content */}
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <h3 className={`font-serif-display font-bold text-white ${i === 0 ? "text-2xl sm:text-3xl" : "text-base sm:text-lg"}`}>
                    {cat.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] sm:text-xs text-white/70 font-poppins">
                      {cat.count} products
                    </span>
                    <span className="h-px flex-1 bg-white/20" />
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* View all */}
        <div className="text-center mt-12">
          <a
            href="#trending"
            className="inline-flex items-center gap-2 text-sm editorial-tracking-sm text-noir hover:text-rosegold transition-colors group"
          >
            View All Categories
            <ArrowUpRight className="size-4 group-hover:rotate-45 transition-transform" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </section>
  );
}

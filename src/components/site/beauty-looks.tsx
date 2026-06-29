"use client";

import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { beautyLooks } from "@/lib/data";

export function BeautyLooks() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12"
        >
          <div>
            <span className="text-xs editorial-tracking text-rosegold font-poppins font-medium">
              #LUXEGlam
            </span>
            <h2 className="mt-3 font-serif-display text-4xl sm:text-5xl lg:text-6xl font-bold text-noir">
              Beauty Looks <span className="italic font-cormorant font-medium">Gallery</span>
            </h2>
            <p className="mt-4 text-noir/60 font-poppins max-w-md">
              Get inspired by real looks created with LUXÉ. Shop the exact products used.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-4 auto-rows-[180px] sm:auto-rows-[240px]">
          {beautyLooks.map((look, i) => (
            <motion.a
              key={look.id}
              href="#trending"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: (i % 6) * 0.05 }}
              className={`group relative overflow-hidden rounded-2xl ${
                i === 0 || i === 3 ? "row-span-2" : ""
              }`}
            >
              <img
                src={look.image}
                alt={look.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-noir/80 via-transparent to-transparent opacity-70 group-hover:opacity-90 transition-opacity" />

              <div className="absolute inset-0 p-4 flex flex-col justify-end text-white">
                <div className="transform transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                  <h3 className="font-serif-display text-base sm:text-lg font-semibold">
                    {look.name}
                  </h3>
                  <div className="flex items-center gap-1.5 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ShoppingBag className="size-3 text-rosegold" strokeWidth={1.5} />
                    <span className="text-[10px] editorial-tracking-sm">
                      Shop the Look · {look.products} products
                    </span>
                  </div>
                </div>
              </div>

              {/* Plus icon */}
              <div className="absolute top-3 right-3 size-8 rounded-full glass flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                <span className="text-noir text-lg leading-none">+</span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

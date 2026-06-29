"use client";

import { motion } from "framer-motion";
import { Instagram, Heart, ShoppingBag } from "lucide-react";
import { instagramPosts } from "@/lib/data";

export function InstagramFeed() {
  return (
    <section className="py-20 lg:py-28 bg-cream">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 lg:mb-16"
        >
          <span className="inline-flex items-center gap-2 text-xs editorial-tracking text-rosegold font-poppins font-medium">
            <Instagram className="size-3.5" strokeWidth={1.5} />
            @luxe.beauty
          </span>
          <h2 className="mt-3 font-serif-display text-4xl sm:text-5xl lg:text-6xl font-bold text-noir">
            Follow Our <span className="italic font-cormorant font-medium">Glam</span>
          </h2>
          <p className="mt-4 text-noir/60 font-poppins max-w-md mx-auto">
            Tag <span className="text-rosegold">#LUXEGlam</span> to be featured. Shop our shoppable posts.
          </p>
        </motion.div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3">
          {instagramPosts.map((img, i) => (
            <motion.a
              key={i}
              href="#top"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: (i % 6) * 0.06 }}
              className={`group relative overflow-hidden rounded-xl ${
                i === 0 || i === 5 ? "row-span-2 aspect-[1/2]" : "aspect-square"
              }`}
            >
              <img
                src={img}
                alt={`Instagram post ${i + 1}`}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-noir/0 group-hover:bg-noir/60 transition-all flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100">
                <span className="size-9 rounded-full bg-white/95 flex items-center justify-center text-noir">
                  <Heart className="size-4 fill-current" strokeWidth={0} />
                </span>
                <span className="size-9 rounded-full bg-rosegold flex items-center justify-center text-white">
                  <ShoppingBag className="size-4" strokeWidth={1.5} />
                </span>
              </div>
            </motion.a>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="#top"
            className="inline-flex items-center gap-2 bg-noir text-white hover:bg-rosegold transition-colors px-7 py-3.5 rounded-full text-sm editorial-tracking-sm"
          >
            <Instagram className="size-4" strokeWidth={1.5} />
            Follow @luxe.beauty
          </a>
        </div>
      </div>
    </section>
  );
}

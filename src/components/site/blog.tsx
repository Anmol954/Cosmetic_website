"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
import { blogPosts } from "@/lib/data";

export function Blog() {
  return (
    <section id="blog" className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs editorial-tracking text-rosegold font-poppins font-medium">
              The LUXÉ Journal
            </span>
            <h2 className="mt-3 font-serif-display text-4xl sm:text-5xl lg:text-6xl font-bold text-noir">
              Beauty <span className="italic font-cormorant font-medium">Stories</span>
            </h2>
            <p className="mt-4 text-noir/60 font-poppins max-w-md">
              Expert tips, tutorials, and trends from our beauty editors and celebrity MUAs.
            </p>
          </motion.div>

          <motion.a
            href="#blog"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="group hidden sm:inline-flex items-center gap-2 text-sm editorial-tracking-sm text-noir hover:text-rosegold transition-colors"
          >
            Read All Articles
            <span className="size-9 rounded-full border border-noir/20 group-hover:border-rosegold group-hover:bg-rosegold group-hover:text-white transition-all flex items-center justify-center">
              <ArrowUpRight className="size-4 group-hover:rotate-45 transition-transform" strokeWidth={1.5} />
            </span>
          </motion.a>
        </div>

        {/* Featured + grid layout */}
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Featured article */}
          <motion.a
            href="#blog"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="group relative overflow-hidden rounded-3xl min-h-[440px] lg:min-h-[560px] block"
          >
            <img
              src={blogPosts[0].image}
              alt={blogPosts[0].title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-noir/85 via-noir/30 to-transparent" />

            <div className="absolute inset-0 p-8 sm:p-10 flex flex-col justify-end text-white">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-rosegold text-white text-[10px] editorial-tracking-sm font-bold px-3 py-1.5 rounded-full">
                  {blogPosts[0].category}
                </span>
                <span className="flex items-center gap-1 text-xs text-white/70 font-poppins">
                  <Clock className="size-3" strokeWidth={1.5} />
                  {blogPosts[0].readTime}
                </span>
              </div>
              <h3 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight max-w-lg">
                {blogPosts[0].title}
              </h3>
              <p className="mt-3 text-white/75 font-poppins text-sm max-w-md line-clamp-2">
                {blogPosts[0].excerpt}
              </p>
              <div className="mt-5 inline-flex items-center gap-2 text-white/80 group-hover:text-rosegold transition-colors">
                <span className="text-xs editorial-tracking-sm font-poppins">Read Article</span>
                <ArrowUpRight className="size-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" strokeWidth={1.5} />
              </div>
            </div>
          </motion.a>

          {/* Side articles */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-6">
            {blogPosts.slice(1).map((post, i) => (
              <motion.a
                key={post.id}
                href="#blog"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group flex gap-4 sm:gap-5 items-start"
              >
                <div className="relative w-28 sm:w-36 shrink-0 aspect-square rounded-2xl overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="flex-1 min-w-0 pt-1">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-[10px] editorial-tracking-sm text-rosegold font-poppins font-medium">
                      {post.category}
                    </span>
                    <span className="text-[10px] text-noir/40 font-poppins">·</span>
                    <span className="flex items-center gap-1 text-[10px] text-noir/50 font-poppins">
                      <Clock className="size-2.5" strokeWidth={1.5} />
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="font-serif-display text-lg sm:text-xl font-semibold text-noir leading-tight group-hover:text-rosegold transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-noir/55 font-poppins line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

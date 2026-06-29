"use client";

import { motion } from "framer-motion";
import { Star, BadgeCheck, Quote, Play } from "lucide-react";
import { reviews } from "@/lib/data";

export function Reviews() {
  return (
    <section className="py-20 lg:py-28 bg-gradient-to-b from-blush/40 to-white relative overflow-hidden">
      <div className="pointer-events-none absolute -top-20 -right-20 w-96 h-96 rounded-full bg-rosegold/10 blur-[120px]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 lg:mb-20"
        >
          <span className="text-xs editorial-tracking text-rosegold font-poppins font-medium">
            Loved by Thousands
          </span>
          <h2 className="mt-3 font-serif-display text-4xl sm:text-5xl lg:text-6xl font-bold text-noir">
            What Our <span className="italic font-cormorant font-medium">Customers</span> Say
          </h2>

          <div className="mt-6 inline-flex items-center gap-3 bg-white/70 backdrop-blur border border-rosegold/20 rounded-full px-5 py-2">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="size-4 fill-rosegold text-rosegold" />
              ))}
            </div>
            <span className="text-sm font-poppins font-semibold text-noir">4.9 / 5</span>
            <span className="text-xs text-noir/50 font-poppins">· 50,000+ reviews</span>
          </div>
        </motion.div>

        {/* Video testimonial feature */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden mb-8 lg:mb-12 aspect-video sm:aspect-[21/9] bg-noir"
        >
          <img
            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1600&q=80"
            alt="Customer testimonial"
            className="absolute inset-0 w-full h-full object-cover opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-noir/80 via-noir/20 to-transparent" />

          <button className="absolute inset-0 flex items-center justify-center group">
            <span className="size-16 sm:size-20 rounded-full bg-white/95 group-hover:bg-rosegold transition-colors flex items-center justify-center shadow-lux-lg">
              <Play className="size-6 sm:size-8 text-noir group-hover:text-white fill-current ml-1" />
            </span>
          </button>

          <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-10 text-white">
            <p className="text-xs editorial-tracking-sm text-rosegold mb-2">Featured Story</p>
            <h3 className="font-serif-display text-xl sm:text-3xl font-bold max-w-2xl">
              &ldquo;LUXÉ completely transformed my makeup routine — I&apos;ve never felt more confident.&rdquo;
            </h3>
            <p className="mt-2 text-sm text-white/70 font-poppins">— Aisha M., Bridal Customer</p>
          </div>
        </motion.div>

        {/* Review cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {reviews.map((r, i) => (
            <motion.div
              key={r.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-white rounded-2xl p-6 shadow-lux border border-border/50 hover:shadow-lux-lg transition-shadow relative"
            >
              <Quote className="absolute top-5 right-5 size-7 text-blush" />
              <div className="flex items-center gap-0.5 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star
                    key={j}
                    className={`size-3.5 ${j < r.rating ? "fill-rosegold text-rosegold" : "text-blush"}`}
                  />
                ))}
              </div>

              <h4 className="font-serif-display text-lg font-semibold text-noir leading-tight">
                {r.title}
              </h4>

              <p className="mt-3 text-sm text-noir/65 font-poppins leading-relaxed line-clamp-4">
                {r.text}
              </p>

              <div className="mt-5 pt-4 border-t border-border/50 flex items-center gap-3">
                <img
                  src={r.avatar}
                  alt={r.name}
                  className="size-10 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-1">
                    <span className="text-sm font-semibold text-noir font-poppins">{r.name}</span>
                    {r.verified && (
                      <BadgeCheck className="size-3.5 text-rosegold" strokeWidth={1.5} />
                    )}
                  </div>
                  <p className="text-[11px] text-noir/50 font-poppins">
                    {r.location} · Verified Buyer
                  </p>
                </div>
              </div>

              <p className="mt-3 text-[11px] text-noir/40 font-poppins italic">
                on {r.product}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

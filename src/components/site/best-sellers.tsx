"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Award, Star } from "lucide-react";
import { bestSellers } from "@/lib/data";
import { ProductCard } from "./product-card";
import { useCart, formatINR } from "@/lib/store";

export function BestSellers() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { addToCart } = useCart();

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = scrollRef.current.clientWidth * 0.5;
    scrollRef.current.scrollBy({
      left: dir === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <section id="best-sellers" className="py-20 lg:py-28 bg-cream relative overflow-hidden">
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
              <Award className="size-3.5" strokeWidth={1.5} />
              Customer Favourites
            </span>
            <h2 className="mt-3 font-serif-display text-4xl sm:text-5xl lg:text-6xl font-bold text-noir leading-tight">
              Best <span className="italic font-cormorant font-medium">Sellers</span>
            </h2>
            <p className="mt-4 text-noir/60 font-poppins max-w-md">
              Tried, tested, and adored by thousands. The icons of LUXÉ.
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

        {/* Editorial carousel — featured bestseller + grid */}
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-10 items-stretch">
          {/* Featured */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-3xl bg-noir text-white min-h-[440px] lg:min-h-[540px]"
          >
            <img
              src={bestSellers[0].hoverImage}
              alt={bestSellers[0].name}
              className="absolute inset-0 w-full h-full object-cover opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-noir via-noir/60 to-transparent" />

            <div className="relative h-full flex flex-col justify-end p-8 sm:p-10">
              <span className="inline-flex w-fit items-center gap-1.5 bg-rosegold text-white text-[10px] editorial-tracking-sm font-bold px-3 py-1.5 rounded-full">
                <Award className="size-3.5" strokeWidth={1.5} />
                #1 Bestseller
              </span>
              <h3 className="mt-5 font-serif-display text-3xl sm:text-4xl font-bold leading-tight">
                {bestSellers[0].name}
              </h3>
              <p className="mt-3 text-white/70 font-poppins text-sm max-w-md">
                {bestSellers[0].description}
              </p>

              <div className="flex items-center gap-4 mt-5">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="size-3.5 fill-rosegold text-rosegold" />
                  ))}
                </div>
                <span className="text-xs font-poppins text-white/80">
                  {bestSellers[0].rating} · {bestSellers[0].reviewCount.toLocaleString("en-IN")} reviews
                </span>
              </div>

              <div className="flex items-baseline gap-3 mt-5">
                <span className="font-poppins text-2xl font-bold">{formatINR(bestSellers[0].price)}</span>
                <span className="text-sm text-white/50 line-through font-poppins">{formatINR(bestSellers[0].mrp)}</span>
              </div>

              <button
                onClick={() => addToCart(bestSellers[0], bestSellers[0].shades[0].name, 1)}
                className="mt-6 w-fit bg-white text-noir px-7 py-3 text-sm editorial-tracking-sm hover:bg-rosegold hover:text-white transition-colors shimmer"
              >
                Add to Bag
              </button>
            </div>
          </motion.div>

          {/* Side carousel */}
          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory lg:flex-col lg:overflow-visible lg:snap-none lux-scroll"
          >
            {bestSellers.slice(1).map((p, i) => (
              <div
                key={p.id}
                className="snap-start shrink-0 w-[260px] lg:w-full"
              >
                <ProductCard product={p} index={i} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

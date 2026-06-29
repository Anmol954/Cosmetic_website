"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Search, X, TrendingUp, ArrowRight, Sparkles } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { products } from "@/lib/data";
import { useCart, formatINR } from "@/lib/store";

const popularSearches = ["Velvet Matte", "Foundation", "Highlighter", "Bridal", "Lipstick", "Mascara"];
const trendingCategories = ["Lips", "Face", "Eyes", "Skincare", "Bestsellers", "New Arrivals"];

export function SearchModal() {
  const { isSearchOpen, setSearchOpen, setQuickView } = useCart();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input on open (DOM side-effect, not state sync)
  useEffect(() => {
    if (isSearchOpen) {
      const t = setTimeout(() => inputRef.current?.focus(), 100);
      return () => clearTimeout(t);
    }
  }, [isSearchOpen]);

  // Esc to close
  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [setSearchOpen]);

  const handleClose = () => {
    setQuery("");
    setSearchOpen(false);
  };

  const filtered = query
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-noir/60 backdrop-blur-sm"
            onClick={handleClose}
          />
          <motion.div
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className="fixed inset-x-0 top-0 z-50 bg-white shadow-lux-lg max-h-[90vh] overflow-y-auto lux-scroll"
          >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
              {/* Search bar */}
              <div className="flex items-center gap-3 border-b-2 border-noir pb-3">
                <Search className="size-6 text-rosegold" strokeWidth={1.5} />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search for products, shades, collections..."
                  className="flex-1 bg-transparent text-lg sm:text-2xl font-serif-display text-noir placeholder:text-noir/30 focus:outline-none"
                />
                <button
                  onClick={handleClose}
                  className="p-2 text-noir hover:text-rosegold transition-colors"
                  aria-label="Close search"
                >
                  <X className="size-5" strokeWidth={1.5} />
                </button>
              </div>

              {/* AI suggestion banner */}
              <div className="mt-4 flex items-center gap-2 bg-blush/40 border border-rosegold/20 rounded-xl p-3">
                <Sparkles className="size-4 text-rosegold shrink-0" strokeWidth={1.5} />
                <p className="text-xs text-noir/70 font-poppins">
                  <span className="font-semibold text-rosegold">LUXÉ AI:</span> Try &ldquo;matte lipstick for warm undertone&rdquo; or &ldquo;foundation for oily skin&rdquo;
                </p>
              </div>

              {!query && (
                <div className="mt-6 grid md:grid-cols-2 gap-8">
                  {/* Popular searches */}
                  <div>
                    <h3 className="text-xs editorial-tracking-sm text-noir/70 font-poppins font-semibold mb-3 flex items-center gap-2">
                      <TrendingUp className="size-3.5 text-rosegold" strokeWidth={1.5} />
                      Popular Searches
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {popularSearches.map((s) => (
                        <button
                          key={s}
                          onClick={() => setQuery(s)}
                          className="px-3.5 py-2 rounded-full bg-cream hover:bg-blush border border-transparent hover:border-rosegold/30 text-sm text-noir/70 hover:text-noir font-poppins transition-all"
                        >
                          {s}
                        </button>
                      ))}
                    </div>

                    <h3 className="text-xs editorial-tracking-sm text-noir/70 font-poppins font-semibold mb-3 mt-6">
                      Shop by Category
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {trendingCategories.map((c) => (
                        <button
                          key={c}
                          onClick={() => setQuery(c)}
                          className="px-3.5 py-2 rounded-full bg-white hover:bg-noir hover:text-white border border-border text-sm text-noir/70 font-poppins transition-all"
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Trending products */}
                  <div>
                    <h3 className="text-xs editorial-tracking-sm text-noir/70 font-poppins font-semibold mb-3">
                      Trending Products
                    </h3>
                    <div className="space-y-2">
                      {products.slice(0, 4).map((p) => (
                        <button
                          key={p.id}
                          onClick={() => {
                            handleClose();
                            setQuickView(p);
                          }}
                          className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-cream transition-colors text-left group"
                        >
                          <div className="size-12 rounded-lg overflow-hidden bg-blush/30 shrink-0">
                            <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-semibold text-noir font-poppins line-clamp-1">{p.name}</div>
                            <div className="text-xs text-noir/55 font-poppins">{formatINR(p.price)}</div>
                          </div>
                          <ArrowRight className="size-4 text-noir/30 group-hover:text-rosegold group-hover:translate-x-1 transition-all" strokeWidth={1.5} />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Search results */}
              {query && (
                <div className="mt-6">
                  <p className="text-xs text-noir/55 font-poppins mb-3">
                    {filtered.length} result{filtered.length !== 1 ? "s" : ""} for &ldquo;{query}&rdquo;
                  </p>
                  {filtered.length > 0 ? (
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {filtered.map((p) => (
                        <button
                          key={p.id}
                          onClick={() => {
                            handleClose();
                            setQuickView(p);
                          }}
                          className="flex items-center gap-3 p-3 rounded-xl hover:bg-cream transition-colors text-left group border border-border"
                        >
                          <div className="size-16 rounded-lg overflow-hidden bg-blush/30 shrink-0">
                            <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-semibold text-noir font-poppins line-clamp-1">{p.name}</div>
                            <div className="text-[11px] text-noir/50 font-poppins">{p.category}</div>
                            <div className="text-sm font-semibold text-rosegold font-poppins mt-0.5">
                              {formatINR(p.price)}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-10">
                      <p className="text-noir/60 font-poppins">No products found. Try a different search.</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

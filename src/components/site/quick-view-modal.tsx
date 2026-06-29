"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  X, Star, Heart, ShoppingBag, Zap, Truck, RefreshCcw, ShieldCheck,
  Check, Minus, Plus, ChevronRight,
} from "lucide-react";
import { useState } from "react";
import { useCart, formatINR } from "@/lib/store";
import type { Product } from "@/lib/data";

function QuickViewContent({ product }: { product: Product }) {
  const { setQuickView, addToCart, toggleWishlist, wishlist } = useCart();
  const [shade, setShade] = useState(0);
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);

  const isWishlisted = wishlist.includes(product.id);
  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);
  const images = [product.image, product.hoverImage];

  const handleAdd = () => {
    addToCart(product, product.shades[shade].name, qty);
    setQuickView(null);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-noir/60 backdrop-blur-sm"
        onClick={() => setQuickView(null)}
      />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ type: "spring", damping: 28, stiffness: 280 }}
          className="bg-white rounded-3xl shadow-lux-lg w-full max-w-4xl max-h-[92vh] overflow-y-auto lux-scroll pointer-events-auto relative"
        >
              <button
                onClick={() => setQuickView(null)}
                className="absolute top-4 right-4 z-10 size-9 rounded-full glass flex items-center justify-center text-noir hover:bg-rosegold hover:text-white transition-colors"
                aria-label="Close quick view"
              >
                <X className="size-4" strokeWidth={1.5} />
              </button>

              <div className="grid md:grid-cols-2 gap-0">
                {/* Image gallery */}
                <div className="relative">
                  <div className="aspect-square md:aspect-[4/5] overflow-hidden md:rounded-l-3xl bg-blush/20">
                    <motion.img
                      key={activeImg}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      src={images[activeImg]}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {/* Thumbnails */}
                  <div className="absolute bottom-4 left-4 flex gap-2">
                    {images.map((img, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveImg(i)}
                        className={`size-14 rounded-xl overflow-hidden border-2 transition-all ${
                          activeImg === i ? "border-rosegold scale-105" : "border-white/60"
                        }`}
                      >
                        <img src={img} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                  {/* Badges */}
                  <div className="absolute top-4 left-4 flex flex-col gap-1.5">
                    {product.badge && (
                      <span className="bg-noir text-white text-[10px] editorial-tracking-sm font-bold px-3 py-1.5 rounded-full">
                        {product.badge}
                      </span>
                    )}
                    {discount > 0 && (
                      <span className="bg-rosegold text-white text-[10px] editorial-tracking-sm font-bold px-3 py-1.5 rounded-full">
                        -{discount}% OFF
                      </span>
                    )}
                  </div>
                </div>

                {/* Details */}
                <div className="p-6 sm:p-8 flex flex-col">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[11px] editorial-tracking-sm text-rosegold font-poppins font-medium">
                      {product.brand}
                    </span>
                    <span className="text-noir/30">·</span>
                    <span className="text-[11px] text-noir/55 font-poppins">{product.category}</span>
                  </div>

                  <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-noir leading-tight">
                    {product.name}
                  </h2>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mt-3">
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`size-3.5 ${i < Math.floor(product.rating) ? "fill-rosegold text-rosegold" : "text-blush"}`}
                        />
                      ))}
                    </div>
                    <span className="text-sm font-semibold text-noir font-poppins">{product.rating}</span>
                    <span className="text-xs text-noir/50 font-poppins">
                      · {product.reviewCount.toLocaleString("en-IN")} reviews
                    </span>
                  </div>

                  {/* Price */}
                  <div className="flex items-baseline gap-3 mt-4">
                    <span className="font-poppins text-3xl font-bold text-noir">{formatINR(product.price)}</span>
                    {product.mrp > product.price && (
                      <>
                        <span className="text-base text-noir/40 line-through font-poppins">{formatINR(product.mrp)}</span>
                        <span className="text-sm text-emerald-600 font-poppins font-semibold">
                          Save {formatINR(product.mrp - product.price)}
                        </span>
                      </>
                    )}
                  </div>
                  <p className="text-[11px] text-noir/50 font-poppins mt-1">
                    Inclusive of all taxes · EMI from {formatINR(Math.round(product.price / 3))}/mo
                  </p>

                  {/* Description */}
                  <p className="mt-4 text-sm text-noir/65 font-poppins leading-relaxed">
                    {product.description}
                  </p>

                  {/* Benefits */}
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    {product.benefits.map((b) => (
                      <div key={b} className="flex items-center gap-1.5 text-xs text-noir/70 font-poppins">
                        <Check className="size-3.5 text-emerald-600 shrink-0" strokeWidth={2} />
                        {b}
                      </div>
                    ))}
                  </div>

                  {/* Shades */}
                  <div className="mt-5">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs editorial-tracking-sm text-noir font-poppins font-semibold">
                        Shade: <span className="text-rosegold">{product.shades[shade].name}</span>
                      </span>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      {product.shades.map((s, i) => (
                        <button
                          key={s.name}
                          onClick={() => setShade(i)}
                          className={`size-9 rounded-full border-2 transition-all ${
                            shade === i
                              ? "ring-2 ring-rosegold ring-offset-2 border-white scale-110"
                              : "border-black/10 hover:scale-105"
                          }`}
                          style={{ backgroundColor: s.hex }}
                          aria-label={`Shade ${s.name}`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Stock */}
                  <div className="mt-4 flex items-center gap-2 text-xs font-poppins">
                    {product.stock < 20 ? (
                      <>
                        <span className="size-2 rounded-full bg-[#9B1B30] animate-pulse-soft" />
                        <span className="text-[#9B1B30] font-semibold">
                          Hurry! Only {product.stock} left in stock
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="size-2 rounded-full bg-emerald-500" />
                        <span className="text-emerald-600 font-semibold">In Stock</span>
                      </>
                    )}
                  </div>

                  {/* Qty + Actions */}
                  <div className="mt-5 flex items-center gap-3">
                    <div className="flex items-center border border-border rounded-full">
                      <button
                        onClick={() => setQty(Math.max(1, qty - 1))}
                        className="size-9 flex items-center justify-center text-noir hover:text-rosegold transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="size-3.5" strokeWidth={2} />
                      </button>
                      <span className="w-8 text-center text-sm font-semibold text-noir font-poppins">{qty}</span>
                      <button
                        onClick={() => setQty(qty + 1)}
                        className="size-9 flex items-center justify-center text-noir hover:text-rosegold transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus className="size-3.5" strokeWidth={2} />
                      </button>
                    </div>
                    <button
                      onClick={() => toggleWishlist(product.id)}
                      className={`size-11 rounded-full border flex items-center justify-center transition-all ${
                        isWishlisted
                          ? "bg-blush border-[#9B1B30] text-[#9B1B30]"
                          : "border-border text-noir hover:border-rosegold hover:text-rosegold"
                      }`}
                      aria-label="Add to wishlist"
                    >
                      <Heart className={`size-4 ${isWishlisted ? "fill-current" : ""}`} strokeWidth={1.5} />
                    </button>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <button
                      onClick={handleAdd}
                      className="bg-noir text-white hover:bg-rosegold transition-colors py-3.5 text-sm editorial-tracking-sm font-medium flex items-center justify-center gap-2 shimmer"
                    >
                      <ShoppingBag className="size-4" strokeWidth={1.5} />
                      Add to Bag
                    </button>
                    <button
                      onClick={handleAdd}
                      className="bg-rosegold text-white hover:bg-rosegold-dark transition-colors py-3.5 text-sm editorial-tracking-sm font-medium flex items-center justify-center gap-2"
                    >
                      <Zap className="size-4 fill-current" strokeWidth={1.5} />
                      Buy Now
                    </button>
                  </div>

                  {/* Trust badges */}
                  <div className="mt-5 pt-4 border-t border-border grid grid-cols-3 gap-2 text-center">
                    {[
                      { icon: Truck, label: "Free Shipping" },
                      { icon: RefreshCcw, label: "Easy Returns" },
                      { icon: ShieldCheck, label: "Authentic" },
                    ].map((t) => (
                      <div key={t.label} className="flex flex-col items-center gap-1.5">
                        <t.icon className="size-4 text-rosegold" strokeWidth={1.5} />
                        <span className="text-[10px] text-noir/60 font-poppins">{t.label}</span>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => setQuickView(null)}
                    className="mt-4 text-xs text-noir/60 hover:text-rosegold transition-colors font-poppins inline-flex items-center gap-1 self-start"
                  >
                    View Full Details
                    <ChevronRight className="size-3" strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
    </>
  );
}

export function QuickViewModal() {
  const { quickViewProduct } = useCart();

  return (
    <AnimatePresence>
      {quickViewProduct && (
        <QuickViewContent key={quickViewProduct.id} product={quickViewProduct} />
      )}
    </AnimatePresence>
  );
}

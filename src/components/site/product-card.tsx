"use client";

import { motion } from "framer-motion";
import { Heart, Eye, ShoppingBag, Star, Check } from "lucide-react";
import { useState } from "react";
import { useCart, formatINR } from "@/lib/store";
import type { Product } from "@/lib/data";
import { cn } from "@/lib/utils";

const badgeStyles: Record<string, string> = {
  NEW: "bg-noir text-white",
  BESTSELLER: "bg-rosegold text-white",
  "LIMITED EDITION": "bg-[#9B1B30] text-white",
  TRENDING: "bg-emerald-600 text-white",
};

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { addToCart, toggleWishlist, wishlist, setQuickView } = useCart();
  const [selectedShade, setSelectedShade] = useState(0);
  const [added, setAdded] = useState(false);
  const isWishlisted = wishlist.includes(product.id);
  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);

  const handleAdd = () => {
    addToCart(product, product.shades[selectedShade].name, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.07 }}
      className="group relative"
    >
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blush/60 via-cream to-rosegold/20 aspect-[4/5]">
        {/* Image */}
        <img
          src={product.image}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-105 group-hover:opacity-0"
        />
        <img
          src={product.hoverImage}
          alt={`${product.name} alternate view`}
          className="absolute inset-0 w-full h-full object-cover opacity-0 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.badge && (
            <span className={cn(
              "text-[9px] sm:text-[10px] editorial-tracking-sm font-bold px-2.5 py-1 rounded-full",
              badgeStyles[product.badge]
            )}>
              {product.badge}
            </span>
          )}
          {discount > 0 && (
            <span className="bg-white text-noir text-[9px] sm:text-[10px] editorial-tracking-sm font-bold px-2.5 py-1 rounded-full">
              -{discount}%
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          onClick={() => toggleWishlist(product.id)}
          className="absolute top-3 right-3 size-9 rounded-full glass flex items-center justify-center transition-all duration-300 hover:bg-white"
          aria-label="Add to wishlist"
        >
          <Heart
            className={cn(
              "size-4 transition-all",
              isWishlisted ? "fill-[#9B1B30] text-[#9B1B30]" : "text-noir"
            )}
            strokeWidth={1.5}
          />
        </button>

        {/* Hover actions */}
        <div className="absolute inset-x-3 bottom-3 flex gap-2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <button
            onClick={handleAdd}
            className="flex-1 bg-noir text-white py-2.5 text-[11px] editorial-tracking-sm hover:bg-rosegold transition-colors flex items-center justify-center gap-1.5"
          >
            {added ? (
              <>
                <Check className="size-3.5" strokeWidth={2} /> Added
              </>
            ) : (
              <>
                <ShoppingBag className="size-3.5" strokeWidth={1.5} /> Add
              </>
            )}
          </button>
          <button
            onClick={() => setQuickView(product)}
            className="size-9 bg-white text-noir hover:bg-rosegold hover:text-white transition-colors flex items-center justify-center"
            aria-label="Quick view"
          >
            <Eye className="size-4" strokeWidth={1.5} />
          </button>
        </div>

        {/* Stock indicator */}
        {product.stock < 20 && (
          <div className="absolute top-1/2 -translate-y-1/2 right-3 hidden sm:block">
            <div className="bg-[#9B1B30]/90 backdrop-blur text-white text-[9px] editorial-tracking-sm px-2 py-1 rounded-full rotate-90 origin-right translate-x-2">
              Only {product.stock} left
            </div>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="pt-3.5 px-1">
        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-1">
          <div className="flex items-center gap-0.5">
            <Star className="size-3 fill-rosegold text-rosegold" />
            <span className="text-[11px] font-semibold text-noir font-poppins">{product.rating}</span>
          </div>
          <span className="text-[11px] text-noir/40 font-poppins">({product.reviewCount.toLocaleString("en-IN")})</span>
        </div>

        <h3 className="font-serif-display text-base sm:text-lg font-semibold text-noir leading-tight line-clamp-1">
          {product.name}
        </h3>
        <p className="text-[11px] text-noir/50 font-poppins mt-0.5">{product.category}</p>

        {/* Shades */}
        <div className="flex items-center gap-1.5 mt-2.5">
          {product.shades.slice(0, 5).map((s, i) => (
            <button
              key={s.name}
              onClick={() => setSelectedShade(i)}
              className={cn(
                "size-3.5 rounded-full border transition-all",
                selectedShade === i
                  ? "ring-2 ring-rosegold ring-offset-1 border-white scale-110"
                  : "border-black/10 hover:scale-110"
              )}
              style={{ backgroundColor: s.hex }}
              aria-label={`Shade ${s.name}`}
            />
          ))}
          {product.shades.length > 5 && (
            <span className="text-[10px] text-noir/40 font-poppins ml-0.5">
              +{product.shades.length - 5}
            </span>
          )}
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2 mt-2.5">
          <span className="font-poppins text-base font-semibold text-noir">
            {formatINR(product.price)}
          </span>
          {product.mrp > product.price && (
            <span className="text-xs text-noir/40 line-through font-poppins">
              {formatINR(product.mrp)}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  X, Plus, Minus, ShoppingBag, Trash2, Tag, Gift, ArrowRight, Truck,
} from "lucide-react";
import { useState } from "react";
import { useCart, formatINR } from "@/lib/store";

export function CartDrawer() {
  const {
    isCartOpen, setCartOpen, items, removeFromCart, updateQuantity,
    subtotal, count,
  } = useCart();
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [giftWrap, setGiftWrap] = useState(false);

  const sub = subtotal();
  const discount = couponApplied ? Math.round(sub * 0.1) : 0;
  const giftWrapFee = giftWrap ? 99 : 0;
  const shipping = sub > 999 || sub === 0 ? 0 : 99;
  const tax = Math.round((sub - discount) * 0.05);
  const total = sub - discount + giftWrapFee + shipping + tax;

  const freeShipThreshold = 999;
  const remaining = Math.max(0, freeShipThreshold - sub);
  const progress = Math.min(100, (sub / freeShipThreshold) * 100);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-noir/50 backdrop-blur-sm"
            onClick={() => setCartOpen(false)}
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 260 }}
            className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-white shadow-lux-lg flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-border">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="size-5 text-noir" strokeWidth={1.5} />
                <h2 className="font-serif-display text-xl font-semibold text-noir">
                  Your Bag {count() > 0 && <span className="text-rosegold">({count()})</span>}
                </h2>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="p-2 text-noir hover:text-rosegold transition-colors"
                aria-label="Close cart"
              >
                <X className="size-5" strokeWidth={1.5} />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-10">
                <div className="size-20 rounded-full bg-blush flex items-center justify-center mb-5">
                  <ShoppingBag className="size-8 text-rosegold" strokeWidth={1.2} />
                </div>
                <h3 className="font-serif-display text-2xl font-semibold text-noir">
                  Your bag is empty
                </h3>
                <p className="mt-2 text-sm text-noir/55 font-poppins max-w-xs">
                  Looks like you haven&apos;t added anything yet. Let&apos;s fix that.
                </p>
                <button
                  onClick={() => setCartOpen(false)}
                  className="mt-6 bg-noir text-white hover:bg-rosegold transition-colors px-7 py-3 text-sm editorial-tracking-sm shimmer"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              <>
                {/* Free shipping progress */}
                <div className="px-5 py-3 bg-blush/40 border-b border-border">
                  <div className="flex items-center gap-2 text-[11px] text-noir/70 font-poppins mb-2">
                    <Truck className="size-3.5 text-rosegold" strokeWidth={1.5} />
                    {remaining > 0 ? (
                      <span>
                        Add <span className="font-semibold text-noir">{formatINR(remaining)}</span> more for FREE shipping
                      </span>
                    ) : (
                      <span className="text-emerald-600 font-semibold">✓ You&apos;ve unlocked FREE shipping!</span>
                    )}
                  </div>
                  <div className="h-1.5 bg-white rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-rosegold to-rosegold-dark"
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </div>

                {/* Items */}
                <div className="flex-1 overflow-y-auto lux-scroll px-5 py-4">
                  <div className="space-y-4">
                    {items.map((item) => (
                      <motion.div
                        key={`${item.id}-${item.shade}`}
                        layout
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="flex gap-3.5"
                      >
                        <div className="size-20 shrink-0 rounded-xl overflow-hidden bg-blush/30">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="text-sm font-semibold text-noir font-poppins leading-tight">
                              {item.product.name}
                            </h4>
                            <button
                              onClick={() => removeFromCart(item.id, item.shade)}
                              className="text-noir/40 hover:text-[#9B1B30] transition-colors"
                              aria-label="Remove item"
                            >
                              <Trash2 className="size-3.5" strokeWidth={1.5} />
                            </button>
                          </div>
                          <p className="text-[11px] text-noir/50 font-poppins mt-0.5">
                            Shade: {item.shade}
                          </p>
                          <div className="flex items-center justify-between mt-2.5">
                            <div className="flex items-center border border-border rounded-full">
                              <button
                                onClick={() => updateQuantity(item.id, item.shade, item.quantity - 1)}
                                className="size-7 flex items-center justify-center text-noir hover:text-rosegold transition-colors"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="size-3" strokeWidth={2} />
                              </button>
                              <span className="w-7 text-center text-xs font-semibold text-noir font-poppins">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.id, item.shade, item.quantity + 1)}
                                className="size-7 flex items-center justify-center text-noir hover:text-rosegold transition-colors"
                                aria-label="Increase quantity"
                              >
                                <Plus className="size-3" strokeWidth={2} />
                              </button>
                            </div>
                            <div className="text-right">
                              <div className="text-sm font-semibold text-noir font-poppins">
                                {formatINR(item.product.price * item.quantity)}
                              </div>
                              {item.product.mrp > item.product.price && (
                                <div className="text-[11px] text-noir/40 line-through font-poppins">
                                  {formatINR(item.product.mrp * item.quantity)}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Gift wrap */}
                  <button
                    onClick={() => setGiftWrap(!giftWrap)}
                    className={`mt-5 w-full flex items-center gap-3 p-3 rounded-xl border transition-all ${
                      giftWrap
                        ? "border-rosegold bg-blush/40"
                        : "border-border bg-white hover:border-rosegold/40"
                    }`}
                  >
                    <div className={`size-9 rounded-full flex items-center justify-center ${giftWrap ? "bg-rosegold" : "bg-blush"}`}>
                      <Gift className={`size-4 ${giftWrap ? "text-white" : "text-rosegold"}`} strokeWidth={1.5} />
                    </div>
                    <div className="flex-1 text-left">
                      <div className="text-sm font-semibold text-noir font-poppins">Luxury Gift Wrapping</div>
                      <div className="text-[11px] text-noir/55 font-poppins">Premium box + ribbon + note</div>
                    </div>
                    <div className="text-sm font-semibold text-noir font-poppins">₹99</div>
                  </button>

                  {/* Coupon */}
                  <div className="mt-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Tag className="size-3.5 text-rosegold" strokeWidth={1.5} />
                      <span className="text-xs editorial-tracking-sm text-noir/70 font-poppins font-semibold">
                        Apply Coupon
                      </span>
                    </div>
                    {couponApplied ? (
                      <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 rounded-xl p-3">
                        <div>
                          <div className="text-xs font-semibold text-emerald-700 font-poppins">LUXE10 applied</div>
                          <div className="text-[11px] text-emerald-600 font-poppins">10% off — You saved {formatINR(discount)}</div>
                        </div>
                        <button
                          onClick={() => { setCouponApplied(false); setCoupon(""); }}
                          className="text-emerald-700 hover:text-emerald-900"
                          aria-label="Remove coupon"
                        >
                          <X className="size-4" strokeWidth={1.5} />
                        </button>
                      </div>
                    ) : (
                      <div className="flex gap-2">
                        <input
                          value={coupon}
                          onChange={(e) => setCoupon(e.target.value.toUpperCase())}
                          placeholder="Enter code (try LUXE10)"
                          className="flex-1 bg-white border border-border rounded-xl px-3 py-2.5 text-sm text-noir placeholder:text-noir/40 font-poppins focus:outline-none focus:border-rosegold transition-colors"
                        />
                        <button
                          onClick={() => coupon && setCouponApplied(true)}
                          className="bg-noir text-white hover:bg-rosegold transition-colors px-4 rounded-xl text-xs editorial-tracking-sm font-medium"
                        >
                          Apply
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Summary + Checkout */}
                <div className="border-t border-border p-5 bg-white">
                  <div className="space-y-1.5 mb-4">
                    <div className="flex justify-between text-sm text-noir/70 font-poppins">
                      <span>Subtotal</span>
                      <span>{formatINR(sub)}</span>
                    </div>
                    {discount > 0 && (
                      <div className="flex justify-between text-sm text-emerald-600 font-poppins">
                        <span>Discount (10%)</span>
                        <span>-{formatINR(discount)}</span>
                      </div>
                    )}
                    {giftWrapFee > 0 && (
                      <div className="flex justify-between text-sm text-noir/70 font-poppins">
                        <span>Gift Wrapping</span>
                        <span>{formatINR(giftWrapFee)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-sm text-noir/70 font-poppins">
                      <span>Shipping</span>
                      <span>{shipping === 0 ? "FREE" : formatINR(shipping)}</span>
                    </div>
                    <div className="flex justify-between text-sm text-noir/70 font-poppins">
                      <span>Tax (5% GST)</span>
                      <span>{formatINR(tax)}</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-baseline pt-3 border-t border-border">
                    <span className="font-serif-display text-lg font-semibold text-noir">Total</span>
                    <span className="font-poppins text-2xl font-bold text-noir">{formatINR(total)}</span>
                  </div>

                  <button className="group mt-4 w-full bg-noir text-white hover:bg-rosegold transition-colors py-4 text-sm editorial-tracking-sm font-medium flex items-center justify-center gap-2 shimmer">
                    Secure Checkout
                    <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" strokeWidth={1.5} />
                  </button>
                  <p className="mt-3 text-center text-[11px] text-noir/50 font-poppins">
                    🔒 256-bit SSL encrypted · UPI, Cards, COD available
                  </p>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ShoppingBag, Heart, User, Menu, X } from "lucide-react";
import { useCart } from "@/lib/store";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "New In", href: "#new-arrivals" },
  { label: "Lips", href: "#categories" },
  { label: "Face", href: "#categories" },
  { label: "Eyes", href: "#categories" },
  { label: "Bestsellers", href: "#best-sellers" },
  { label: "Collections", href: "#collections" },
  { label: "Journal", href: "#blog" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { setSearchOpen, setCartOpen, count, wishlist } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const cartCount = count();
  const wishCount = wishlist.length;

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={cn(
          "sticky top-0 z-40 w-full transition-all duration-300",
          scrolled
            ? "glass shadow-lux py-2.5"
            : "bg-white/0 py-4"
        )}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            {/* Mobile menu */}
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 -ml-2 text-noir"
              aria-label="Open menu"
            >
              <Menu className="size-5" strokeWidth={1.5} />
            </button>

            {/* Logo */}
            <a href="#top" className="flex items-center gap-2 group">
              <span className="font-serif-display text-2xl sm:text-3xl font-bold tracking-tight text-noir">
                LUXÉ
              </span>
              <span className="hidden sm:block text-rosegold text-[10px] editorial-tracking font-poppins font-medium translate-y-0.5">
                Beauty
              </span>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  className="relative text-[13px] font-poppins font-medium text-noir/80 hover:text-noir transition-colors group"
                >
                  {l.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-rosegold transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-1 sm:gap-2">
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2.5 text-noir hover:text-rosegold transition-colors"
                aria-label="Search"
              >
                <Search className="size-[18px]" strokeWidth={1.5} />
              </button>

              <button
                className="hidden sm:flex p-2.5 text-noir hover:text-rosegold transition-colors relative"
                aria-label="Wishlist"
              >
                <Heart className="size-[18px]" strokeWidth={1.5} />
                {wishCount > 0 && (
                  <span className="absolute top-1 right-1 bg-rosegold text-white text-[9px] font-bold size-3.5 rounded-full flex items-center justify-center">
                    {wishCount}
                  </span>
                )}
              </button>

              <button
                className="hidden sm:flex p-2.5 text-noir hover:text-rosegold transition-colors"
                aria-label="Account"
              >
                <User className="size-[18px]" strokeWidth={1.5} />
              </button>

              <button
                onClick={() => setCartOpen(true)}
                className="p-2.5 text-noir hover:text-rosegold transition-colors relative"
                aria-label="Cart"
              >
                <ShoppingBag className="size-[18px]" strokeWidth={1.5} />
                {cartCount > 0 && (
                  <span className="absolute top-0.5 right-0.5 bg-noir text-white text-[9px] font-bold min-w-4 h-4 px-1 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-noir/40 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 240 }}
              className="fixed inset-y-0 left-0 z-50 w-[85%] max-w-sm bg-white shadow-lux-lg lg:hidden flex flex-col"
            >
              <div className="flex items-center justify-between p-6 border-b border-border">
                <span className="font-serif-display text-2xl font-bold text-noir">LUXÉ</span>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-2 text-noir hover:text-rosegold transition-colors"
                  aria-label="Close menu"
                >
                  <X className="size-5" strokeWidth={1.5} />
                </button>
              </div>
              <nav className="flex flex-col p-6 gap-1">
                {navLinks.map((l, i) => (
                  <motion.a
                    key={l.label}
                    href={l.href}
                    onClick={() => setMobileOpen(false)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="py-3 text-lg font-poppins text-noir border-b border-border/60 hover:text-rosegold transition-colors"
                  >
                    {l.label}
                  </motion.a>
                ))}
              </nav>
              <div className="mt-auto p-6 bg-blush/40">
                <p className="text-xs editorial-tracking text-rosegold-dark mb-2">LUXÉ Rewards</p>
                <p className="text-sm text-noir/70 font-poppins">
                  Sign in to earn points on every order and unlock exclusive perks.
                </p>
                <button className="mt-4 w-full bg-noir text-white py-3 text-sm editorial-tracking-sm hover:bg-rosegold transition-colors">
                  Sign In
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

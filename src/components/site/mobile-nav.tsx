"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { Home, Search, ShoppingBag, Heart, User } from "lucide-react";
import { useCart } from "@/lib/store";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-rosegold via-rosegold-dark to-rosegold z-50 origin-left"
    />
  );
}

export function MobileNav() {
  const { setSearchOpen, setCartOpen, count } = useCart();
  const cartCount = count();

  const items = [
    { icon: Home, label: "Home", action: () => window.scrollTo({ top: 0, behavior: "smooth" }) },
    { icon: Search, label: "Search", action: () => setSearchOpen(true) },
    { icon: ShoppingBag, label: "Cart", action: () => setCartOpen(true), badge: cartCount },
    { icon: Heart, label: "Wish", action: () => {} },
    { icon: User, label: "Account", action: () => {} },
  ];

  return (
    <motion.nav
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ delay: 0.5, type: "spring", damping: 24, stiffness: 200 }}
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 glass border-t border-white/30 px-2 py-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))]"
    >
      <div className="flex items-center justify-around">
        {items.map((it) => (
          <button
            key={it.label}
            onClick={it.action}
            className="relative flex flex-col items-center gap-0.5 px-3 py-1.5 text-noir/70 active:text-rosegold transition-colors"
            aria-label={it.label}
          >
            <it.icon className="size-5" strokeWidth={1.5} />
            <span className="text-[9px] font-poppins font-medium">{it.label}</span>
            {it.badge && it.badge > 0 ? (
              <span className="absolute top-0 right-1.5 bg-rosegold text-white text-[8px] font-bold min-w-3.5 h-3.5 px-1 rounded-full flex items-center justify-center">
                {it.badge}
              </span>
            ) : null}
          </button>
        ))}
      </div>
    </motion.nav>
  );
}

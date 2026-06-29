"use client";

import { motion } from "framer-motion";
import { Sparkles, Truck, ShieldCheck } from "lucide-react";

const announcements = [
  { icon: Truck, text: "Complimentary shipping on orders over ₹999" },
  { icon: Sparkles, text: "New Season 2026 — Discover the Velvet Matte Collection" },
  { icon: ShieldCheck, text: "100% Authentic • Cruelty-Free • Dermatologist Tested" },
];

export function AnnouncementBar() {
  return (
    <div className="bg-noir text-white text-[11px] sm:text-xs overflow-hidden">
      <div className="relative flex">
        <motion.div
          className="flex shrink-0 items-center gap-12 py-2.5 pr-12"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        >
          {[...announcements, ...announcements, ...announcements, ...announcements].map(
            (a, i) => (
              <div key={i} className="flex items-center gap-2 editorial-tracking-sm whitespace-nowrap">
                <a.icon className="size-3.5 text-rosegold" strokeWidth={1.5} />
                <span className="text-white/85">{a.text}</span>
                <span className="text-rosegold/60 ml-8">✦</span>
              </div>
            )
          )}
        </motion.div>
      </div>
    </div>
  );
}

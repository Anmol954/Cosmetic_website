"use client";

import { motion } from "framer-motion";
import {
  Rabbit, ShieldCheck, Leaf, Clock, MapPin, Sparkles,
  Truck, RefreshCcw, Lock,
} from "lucide-react";
import { whyChooseUs } from "@/lib/data";

const iconMap: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  Rabbit, ShieldCheck, Leaf, Clock, MapPin, Sparkles, Truck, RefreshCcw, Lock,
};

export function WhyChooseUs() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 lg:mb-20"
        >
          <span className="text-xs editorial-tracking text-rosegold font-poppins font-medium">
            The LUXÉ Promise
          </span>
          <h2 className="mt-3 font-serif-display text-4xl sm:text-5xl lg:text-6xl font-bold text-noir">
            Why Choose <span className="italic font-cormorant font-medium">Us</span>
          </h2>
          <p className="mt-4 text-noir/60 font-poppins max-w-xl mx-auto">
            Every LUXÉ product is crafted with intention — from clean ingredients
            to luxury packaging, we obsess over every detail so you don&apos;t have to.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4 sm:gap-6">
          {whyChooseUs.map((item, i) => {
            const Icon = iconMap[item.icon] ?? Sparkles;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                className="group relative bg-cream hover:bg-blush/40 transition-colors rounded-2xl p-6 sm:p-8 border border-transparent hover:border-rosegold/20"
              >
                <div className="size-12 sm:size-14 rounded-full bg-white group-hover:bg-rosegold transition-colors flex items-center justify-center mb-5 shadow-lux">
                  <Icon className="size-5 sm:size-6 text-rosegold group-hover:text-white transition-colors" strokeWidth={1.3} />
                </div>
                <h3 className="font-serif-display text-lg sm:text-xl font-semibold text-noir">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-noir/60 font-poppins leading-relaxed">
                  {item.desc}
                </p>
                <div className="absolute top-6 right-6 text-[10px] editorial-tracking text-rosegold/40 font-poppins font-medium">
                  0{i + 1}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

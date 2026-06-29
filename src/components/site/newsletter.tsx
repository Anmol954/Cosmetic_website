"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Mail, Send, Check, Gift } from "lucide-react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <section className="py-20 lg:py-28 bg-noir text-white relative overflow-hidden">
      {/* Decorative */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-20 w-[480px] h-[480px] rounded-full bg-rosegold/15 blur-[140px]" />
        <div className="absolute -bottom-40 -right-20 w-[480px] h-[480px] rounded-full bg-[#9B1B30]/20 blur-[140px]" />
      </div>

      {/* Decorative pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/15 rounded-full px-4 py-1.5 mb-6"
          >
            <Gift className="size-3.5 text-rosegold" strokeWidth={1.5} />
            <span className="text-[11px] editorial-tracking-sm font-poppins">LUXÉ Inner Circle</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight"
          >
            Get Exclusive <span className="italic font-cormorant font-medium text-gradient-gold">Beauty Deals</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-white/65 font-poppins max-w-xl mx-auto"
          >
            Join 50,000+ beauty insiders for early access to launches, exclusive
            offers, and a complimentary <span className="text-rosegold">₹200 off</span> your first order.
          </motion.p>

          <motion.form
            onSubmit={handleSubscribe}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
          >
            <div className="relative flex-1">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-white/40" strokeWidth={1.5} />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full bg-white/10 backdrop-blur border border-white/15 rounded-full pl-11 pr-5 py-3.5 text-sm text-white placeholder:text-white/40 font-poppins focus:outline-none focus:border-rosegold focus:bg-white/15 transition-all"
              />
            </div>
            <button
              type="submit"
              className="group shimmer bg-white text-noir hover:bg-rosegold hover:text-white transition-colors px-7 py-3.5 rounded-full text-sm editorial-tracking-sm font-medium flex items-center justify-center gap-2 whitespace-nowrap"
            >
              {subscribed ? (
                <>
                  <Check className="size-4" strokeWidth={2} /> Subscribed
                </>
              ) : (
                <>
                  Subscribe
                  <Send className="size-3.5 group-hover:translate-x-0.5 transition-transform" strokeWidth={1.5} />
                </>
              )}
            </button>
          </motion.form>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-4 text-[11px] text-white/40 font-poppins"
          >
            By subscribing, you agree to our Privacy Policy. Unsubscribe anytime.
          </motion.p>
        </div>
      </div>
    </section>
  );
}

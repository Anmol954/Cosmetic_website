"use client";

import { motion } from "framer-motion";
import {
  Instagram, Facebook, Youtube, Twitter, Mail, Phone, MapPin,
  ShieldCheck, Truck, RefreshCcw, CreditCard,
} from "lucide-react";

const footerLinks = {
  Company: ["About LUXÉ", "Our Story", "Careers", "Press & Media", "Sustainability", "Investor Relations"],
  Shop: ["New Arrivals", "Bestsellers", "Lipsticks", "Foundations", "Eyeshadow", "Skincare", "Brushes", "Gift Cards"],
  Help: ["Contact Us", "FAQs", "Track Order", "Shipping Info", "Returns & Exchanges", "Size Guide", "Beauty Quiz"],
  Account: ["My Account", "My Orders", "Wishlist", "LUXÉ Rewards", "Beauty Profile", "Addresses", "Notifications"],
  Policies: ["Privacy Policy", "Terms of Service", "Refund Policy", "Cookie Policy", "Accessibility", "Promo Terms"],
};

const trustBadges = [
  { icon: Truck, label: "Free Shipping", sub: "Over ₹999" },
  { icon: RefreshCcw, label: "Easy Returns", sub: "7-day return" },
  { icon: ShieldCheck, label: "Secure Payment", sub: "256-bit SSL" },
  { icon: CreditCard, label: "COD Available", sub: "All India" },
];

const paymentMethods = ["UPI", "Visa", "Mastercard", "RuPay", "Amex", "PayPal", "Razorpay"];

const socials = [
  { icon: Instagram, label: "Instagram" },
  { icon: Facebook, label: "Facebook" },
  { icon: Youtube, label: "YouTube" },
  { icon: Twitter, label: "Twitter" },
];

export function Footer() {
  return (
    <footer className="bg-noir text-white">
      {/* Trust bar */}
      <div className="border-b border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {trustBadges.map((b, i) => (
              <motion.div
                key={b.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="flex items-center gap-3 justify-center lg:justify-start"
              >
                <div className="size-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <b.icon className="size-5 text-rosegold" strokeWidth={1.3} />
                </div>
                <div>
                  <div className="text-sm font-poppins font-semibold">{b.label}</div>
                  <div className="text-[11px] text-white/50 font-poppins">{b.sub}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand block */}
          <div className="lg:col-span-3">
            <div className="flex items-center gap-2 mb-5">
              <span className="font-serif-display text-3xl font-bold">LUXÉ</span>
              <span className="text-rosegold text-[10px] editorial-tracking font-poppins font-medium translate-y-1">
                Beauty
              </span>
            </div>
            <p className="text-sm text-white/55 font-poppins leading-relaxed max-w-xs">
              Premium luxury makeup crafted to make every look unforgettable.
              Cruelty-free, dermatologist-tested, made with love in India.
            </p>

            {/* Contact */}
            <div className="mt-6 space-y-2.5">
              <a href="tel:+918001234567" className="flex items-center gap-2.5 text-sm text-white/65 hover:text-rosegold transition-colors font-poppins">
                <Phone className="size-3.5 text-rosegold" strokeWidth={1.5} />
                +91 800 123 4567
              </a>
              <a href="mailto:care@luxe.beauty" className="flex items-center gap-2.5 text-sm text-white/65 hover:text-rosegold transition-colors font-poppins">
                <Mail className="size-3.5 text-rosegold" strokeWidth={1.5} />
                care@luxe.beauty
              </a>
              <div className="flex items-start gap-2.5 text-sm text-white/65 font-poppins">
                <MapPin className="size-3.5 text-rosegold shrink-0 mt-0.5" strokeWidth={1.5} />
                LUXÉ Beauty HQ, Bandra West, Mumbai 400050, India
              </div>
            </div>

            {/* Socials */}
            <div className="mt-6 flex gap-2.5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href="#top"
                  aria-label={s.label}
                  className="size-10 rounded-full border border-white/15 hover:bg-rosegold hover:border-rosegold transition-all flex items-center justify-center"
                >
                  <s.icon className="size-4" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
            {Object.entries(footerLinks).map(([heading, links]) => (
              <div key={heading}>
                <h4 className="text-xs editorial-tracking-sm text-rosegold font-poppins font-semibold mb-4">
                  {heading}
                </h4>
                <ul className="space-y-2.5">
                  {links.map((l) => (
                    <li key={l}>
                      <a
                        href="#top"
                        className="text-sm text-white/60 hover:text-white transition-colors font-poppins"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-5">
            <p className="text-xs text-white/45 font-poppins text-center lg:text-left">
              © 2026 LUXÉ Beauty Pvt. Ltd. All rights reserved. Made with love in India. ✦
            </p>

            <div className="flex items-center gap-2 flex-wrap justify-center">
              {paymentMethods.map((p) => (
                <span
                  key={p}
                  className="text-[10px] font-poppins font-semibold text-white/55 bg-white/5 border border-white/10 rounded-md px-2.5 py-1.5"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

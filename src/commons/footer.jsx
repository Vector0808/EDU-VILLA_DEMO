import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  ArrowRight,
  Truck,
  ShieldCheck,
  RotateCcw,
  Instagram,
  Youtube,
  Facebook,
  Twitter,
} from "lucide-react";

const Footer = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    setEmail("");
  };

  return (
    <footer className="w-full bg-[#f5ece0] text-[#2c2824] border-t border-[#dad2c5]/80 relative overflow-hidden transition-colors">
      {/* Decorative Organic Background Accents matching aesthetic */}
      <div className="absolute -top-16 -left-16 w-48 h-48 rounded-full bg-[#e9dfcf]/50 blur-2xl pointer-events-none" />
      <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-[#e4dac8]/40 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 right-10 w-56 h-56 rounded-full bg-[#ded4c1]/40 blur-2xl pointer-events-none" />

      {/* Main Footer Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6 items-start">
          {/* Brand & Socials Column */}
          <div className="lg:col-span-3 pr-0 lg:pr-4 flex flex-col justify-between h-full">
            <div>
              {/* Brand Header */}
              <Link to="/" className="inline-flex items-center gap-2.5 group">
                <svg
                  viewBox="0 0 48 48"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-7 h-7 sm:w-8 sm:h-8 text-[#1e1c19] stroke-current transition-transform duration-200 group-hover:scale-105"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M14 34C14 34 13 22 28 12C28 12 36 22 33 32C31 41 19 41 14 34Z" />
                  <path d="M14 34C20 28 26 21 28 12" />
                </svg>
                <span className="font-serif tracking-wider text-xl sm:text-2xl font-medium text-[#1e1c19]">
                  AYESHA JEWELS
                </span>
              </Link>

              <p className="mt-3.5 text-sm text-[#6d6964] leading-relaxed max-w-xs">
                Your destination for quality fashion, accessories and more.
              </p>
            </div>

            {/* Social Media Links (No GitHub) */}
            <div className="flex items-center gap-2.5 mt-6">
              {[
                { icon: Instagram, href: "#instagram", label: "Instagram" },
                { icon: Youtube, href: "#youtube", label: "YouTube" },
                { icon: Facebook, href: "#facebook", label: "Facebook" },
                { icon: Twitter, href: "#twitter", label: "Twitter" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-8 h-8 rounded-full bg-[#5d7275] hover:bg-[#4a5e61] text-white flex items-center justify-center transition-all duration-200 hover:scale-105 shadow-2xs"
                >
                  <social.icon className="w-4 h-4" strokeWidth={1.75} />
                </a>
              ))}
            </div>
          </div>

          {/* Vertical Divider 1 */}
          <div className="hidden lg:flex lg:col-span-1 justify-center">
            <span className="w-px h-36 bg-[#dad2c5]/70" />
          </div>

          {/* Navigation Links Columns */}
          <div className="lg:col-span-4 grid grid-cols-3 gap-4 sm:gap-6">
            {/* Shop Links */}
            <div>
              <h3 className="font-serif font-medium text-base text-[#1e1c19] mb-3.5">
                Shop
              </h3>
              <ul className="space-y-2.5 text-sm text-[#5a554e]">
                <li>
                  <Link
                    to="/shop?filter=new"
                    className="hover:text-[#5d7275] transition-colors"
                  >
                    New Arrivals
                  </Link>
                </li>
                <li>
                  <Link
                    to="/shop?filter=bestsellers"
                    className="hover:text-[#5d7275] transition-colors"
                  >
                    Best Sellers
                  </Link>
                </li>
                <li>
                  <Link
                    to="/collections"
                    className="hover:text-[#5d7275] transition-colors"
                  >
                    Collections
                  </Link>
                </li>
                <li>
                  <Link
                    to="/deals"
                    className="hover:text-[#5d7275] transition-colors"
                  >
                    Offers & Deals
                  </Link>
                </li>
              </ul>
            </div>

            {/* Customer Care Links */}
            <div>
              <h3 className="font-serif font-medium text-base text-[#1e1c19] mb-3.5">
                Customer Care
              </h3>
              <ul className="space-y-2.5 text-sm text-[#5a554e]">
                <li>
                  <Link
                    to="/support"
                    className="hover:text-[#5d7275] transition-colors"
                  >
                    Help & Support
                  </Link>
                </li>
                <li>
                  <Link
                    to="/track-order"
                    className="hover:text-[#5d7275] transition-colors"
                  >
                    Track Your Order
                  </Link>
                </li>
                <li>
                  <Link
                    to="/returns"
                    className="hover:text-[#5d7275] transition-colors"
                  >
                    Returns & Refunds
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="hover:text-[#5d7275] transition-colors"
                  >
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company Links */}
            <div>
              <h3 className="font-serif font-medium text-base text-[#1e1c19] mb-3.5">
                Company
              </h3>
              <ul className="space-y-2.5 text-sm text-[#5a554e]">
                <li>
                  <Link
                    to="/about"
                    className="hover:text-[#5d7275] transition-colors"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    to="/careers"
                    className="hover:text-[#5d7275] transition-colors"
                  >
                    Careers
                  </Link>
                </li>
                <li>
                  <Link
                    to="/privacy"
                    className="hover:text-[#5d7275] transition-colors"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    to="/terms"
                    className="hover:text-[#5d7275] transition-colors"
                  >
                    Terms & Conditions
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Vertical Divider 2 */}
          <div className="hidden lg:flex lg:col-span-1 justify-center">
            <span className="w-px h-36 bg-[#dad2c5]/70" />
          </div>

          {/* Newsletter Column: Stay in the Loop */}
          <div className="lg:col-span-3">
            <h3 className="font-serif font-medium text-base sm:text-lg text-[#1e1c19] mb-2">
              Stay in the Loop
            </h3>
            <p className="text-sm text-[#6d6964] leading-relaxed mb-4">
              Get the latest updates, offers and exclusive deals.
            </p>

            {/* Newsletter Input */}
            <form onSubmit={handleSubscribe} className="relative w-full max-w-sm">
              <div className="flex items-center w-full h-11 sm:h-12 bg-transparent border border-[#dad2c5] rounded-xl px-2 transition-all focus-within:border-[#5d7275] focus-within:ring-1 focus-within:ring-[#5d7275] hover:border-[#c9bfb1]">
                <Mail
                  className="w-4.5 h-4.5 text-[#7a736a] ml-2 shrink-0 pointer-events-none"
                  strokeWidth={1.5}
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full bg-transparent px-3 text-sm text-[#2c2824] placeholder:text-[#7a736a] outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="w-8 h-8 sm:w-9 sm:h-9 bg-[#5d7275] hover:bg-[#4a5e61] text-white rounded-lg flex items-center justify-center transition-colors shrink-0 cursor-pointer shadow-xs"
                >
                  <ArrowRight className="w-4 h-4" strokeWidth={2} />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar: Copyright & Trust Badges */}
      <div className="relative border-t border-[#dad2c5]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[#7a736a]">
          {/* Copyright */}
          <div>
            © 2026 AYESHA JEWELS. All rights reserved.
          </div>

          {/* Trust Badges */}
          <div className="flex items-center gap-3 sm:gap-4 text-[#2c2824] flex-wrap justify-center">
            <div className="flex items-center gap-1.5">
              <Truck className="w-4.5 h-4.5 text-[#5d7275]" strokeWidth={1.5} />
              <span>Fast Delivery</span>
            </div>
            <span className="text-[#dad2c5]">|</span>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4.5 h-4.5 text-[#5d7275]" strokeWidth={1.5} />
              <span>Secure Payment</span>
            </div>
            <span className="text-[#dad2c5]">|</span>
            <div className="flex items-center gap-1.5">
              <RotateCcw className="w-4.5 h-4.5 text-[#5d7275]" strokeWidth={1.5} />
              <span>Easy Returns</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;


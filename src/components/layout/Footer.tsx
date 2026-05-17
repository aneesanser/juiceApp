"use client";

import Link from "next/link";
import { Droplet, ArrowRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-white via-lime-50 to-emerald-50 pt-20 pb-12 border-t border-emerald-100 overflow-hidden relative">
      {/* Juicy Background Blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-lime-400/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[28rem] h-[28rem] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/3 w-80 h-80 bg-orange-400/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2 group w-fit">
              <div className="bg-gradient-to-br from-lime-400 to-emerald-500 p-3 rounded-2xl group-hover:scale-110 transition-transform shadow-md">
                <Droplet className="w-7 h-7 text-white" />
              </div>
              <span className="font-bold text-3xl tracking-tighter text-emerald-950">Juice Cool</span>
            </Link>

            <p className="text-emerald-700/80 max-w-sm leading-relaxed">
              Cold-pressed organic juices crafted for energy, wellness, and pure taste.
              Delivered fresh daily to your doorstep.
            </p>

            <div className="flex items-center gap-4">
              <a href="#" className="w-11 h-11 rounded-2xl bg-white flex items-center justify-center text-emerald-700 hover:bg-emerald-600 hover:text-white transition-all shadow-sm hover:scale-110">
                IG
              </a>
              <a href="#" className="w-11 h-11 rounded-2xl bg-white flex items-center justify-center text-emerald-700 hover:bg-emerald-600 hover:text-white transition-all shadow-sm hover:scale-110">
                X
              </a>
              <a href="#" className="w-11 h-11 rounded-2xl bg-white flex items-center justify-center text-emerald-700 hover:bg-emerald-600 hover:text-white transition-all shadow-sm hover:scale-110">
                FB
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="font-semibold text-xl text-emerald-950 mb-6">Shop</h3>
            <ul className="space-y-4 text-[15px]">
              <li><Link href="/products" className="text-emerald-700 hover:text-emerald-600 transition-colors">All Juices</Link></li>
              <li><Link href="/products" className="text-emerald-700 hover:text-emerald-600 transition-colors">Signature Cleanses</Link></li>
              <li><Link href="/products" className="text-emerald-700 hover:text-emerald-600 transition-colors">Subscriptions</Link></li>
              <li><Link href="/products" className="text-emerald-700 hover:text-emerald-600 transition-colors">Gift Cards</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-xl text-emerald-950 mb-6">Company</h3>
            <ul className="space-y-4 text-[15px]">
              <li><Link href="/#about" className="text-emerald-700 hover:text-emerald-600 transition-colors">Our Story</Link></li>
              <li><Link href="/#about" className="text-emerald-700 hover:text-emerald-600 transition-colors">Sourcing</Link></li>
              <li><Link href="/#contact" className="text-emerald-700 hover:text-emerald-600 transition-colors">Contact Us</Link></li>
              <li><Link href="/#faq" className="text-emerald-700 hover:text-emerald-600 transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold text-xl text-emerald-950 mb-6">Stay Fresh</h3>
            <p className="text-emerald-700 mb-5">
              Subscribe for 10% off your first order + weekly juicy wellness tips.
            </p>

            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email address"
                className="bg-white border border-emerald-200 text-emerald-900 px-5 py-3.5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500 w-full placeholder:text-emerald-400"
              />
              <button
                type="submit"
                className="bg-gradient-to-r from-lime-400 to-emerald-500 text-white px-6 py-3.5 rounded-2xl font-medium hover:brightness-110 transition-all flex items-center justify-center shadow-md"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-emerald-100 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
          <p className="text-emerald-600/70">
            © {new Date().getFullYear()} Juice Cool. All rights reserved.
          </p>
          <div className="flex gap-6 text-emerald-600/70">
            <Link href="#" className="hover:text-emerald-700 transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-emerald-700 transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
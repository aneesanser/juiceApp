"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingBag, Menu, X, Droplet } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Juices", path: "/products" },
  { name: "About", path: "/#about" },
  { name: "Reviews", path: "/#reviews" },
  { name: "Contact", path: "/#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",

        scrolled
          ? "bg-white/95 backdrop-blur-lg border-b border-lime-200 py-3 shadow-sm"
          : "bg-transparent py-5"
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-gradient-to-br from-lime-400 via-emerald-500 to-teal-500 p-2.5 rounded-2xl group-hover:scale-110 transition-transform shadow-lg">
            <Droplet className="w-7 h-7 text-white" />
          </div>
          <span className={cn(
            "font-bold text-2xl tracking-tighter transition-colors",
            scrolled ? "text-emerald-950" : "text-white drop-shadow-md"
          )}>
            JUICE COOL
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.path}
              className={cn(
                "text-sm font-semibold transition-all relative px-3 py-2 rounded-xl",
                pathname === link.path
                  ? "text-emerald-600"
                  : scrolled
                    ? "text-emerald-800 hover:text-emerald-600 hover:bg-emerald-50"
                    : "text-white/90 hover:text-white hover:bg-white/10"
              )}
            >
              {link.name}
              {pathname === link.path && (
                <motion.div
                  layoutId="navbar-indicator"
                  className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-[3px] w-6 bg-gradient-to-r from-lime-400 to-emerald-500 rounded-full"
                  transition={{ type: "spring", bounce: 0.3, duration: 0.5 }}
                />
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button className={cn(
            "relative p-2.5 rounded-xl transition-all",
            scrolled
              ? "text-emerald-700 hover:text-emerald-600 hover:bg-emerald-50"
              : "text-white hover:bg-white/10"
          )}>
            <ShoppingBag className="w-5 h-5" />
            <span className="absolute top-0 right-0 bg-lime-400 text-emerald-950 text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              0
            </span>
          </button>

          <button
            className={cn(
              "md:hidden p-2 rounded-xl",
              scrolled ? "text-emerald-700" : "text-white"
            )}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="md:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-lg border-b border-lime-100 py-6 px-6 flex flex-col gap-4 shadow-xl"
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-semibold py-3 px-4 text-emerald-800 hover:bg-emerald-50 hover:text-emerald-600 rounded-2xl transition-all"
            >
              {link.name}
            </Link>
          ))}
        </motion.div>
      )}
    </header>
  );
}
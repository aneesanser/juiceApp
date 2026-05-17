"use client";

import { motion } from "framer-motion";
import { products } from "@/data/products";
import { ProductCard } from "@/components/ui/ProductCard";

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-lime-50 via-white to-emerald-50 pt-32 pb-24">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header Section */}
        <div className="max-w-2xl mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-white rounded-full border border-lime-200 mb-6"
          >
            <div className="w-2 h-2 bg-lime-500 rounded-full animate-pulse" />
            <span className="text-emerald-600 text-sm font-medium">Freshly Pressed</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-5xl md:text-6xl font-bold text-emerald-950 mb-6 tracking-tighter"
          >
            All Juices
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-emerald-700 text-lg leading-relaxed"
          >
            Explore our complete collection of cold-pressed, organic juices.
            Bursting with flavor and packed with nutrients.
          </motion.p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, idx) => (
            <ProductCard
              key={product.id}
              product={product}
              index={idx}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
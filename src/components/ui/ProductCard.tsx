"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star, Plus } from "lucide-react";
import { Product } from "@/data/products";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  index: number;
}

export function ProductCard({ product, index }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <Link href={`/products/${product.slug}`} className="block">
        <div className="relative rounded-3xl overflow-hidden bg-white border border-zinc-200 transition-all duration-300 group-hover:border-zinc-300 group-hover:shadow-md h-[420px] flex flex-col">
          
          {/* Top badges */}
          <div className="absolute top-4 left-4 right-4 z-10 flex justify-between items-start">
            <div className="bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 flex items-center gap-1">
              <Star className="w-3 h-3 text-brand-yellow fill-brand-yellow" />
              <span className="text-xs font-semibold text-white">{product.rating}</span>
            </div>
          </div>

          {/* Image container with gradient bg */}
          <div className="relative h-56 w-full overflow-hidden flex items-center justify-center p-6">
            <div className={cn("absolute inset-0 opacity-20 bg-gradient-to-br", product.color)} />
            <div className={cn("absolute inset-0 opacity-0 group-hover:opacity-40 transition-opacity duration-500 bg-gradient-to-t", product.color)} />
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="relative w-full h-full drop-shadow-2xl z-10"
            >
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover rounded-xl"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </motion.div>
          </div>

          {/* Content */}
          <div className="p-6 flex flex-col flex-1 bg-gradient-to-t from-zinc-50 to-white">
            <div className="flex justify-between items-start mb-2 gap-2">
              <h3 className="font-bold text-xl text-zinc-900 group-hover:text-brand-green transition-colors line-clamp-1">
                {product.name}
              </h3>
              <span className="font-semibold text-lg text-zinc-900 whitespace-nowrap">
                ₹{product.price}
              </span>
            </div>
            
            <p className="text-zinc-600 text-sm line-clamp-2 flex-1 mb-4">
              {product.shortDescription}
            </p>

            <button 
              className="w-full py-3 px-4 rounded-xl font-medium bg-zinc-100 border border-zinc-200 text-zinc-900 flex items-center justify-center gap-2 hover:bg-brand-green hover:text-white hover:border-brand-green transition-all duration-300"
              onClick={(e) => {
                e.preventDefault();
                // Add to cart logic would go here
              }}
            >
              <Plus className="w-4 h-4" />
              <span>Add to Cart</span>
            </button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

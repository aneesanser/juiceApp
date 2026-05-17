"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, CheckCircle2, Leaf, Droplets, Zap } from "lucide-react";
import { products } from "@/data/products";
import { ProductCard } from "@/components/ui/ProductCard";
import { HeroSequence } from "@/components/ui/HeroSequence";

export default function Home() {
  const { scrollYProgress } = useScroll();

  // Juicy background transition
  const bg = useTransform(
    scrollYProgress,
    [0, 0.4, 0.7, 1],
    ["#f0fdf4", "#ecfdf5", "#fffbeb", "#ffffff"]
  );

  return (
    <motion.div
      style={{ backgroundColor: bg }}
      className="flex flex-col min-h-screen"
    >
      {/* Hero Section */}
      <HeroSequence />

      {/* Featured Products */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-emerald-600 mb-3">
                <div className="w-3 h-3 bg-lime-500 rounded-full animate-pulse" />
                <span className="uppercase tracking-widest text-sm font-semibold">Signature Collection</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-bold text-emerald-950 mb-6 tracking-tighter">
                Our Signature Blends
              </h2>
              <p className="text-emerald-700 text-xl">
                Discover our most loved cold-pressed juices, bursting with flavor and packed with nutrients.
              </p>
            </div>
            <Link
              href="/products"
              className="group flex items-center gap-3 text-emerald-600 font-semibold hover:text-emerald-700 transition-colors text-lg"
            >
              View all juices
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.slice(0, 3).map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-gradient-to-b from-white to-lime-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Beautiful Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative aspect-square md:aspect-[4/3] lg:aspect-square rounded-3xl overflow-hidden shadow-2xl"
            >
              <Image
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1200&auto=format&fit=crop"
                alt="Our elegant modern shop"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent" />

              <div className="absolute bottom-8 left-8 right-8">
                <div className="bg-white/95 backdrop-blur-md p-8 rounded-3xl border border-white shadow-xl">
                  <p className="text-emerald-950 text-lg font-medium leading-relaxed">
                    "We believe true health starts from within. That's why we source only the finest organic ingredients for every bottle."
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="space-y-10"
            >
              <h2 className="text-4xl md:text-6xl font-bold text-emerald-950 tracking-tighter leading-tight">
                Pure nature,<br />bottled with love.
              </h2>
              <p className="text-emerald-700 text-xl leading-relaxed">
                Every bottle of Aura contains up to 1.5kg of fresh, organic produce.
                Our gentle cold-press process locks in maximum vitamins, minerals, and vibrant flavor.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4">
                <div className="flex gap-5">
                  <div className="shrink-0 w-14 h-14 rounded-2xl bg-lime-100 flex items-center justify-center">
                    <Leaf className="w-7 h-7 text-lime-600" />
                  </div>
                  <div>
                    <h4 className="text-emerald-950 font-semibold text-xl mb-1">100% Organic</h4>
                    <p className="text-emerald-600">Locally sourced, pesticide-free produce.</p>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="shrink-0 w-14 h-14 rounded-2xl bg-emerald-100 flex items-center justify-center">
                    <Zap className="w-7 h-7 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="text-emerald-950 font-semibold text-xl mb-1">Cold-Pressed</h4>
                    <p className="text-emerald-600">Maximum nutrient retention.</p>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="shrink-0 w-14 h-14 rounded-2xl bg-orange-100 flex items-center justify-center">
                    <Droplets className="w-7 h-7 text-orange-600" />
                  </div>
                  <div>
                    <h4 className="text-emerald-950 font-semibold text-xl mb-1">No Added Sugar</h4>
                    <p className="text-emerald-600">Sweetened only by nature.</p>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="shrink-0 w-14 h-14 rounded-2xl bg-amber-100 flex items-center justify-center">
                    <CheckCircle2 className="w-7 h-7 text-amber-600" />
                  </div>
                  <div>
                    <h4 className="text-emerald-950 font-semibold text-xl mb-1">Fresh Daily</h4>
                    <p className="text-emerald-600">Made to order, delivered fresh.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials - Fixed with proper images */}
      <section id="reviews" className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-6xl font-bold text-emerald-950 mb-6 tracking-tighter">
              Loved by our community
            </h2>
            <p className="text-emerald-700 text-xl">
              Real stories from people who start their day with Aura.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Jenkins",
                role: "Fitness Instructor",
                text: "The Green Detox is an absolute game changer. It's the only green juice I've found that actually tastes amazing.",
                image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400"
              },
              {
                name: "Michael Chen",
                role: "Tech Entrepreneur",
                text: "Having these delivered fresh every morning has completely replaced my coffee habit.",
                image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400"
              },
              {
                name: "Elena Rodriguez",
                role: "Yoga Teacher",
                text: "The quality is unmatched — you can truly taste how fresh the ingredients are.",
                image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400"
              }
            ].map((review, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-gradient-to-br from-white to-lime-50 border border-lime-100 p-10 rounded-3xl"
              >
                <div className="flex text-lime-500 mb-8">
                  {[...Array(5)].map((_, i) => (
                    <Leaf key={i} className="w-6 h-6 fill-current" />
                  ))}
                </div>

                <p className="text-emerald-800 text-[17px] leading-relaxed mb-10">
                  "{review.text}"
                </p>

                <div className="flex items-center gap-4">
                  <div className="relative w-14 h-14 rounded-2xl overflow-hidden border border-emerald-100">
                    <Image
                      src={review.image}
                      alt={review.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-semibold text-emerald-950">{review.name}</h4>
                    <p className="text-emerald-600 text-sm">{review.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
}
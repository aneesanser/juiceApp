import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Star, ArrowLeft, Minus, Plus, CheckCircle2, Truck, ShieldCheck } from "lucide-react";
import { products } from "@/data/products";
import { cn } from "@/lib/utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  // Also getting some related products for suggestion
  const relatedProducts = products.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-zinc-950 pt-32 pb-24">
      <div className="container mx-auto px-4 md:px-6">
        
        <Link href="/products" className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" />
          Back to Juices
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          
          {/* Left Column - Image gallery */}
          <div className="space-y-6">
            <div className={cn("relative aspect-square rounded-3xl overflow-hidden p-8 flex items-center justify-center bg-gradient-to-br", product.color)}>
              <div className="absolute inset-0 bg-black/20" />
              <div className="relative w-full h-full drop-shadow-2xl z-10 animate-fade-in-up">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover rounded-2xl"
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>
            
            {/* Ingredients showcase */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
              <h3 className="text-white font-medium mb-4">Made With Real Ingredients</h3>
              <div className="flex flex-wrap gap-2">
                {product.ingredients.map((ingredient, idx) => (
                  <span key={idx} className="bg-zinc-800 text-zinc-300 px-3 py-1 rounded-full text-sm">
                    {ingredient}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Product Info */}
          <div className="flex flex-col">
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-white/10 px-3 py-1 rounded-full border border-white/10 flex items-center gap-1 w-fit">
                <Star className="w-4 h-4 text-brand-yellow fill-brand-yellow" />
                <span className="text-sm font-semibold text-white">{product.rating} (128 reviews)</span>
              </div>
              <span className="bg-brand-green/20 text-brand-green px-3 py-1 rounded-full text-sm font-medium">
                In Stock
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">{product.name}</h1>
            <p className="text-3xl text-zinc-300 font-light mb-8">₹{product.price}</p>
            
            <p className="text-zinc-400 text-lg leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Benefits */}
            <div className="mb-8">
              <h3 className="text-white font-medium mb-4">Key Benefits</h3>
              <ul className="space-y-3">
                {product.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-zinc-300">
                    <CheckCircle2 className="w-5 h-5 text-brand-green shrink-0" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>

            {/* Nutrition */}
            <div className="grid grid-cols-3 gap-4 mb-10">
              <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-2xl text-center">
                <p className="text-2xl font-semibold text-white mb-1">{product.nutrition.calories}</p>
                <p className="text-zinc-500 text-xs uppercase tracking-wider">Calories</p>
              </div>
              <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-2xl text-center">
                <p className="text-2xl font-semibold text-white mb-1">{product.nutrition.sugar}g</p>
                <p className="text-zinc-500 text-xs uppercase tracking-wider">Natural Sugar</p>
              </div>
              <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-2xl text-center">
                <p className="text-2xl font-semibold text-white mb-1">{product.nutrition.vitaminC}%</p>
                <p className="text-zinc-500 text-xs uppercase tracking-wider">Vitamin C</p>
              </div>
            </div>

            {/* Action Section */}
            <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl mt-auto">
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center justify-between bg-zinc-950 border border-zinc-800 rounded-xl p-2 w-32">
                  <button className="w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-white transition-colors rounded-lg hover:bg-zinc-800">
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="text-white font-medium">1</span>
                  <button className="w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-white transition-colors rounded-lg hover:bg-zinc-800">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <button className="flex-1 bg-brand-green text-black font-semibold py-4 rounded-xl hover:bg-brand-green/90 transition-colors shadow-[0_0_20px_rgba(163,230,53,0.3)] hover:shadow-[0_0_30px_rgba(163,230,53,0.5)]">
                  Add to Cart — ₹{product.price}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm text-zinc-400">
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-brand-purple" />
                  Free delivery over ₹500
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-brand-orange" />
                  Freshness Guaranteed
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ShoppingBag, ChevronLeft, Star, Truck, ShieldCheck, RotateCcw } from "lucide-react";
import Link from "next/link";
import ProductCard from "@/components/shop/ProductCard";
import { useParams } from "next/navigation";

export default function ProductDetailPage() {
  const { slug } = useParams();
  const [quantity, setQuantity] = useState(1);

  // Mock product data lookup based on slug
  const product = {
    title: slug?.toString().split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ') || "Elegant Furniture Piece",
    price: "Rs. 145,000",
    category: "Living Room",
    description: "A statement piece for any modern home. This item combines artisanal craftsmanship with contemporary design principles, featuring hand-selected materials and a finish that radiates luxury.",
    features: [
      "Premium sustainably sourced wood frame",
      "Hand-finished protective coating",
      "Ergonomic design for maximum comfort",
      "Easy assembly with specialized tools included"
    ],
    images: [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=800",
      "https://images.unsplash.com/photo-1550226122-eb1fe60f852e?q=80&w=800",
      "https://images.unsplash.com/photo-1550581190-9c1c48d21d6c?q=80&w=800"
    ]
  };

  const relatedProducts = [
    { title: "Nordic Accent Chair", price: "Rs. 45,000", category: "Seating", slug: "nordic-accent-chair", image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?q=80&w=600" },
    { title: "Aria Modern Table", price: "Rs. 32,500", category: "Decor", slug: "aria-modern-table", image: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?q=80&w=600" },
    { title: "Gilded Pendant Light", price: "Rs. 18,900", category: "Lighting", slug: "gilded-pendant-light", image: "https://images.unsplash.com/photo-1540932239986-30128078f3c5?q=80&w=600" },
    { title: "Sleek Side Table", price: "Rs. 12,000", category: "Decor", slug: "sleek-side-table", image: "https://images.unsplash.com/photo-1565410313361-9c17fbad2500?q=80&w=600" },
  ];

  const [mainImage, setMainImage] = useState(product.images[0]);

  return (
    <div className="min-h-screen pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <Link href="/shop" className="inline-flex items-center text-xs uppercase tracking-widest text-foreground/50 hover:text-brand transition-colors mb-12">
           <ChevronLeft size={16} className="mr-1" /> Back to Catalog
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Image Gallery */}
          <div className="space-y-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative aspect-square overflow-hidden bg-muted rounded-sm"
            >
              <Image src={mainImage} alt={product.title} fill unoptimized className="object-cover" priority />
            </motion.div>
            <div className="grid grid-cols-3 gap-4">
              {product.images.map((img, idx) => (
                <div 
                  key={idx} 
                  className={`relative aspect-square overflow-hidden rounded-sm cursor-pointer border-2 transition-colors ${mainImage === img ? 'border-brand' : 'border-transparent'}`}
                  onClick={() => setMainImage(img)}
                >
                  <Image src={img} alt={`View ${idx + 1}`} fill unoptimized className="object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col h-full"
          >
            <div className="mb-8">
              <span className="text-brand uppercase tracking-[0.2em] text-xs font-bold mb-2 block">{product.category}</span>
              <h1 className="text-3xl md:text-5xl font-semibold tracking-tight uppercase mb-4">{product.title}</h1>
              <div className="flex items-center space-x-4 mb-6">
                 <p className="text-2xl font-medium">{product.price}</p>
                 <div className="flex items-center text-yellow-500 scale-90">
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" className="opacity-30" />
                    <span className="ml-2 text-foreground/50 text-xs font-semibold">(24 Reviews)</span>
                 </div>
              </div>
              <p className="text-foreground/70 font-light leading-relaxed mb-8">
                {product.description}
              </p>
              
              <ul className="space-y-3 mb-10">
                {product.features.map((feature, i) => (
                  <li key={i} className="flex items-start text-sm font-light text-foreground/80">
                    <span className="w-1.5 h-1.5 bg-brand rounded-full mt-1.5 mr-3 flex-shrink-0"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6 mt-auto">
               <div className="flex items-center space-x-4">
                  <div className="flex items-center border border-muted py-3 px-4">
                     <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-3 hover:text-brand transition-colors text-xl">-</button>
                     <span className="px-6 text-sm font-semibold min-w-[3rem] text-center">{quantity}</span>
                     <button onClick={() => setQuantity(quantity + 1)} className="px-3 hover:text-brand transition-colors text-xl">+</button>
                  </div>
                  <button className="flex-1 bg-brand hover:bg-brand-hover text-white py-4 uppercase tracking-[0.2em] text-xs font-semibold transition-all flex items-center justify-center gap-3">
                    <ShoppingBag size={18} /> Add to Cart — {product.price}
                  </button>
               </div>

               <div className="grid grid-cols-3 gap-4 pt-10 border-t border-muted/30">
                  <div className="flex flex-col items-center text-center space-y-2">
                     <Truck size={18} className="text-brand/70" />
                     <span className="text-[10px] uppercase tracking-widest font-bold">Fast Shipping</span>
                  </div>
                  <div className="flex flex-col items-center text-center space-y-2">
                     <RotateCcw size={18} className="text-brand/70" />
                     <span className="text-[10px] uppercase tracking-widest font-bold">30 Day Returns</span>
                  </div>
                  <div className="flex flex-col items-center text-center space-y-2">
                     <ShieldCheck size={18} className="text-brand/70" />
                     <span className="text-[10px] uppercase tracking-widest font-bold">Safe Payments</span>
                  </div>
               </div>
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        <div className="mt-32">
           <h3 className="text-2xl font-semibold uppercase tracking-widest mb-12 relative inline-block">
             You May Also Like
             <span className="absolute -bottom-4 left-0 w-12 h-0.5 bg-brand"></span>
           </h3>
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map(p => (
                <ProductCard key={p.slug} {...p} />
              ))}
           </div>
        </div>
      </div>
    </div>
  );
}

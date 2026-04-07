"use client";

import { motion } from "framer-motion";
import ProductCard from "@/components/shop/ProductCard";
import { Filter, ChevronDown } from "lucide-react";

export default function ShopPage() {
  const products = [
    { title: "Luna Velvet Sofa", price: "Rs. 145,000", category: "Living Room", slug: "luna-velvet-sofa", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=800" },
    { title: "Nordic Accent Chair", price: "Rs. 45,000", category: "Seating", slug: "nordic-accent-chair", image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?q=80&w=800" },
    { title: "Aria Modern Table", price: "Rs. 32,500", category: "Decor", slug: "aria-modern-table", image: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?q=80&w=800" },
    { title: "Gilded Pendant Light", price: "Rs. 18,900", category: "Lighting", slug: "gilded-pendant-light", image: "https://images.unsplash.com/photo-1540932239986-30128078f3c5?q=80&w=800" },
    { title: "Sleek Side Table", price: "Rs. 12,000", category: "Decor", slug: "sleek-side-table", image: "https://images.unsplash.com/photo-1517705008128-361805f42e86?q=80&w=800" },
    { title: "Minimalist Bookshelf", price: "Rs. 58,000", category: "Storage", slug: "minimalist-bookshelf", image: "https://images.unsplash.com/photo-1594620302200-9a762244a156?q=80&w=800" },
    { title: "Plush Area Rug", price: "Rs. 24,500", category: "Decor", slug: "plush-area-rug", image: "https://images.unsplash.com/photo-1760519663238-6cfdf81416db?q=80&w=800&auto=format&fit=crop" },
    { title: "Modern Armchair", price: "Rs. 38,000", category: "Seating", slug: "modern-armchair", image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=800" },
  ];

  return (
    <div className="flex flex-col min-h-screen pt-12 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      {/* Header section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12"
      >
        <h1 className="text-4xl font-semibold tracking-tight uppercase mb-4">Shop All</h1>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 py-6 border-y border-muted/30">
          <div className="flex items-center space-x-6 text-sm">
            <button className="flex items-center space-x-2 font-medium hover:text-brand transition-colors">
              <Filter size={18} />
              <span className="uppercase tracking-widest">Filter</span>
            </button>
            <div className="hidden sm:flex space-x-6 uppercase tracking-widest text-[10px] items-center text-foreground/50">
              <span className="cursor-pointer hover:text-brand transition-colors text-brand font-semibold capitalize bg-muted/50 px-3 py-1 rounded-full">All Items</span>
              <span className="cursor-pointer hover:text-brand transition-colors">Seating</span>
              <span className="cursor-pointer hover:text-brand transition-colors">Decor</span>
              <span className="cursor-pointer hover:text-brand transition-colors">Lighting</span>
            </div>
          </div>
          <button className="flex items-center space-x-2 text-sm font-medium hover:text-brand transition-colors">
            <span className="uppercase tracking-widest">Sort by: Featured</span>
            <ChevronDown size={16} />
          </button>
        </div>
      </motion.div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-16">
        {products.map((product) => (
          <ProductCard 
            key={product.slug}
            title={product.title}
            price={product.price}
            image={product.image}
            category={product.category}
            slug={product.slug}
          />
        ))}
      </div>

      {/* Page count */}
      <div className="mt-20 text-center text-sm text-foreground/50 uppercase tracking-widest">
        Showing 8 of 8 products
      </div>
    </div>
  );
}

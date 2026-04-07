"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function CollectionsPage() {
  const collections = [
    { title: "Living Room Essentials", description: "Curated comfort for the heart of your home.", image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=800", slug: "living-room" },
    { title: "Serene Bedrooms", description: "Create your personal sanctuary with our plush decor.", image: "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?q=80&w=800", slug: "bedroom" },
    { title: "Modern Lighting", description: "Illuminate your space with geometric and metallic elegance.", image: "https://images.unsplash.com/photo-1540932239986-30128078f3c5?q=80&w=800", slug: "lighting" },
    { title: "Timeless Accents", description: "Small details that make a lasting impression.", image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=800", slug: "decor" },
    { title: "Design Objects", description: "Sculptural pieces for the discerning collector.", image: "https://images.unsplash.com/photo-1515542706656-8e6ef17a1521?q=80&w=800", slug: "objects" },
    { title: "Dining Collections", description: "Elegant settings for memorable gatherings.", image: "https://images.unsplash.com/photo-1658280024253-34cafdfbb002?q=80&w=800", slug: "dining" },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="flex flex-col min-h-screen py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-16 text-center max-w-2xl mx-auto"
      >
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight uppercase mb-6">Our Collections</h1>
        <p className="text-foreground/70 tracking-wide font-light">
          Explore our thoughtfully curated series of furniture and decor, grouped by room and design philosophy.
        </p>
      </motion.div>

      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 gap-10"
      >
        {collections.map((collection) => (
          <motion.div 
            key={collection.slug}
            variants={item}
            className="group relative h-[450px] overflow-hidden rounded-sm cursor-pointer"
          >
            <Image 
              src={collection.image} 
              alt={collection.title} 
              fill 
              unoptimized
              className="object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors duration-500"></div>
            
            <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12 text-white">
              <h2 className="text-2xl md:text-3xl font-semibold tracking-wider uppercase mb-2">{collection.title}</h2>
              <p className="text-sm md:text-base opacity-80 mb-6 font-light max-w-sm">{collection.description}</p>
              <Link href={`/shop?category=${collection.slug}`} className="w-fit border-b border-white text-xs md:text-sm uppercase tracking-[0.2em] font-semibold pb-1 hover:text-brand hover:border-brand transition-colors">
                View Collection
              </Link>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import ProductCard from "@/components/shop/ProductCard";

export default function Home() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { 
        staggerChildren: 0.2 
      } 
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: "easeOut" } 
    }
  };

  const categories = [
    { title: "Living Room", image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=800", slug: "livingroom" },
    { title: "Bedroom", image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=800", slug: "bedroom" },
    { title: "Decor & Accents", image: "https://images.unsplash.com/photo-1616047006789-b7af5afb8c20?q=80&w=800", slug: "decor" },
  ];

  const featuredArrivals = [
    { title: "Luna Velvet Sofa", price: "Rs. 145,000", category: "Living Room", slug: "luna-velvet-sofa", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=600" },
    { title: "Nordic Accent Chair", price: "Rs. 45,000", category: "Seating", slug: "nordic-accent-chair", image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?q=80&w=600" },
    { title: "Aria Modern Table", price: "Rs. 32,500", category: "Decor", slug: "aria-modern-table", image: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?q=80&w=800" },
    { title: "Gilded Pendant Light", price: "Rs. 18,900", category: "Lighting", slug: "gilded-pendant-light", image: "https://images.unsplash.com/photo-1540932239986-30128078f3c5?q=80&w=600" },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[85vh] w-full flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Image 
            src="https://images.unsplash.com/photo-1631679706909-1844bbd07221?q=80&w=1920" 
            alt="Elegant Interior Design" 
            fill 
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <motion.div 
          className="relative z-10 text-center text-white px-4 max-w-4xl"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.h1 
            variants={itemVariants}
            className="text-4xl md:text-6xl lg:text-7xl font-semibold tracking-tight mb-4"
          >
            Redefining Luxury Spaces
          </motion.h1>
          <motion.p 
            variants={itemVariants}
            className="text-lg md:text-xl font-light tracking-wide mb-8 opacity-90 max-w-2xl mx-auto"
          >
            Discover curated furniture and timeless decor pieces for the modern Pakistani aesthetic.
          </motion.p>
          <motion.div variants={itemVariants}>
            <Link 
              href="/shop" 
              className="inline-block bg-brand hover:bg-brand-hover text-white px-8 py-4 uppercase tracking-widest text-sm font-semibold transition-colors duration-300"
            >
              Shop The Collection
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Shop by Category Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-semibold tracking-wider uppercase mb-2">Shop by Category</h2>
          <div className="w-16 h-0.5 bg-brand mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((cat, idx) => (
            <motion.div 
              key={cat.slug}
              className="group relative h-[400px] overflow-hidden cursor-pointer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
            >
              <Image 
                src={cat.image} 
                alt={cat.title} 
                fill 
                unoptimized
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Link href={`/shop/${cat.slug}`} className="bg-white/90 backdrop-blur-sm px-8 py-3 text-zinc-950 tracking-widest uppercase text-sm font-semibold hover:bg-brand hover:text-white transition-colors">
                  {cat.title}
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="flex justify-between items-end mb-12">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-semibold tracking-wider uppercase mb-2">New Arrivals</h2>
              <p className="text-foreground/70 uppercase tracking-widest text-xs">The latest additions to our collection</p>
            </motion.div>
            <Link href="/shop" className="hidden sm:inline-block border-b border-brand text-brand font-medium uppercase tracking-widest text-xs pb-1 hover:text-brand-hover transition-colors">
              View All
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {featuredArrivals.map((product) => (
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
          
          <div className="mt-12 text-center sm:hidden">
            <Link href="/shop" className="inline-block border border-brand text-brand px-8 py-3 w-full font-medium uppercase tracking-widest text-xs hover:bg-brand hover:text-white transition-colors">
              View All New Arrivals
            </Link>
          </div>
        </div>
      </section>

      {/* Instagram Inspiration Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-3xl font-semibold tracking-wider uppercase mb-2">Get Inspired</h2>
          <p className="mb-4">Follow us on Instagram <a href="https://www.instagram.com/designdepot.pk" target="_blank" rel="noreferrer" className="text-brand font-medium hover:text-brand-hover transition-colors">@designdepot.pk</a></p>
        </motion.div>
        
        {/* Mock Instagram Feed Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=400",
            "https://images.unsplash.com/photo-1631679706909-1844bbd07221?q=80&w=400",
            "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?q=80&w=400",
            "https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=400"
          ].map((url, i) => (
            <div key={i} className="relative aspect-square bg-muted group cursor-pointer overflow-hidden">
               <Image 
                src={url}
                alt="Instagram Inspiration"
                fill
                unoptimized
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                <span className="text-white opacity-0 group-hover:opacity-100 uppercase tracking-widest font-semibold text-xs border border-white px-4 py-2">View Post</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

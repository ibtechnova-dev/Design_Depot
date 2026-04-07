"use client";

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';

interface ProductCardProps {
  title: string;
  price: string;
  image: string;
  category: string;
  slug: string;
}

export default function ProductCard({ title, price, image, category, slug }: ProductCardProps) {
  return (
    <motion.div 
      className="group flex flex-col gap-3 cursor-pointer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-muted rounded-sm">
        <Image 
          src={image}
          alt={title}
          fill
          unoptimized
          className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        
        {/* Hover overlay with button */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
          <button className="w-full bg-background text-foreground py-3 uppercase text-xs font-semibold tracking-wider flex items-center justify-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 hover:bg-brand hover:text-white">
            <ShoppingBag size={16} /> Add to Cart
          </button>
        </div>
      </div>
      
      <div className="flex flex-col">
        <p className="text-xs uppercase tracking-widest text-brand mb-1">{category}</p>
        <div className="flex justify-between items-start">
          <Link href={`/shop/${slug}`} className="text-sm font-medium hover:text-brand transition-colors">
            {title}
          </Link>
          <span className="text-sm font-medium">{price}</span>
        </div>
      </div>
    </motion.div>
  );
}

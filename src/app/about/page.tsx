"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          <Image 
            src="https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?q=80&w=1920" 
            alt="Interior Studio" 
            fill 
            unoptimized
            className="object-cover brightness-[0.4]"
          />
        </div>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 text-center text-white max-w-3xl px-4"
        >
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight uppercase mb-6 font-sans">Our Story</h1>
          <p className="text-lg md:text-xl font-light tracking-wide opacity-90 leading-relaxed">
            Elevating the everyday through timeless design and unparalleled craftsmanship since 2012.
          </p>
        </motion.div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <div className="space-y-4">
            <span className="text-brand uppercase tracking-[0.3em] text-xs font-bold">The Philosophy</span>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight uppercase leading-tight">Design is more than aesthetic—it&apos;s an experience.</h2>
          </div>
          <p className="text-foreground/80 leading-relaxed font-light">
            At DesignDepot, we believe that the spaces you inhabit should be a reflection of your own journey. We source the finest materials and collaborate with global artisans to bring you pieces that are not only beautiful but carry a legacy of quality.
          </p>
          <div className="grid grid-cols-2 gap-8 pt-4">
            <div>
              <h4 className="text-brand font-semibold text-2xl mb-1">01.</h4>
              <p className="text-xs uppercase tracking-widest font-bold mb-2">Quality First</p>
              <p className="text-sm text-foreground/70 leading-relaxed">Sustainable, high-grade materials chosen for longevity.</p>
            </div>
            <div>
              <h4 className="text-brand font-semibold text-2xl mb-1">02.</h4>
              <p className="text-xs uppercase tracking-widest font-bold mb-2">Modern Ethos</p>
              <p className="text-sm text-foreground/70 leading-relaxed">Form follows function without sacrificing elegance.</p>
            </div>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative h-[600px] overflow-hidden rounded-sm"
        >
          <Image 
            src="https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=800" 
            alt="Craftsmanship" 
            fill 
            unoptimized
            className="object-cover transition-transform duration-700 hover:scale-105"
          />
        </motion.div>
      </section>

      {/* Image Strip */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                "https://images.unsplash.com/photo-1631679706909-1844bbd07221?q=80&w=600",
                "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?q=80&w=600",
                "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=600"
              ].map((url, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="aspect-[4/5] relative overflow-hidden rounded-sm"
                >
                  <Image src={url} alt="Studio Scene" fill unoptimized className="object-cover" />
                </motion.div>
              ))}
           </div>
        </div>
      </section>
    </div>
  );
}

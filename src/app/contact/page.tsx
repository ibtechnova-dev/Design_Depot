"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";

const Instagram = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);

const Facebook = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);

const Twitter = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
);

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen pt-12 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-20"
      >
        <span className="text-brand uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Get In Touch</span>
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight uppercase font-sans">Contact Us</h1>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* Left Side: Text and Form */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-12"
        >
          <div className="space-y-6">
            <p className="text-foreground/80 leading-relaxed font-light text-lg">
              Have a question about a collection, piece, or need help with your interior project? We&apos;d love to hear from you.
            </p>
          </div>

          <form className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2 border-b border-muted transition-colors focus-within:border-brand">
                <label className="text-[10px] uppercase tracking-widest text-foreground font-bold">First Name</label>
                <input type="text" placeholder="John" className="bg-transparent border-none outline-none w-full pb-2 text-sm placeholder-gray-500" />
              </div>
              <div className="space-y-2 border-b border-muted transition-colors focus-within:border-brand">
                <label className="text-[10px] uppercase tracking-widest text-foreground font-bold">Last Name</label>
                <input type="text" placeholder="Doe" className="bg-transparent border-none outline-none w-full pb-2 text-sm placeholder-gray-500" />
              </div>
            </div>
            
            <div className="space-y-2 border-b border-muted transition-colors focus-within:border-brand">
              <label className="text-[10px] uppercase tracking-widest text-foreground font-bold">Email Address</label>
              <input type="email" placeholder="hello@example.com" className="bg-transparent border-none outline-none w-full pb-2 text-sm placeholder-gray-500" />
            </div>

            <div className="space-y-2 border-b border-muted transition-colors focus-within:border-brand">
              <label className="text-[10px] uppercase tracking-widest text-foreground font-bold">Message</label>
              <textarea placeholder="How can we help you?" rows={3} className="bg-transparent border-none outline-none w-full pb-2 text-sm placeholder-gray-500 resize-none"></textarea>
            </div>

            <button className="bg-brand hover:bg-brand-hover text-white px-10 py-4 uppercase tracking-[0.2em] text-xs font-semibold transition-all duration-300 w-full md:w-fit active:scale-95 shadow-lg shadow-brand/20">
              Send Message
            </button>
          </form>
        </motion.div>

        {/* Right Side: Information */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-16 lg:pl-12 lg:border-l border-muted/50"
        >
          <div className="space-y-10">
             <div className="flex gap-4">
                <div className="p-3 bg-muted/50 rounded-full h-fit"><MapPin size={20} className="text-brand" /></div>
                <div>
                   <h4 className="text-xs uppercase tracking-widest font-bold mb-2">Our Studio</h4>
                   <p className="text-sm text-foreground/70 leading-relaxed font-light">
                      Suite 302, Diamond Point Plaza<br />Gulberg II, Lahore, Pakistan
                   </p>
                </div>
             </div>

             <div className="flex gap-4">
                <div className="p-3 bg-muted/50 rounded-full h-fit"><Phone size={20} className="text-brand" /></div>
                <div>
                   <h4 className="text-xs uppercase tracking-widest font-bold mb-2">Call Us</h4>
                   <p className="text-sm text-foreground/70 leading-relaxed font-light">
                      +92 (300) 123-4567<br />Mon - Fri, 9:00am - 6:00pm
                   </p>
                </div>
             </div>

             <div className="flex gap-4">
                <div className="p-3 bg-muted/50 rounded-full h-fit"><Mail size={20} className="text-brand" /></div>
                <div>
                   <h4 className="text-xs uppercase tracking-widest font-bold mb-2">Email</h4>
                   <p className="text-sm text-foreground/70 leading-relaxed font-light hover:text-brand transition-colors cursor-pointer">
                      inquiry@designdepot.pk
                   </p>
                </div>
             </div>
          </div>

          <div className="space-y-6 pt-10">
             <h4 className="text-xs uppercase tracking-widest font-bold">Follow Us</h4>
             <div className="flex items-center gap-6">
                <a href="#" className="p-3 bg-muted/50 rounded-full hover:bg-brand hover:text-white transition-all text-foreground/70"><Instagram size={18} /></a>
                <a href="#" className="p-3 bg-muted/50 rounded-full hover:bg-brand hover:text-white transition-all text-foreground/70"><Facebook size={18} /></a>
                <a href="#" className="p-3 bg-muted/50 rounded-full hover:bg-brand hover:text-white transition-all text-foreground/70"><Twitter size={18} /></a>
             </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

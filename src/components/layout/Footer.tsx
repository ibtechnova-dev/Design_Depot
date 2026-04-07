import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-16 border-t border-muted/20 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-4">
          <h3 className="text-xl font-semibold tracking-widest uppercase mb-4">Design<span className="text-brand/80 font-light">Depot</span></h3>
          <p className="text-sm opacity-80">Transforming spaces with elegance, comfort, and timeless luxury.</p>
        </div>
        
        <div>
          <h4 className="font-medium tracking-wider uppercase mb-4 text-sm text-brand">Shop</h4>
          <ul className="space-y-2 text-sm opacity-80">
            <li><Link href="/shop/livingroom" className="hover:text-brand hover:opacity-100 transition-colors">Living Room</Link></li>
            <li><Link href="/shop/bedroom" className="hover:text-brand hover:opacity-100 transition-colors">Bedroom</Link></li>
            <li><Link href="/shop/decor" className="hover:text-brand hover:opacity-100 transition-colors">Decor & Accents</Link></li>
            <li><Link href="/shop/lighting" className="hover:text-brand hover:opacity-100 transition-colors">Lighting</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-medium tracking-wider uppercase mb-4 text-sm text-brand">Support</h4>
          <ul className="space-y-2 text-sm opacity-80">
            <li><Link href="/contact" className="hover:text-brand hover:opacity-100 transition-colors">Contact Us</Link></li>
            <li><Link href="/faq" className="hover:text-brand hover:opacity-100 transition-colors">FAQs</Link></li>
            <li><Link href="/returns" className="hover:text-brand hover:opacity-100 transition-colors">Returns & Exchanges</Link></li>
            <li><Link href="/shipping" className="hover:text-brand hover:opacity-100 transition-colors">Shipping Policy</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-medium tracking-wider uppercase mb-4 text-sm text-brand">Newsletter</h4>
          <p className="text-sm opacity-80 mb-4">Subscribe for exclusive interior design tips and early access to sales.</p>
          <div className="flex border-b border-gray-600 focus-within:border-brand transition-colors">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="bg-transparent border-none outline-none text-sm w-full py-2 placeholder-gray-500"
            />
            <button className="text-brand uppercase text-xs font-semibold tracking-wider hover:text-white transition-colors px-2">Subscribe</button>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-gray-800 text-sm opacity-70 flex flex-col md:flex-row justify-between items-center">
        <p>&copy; 2025 DesignDepot Pakistan. All rights reserved.</p>
        <div className="space-x-4 mt-4 md:mt-0">
          <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}

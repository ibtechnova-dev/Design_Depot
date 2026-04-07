import Image from 'next/image';
import Link from 'next/link';
import { ShoppingCart, User, Search, Menu } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-background/80 border-b border-muted transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Mobile Menu */}
          <div className="flex md:hidden">
            <button className="p-2 text-foreground hover:text-brand transition-colors">
              <Menu size={24} />
            </button>
          </div>

          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center gap-3 group transition-all duration-300 hover:scale-[1.02]">
              <div className="relative w-10 h-10 overflow-hidden">
                <Image
                  src="/Tlogo.png"
                  alt="DesignDepot Logo"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <span className="text-2xl font-semibold tracking-widest uppercase hidden sm:block">
                Design<span className="text-brand font-light">Depot</span>
              </span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <Link href="/shop" className="text-foreground hover:text-brand px-3 py-2 text-sm font-medium transition-colors uppercase tracking-widest">Shop</Link>
              <Link href="/collections" className="text-foreground hover:text-brand px-3 py-2 text-sm font-medium transition-colors uppercase tracking-widest">Collections</Link>
              <Link href="/about" className="text-foreground hover:text-brand px-3 py-2 text-sm font-medium transition-colors uppercase tracking-widest">Our Story</Link>
              <Link href="/contact" className="text-foreground hover:text-brand px-3 py-2 text-sm font-medium transition-colors uppercase tracking-widest">Contact</Link>
            </div>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-4">
            <button className="text-foreground hover:text-brand transition-colors p-2">
              <Search size={20} />
            </button>
            <button className="text-foreground hover:text-brand transition-colors p-2 hidden sm:block">
              <User size={20} />
            </button>
            <button className="text-foreground hover:text-brand transition-colors p-2 relative">
              <ShoppingCart size={20} />
              <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-brand rounded-full">0</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

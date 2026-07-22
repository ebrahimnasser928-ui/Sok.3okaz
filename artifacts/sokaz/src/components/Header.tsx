import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Search, ShoppingBag, Menu } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { CategoryDrawer } from './CategoryDrawer';

export function Header() {
  const { itemCount, setIsCartOpen } = useCart();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [, setLocation] = useLocation();

  return (
    <>
      <header className="fixed top-0 left-0 right-0 h-20 bg-background/80 backdrop-blur-md border-b border-border z-40">
        <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
          
          {/* Left: Hamburger menu */}
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsDrawerOpen(true)}
              className="p-2 -ml-2 text-foreground hover:bg-muted rounded-full transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>

          {/* Center: Search (Visual Only) */}
          <div className="hidden md:flex flex-1 max-w-xl mx-8 relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-muted-foreground" />
            </div>
            <input
              type="text"
              placeholder="البحث في سوق عكاز / Search sok 3okaz..."
              className="block w-full pl-10 pr-3 py-2.5 border border-input rounded-full leading-5 bg-muted/50 placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:bg-background transition-all sm:text-sm font-cairo dir-rtl"
              dir="rtl"
            />
          </div>

          {/* Right: Logo & Cart */}
          <div className="flex items-center gap-6">
            <div className="flex items-center">
              <button 
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 text-foreground hover:bg-muted rounded-full transition-colors group"
              >
                <ShoppingBag className="w-6 h-6 group-hover:scale-110 transition-transform" />
                {itemCount > 0 && (
                  <span className="absolute top-0 right-0 bg-primary text-primary-foreground text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full border-2 border-background">
                    {itemCount}
                  </span>
                )}
              </button>
            </div>
            
            <Link href="/" className="flex flex-col items-end group cursor-pointer text-right">
              <span className="text-2xl font-bold font-cairo text-primary group-hover:opacity-80 transition-opacity">
                سوق عكاز
              </span>
              <span className="text-xs font-outfit font-semibold tracking-wider text-foreground/60 uppercase -mt-1">
                sok 3okaz
              </span>
            </Link>
          </div>
        </div>
      </header>

      <CategoryDrawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
    </>
  );
}

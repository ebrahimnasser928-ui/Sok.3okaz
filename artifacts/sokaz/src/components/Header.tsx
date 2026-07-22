import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Search, ShoppingBag, Menu, Home, X, Clock, TrendingUp } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useSearch } from '../context/SearchContext';
import { CategoryDrawer } from './CategoryDrawer';
import { products } from '../data/products';

import { Play } from 'lucide-react';

export function Header() {
  const { itemCount, setIsCartOpen } = useCart();
  const { searchQuery, setSearchQuery, searchHistory, addToHistory, clearHistory } = useSearch();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [inputValue, setInputValue] = useState(searchQuery);
  const [isFocused, setIsFocused] = useState(false);
  const [, setLocation] = useLocation();
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Filtered live results
  const liveResults = inputValue.trim().length > 0
    ? products.filter(p =>
        p.nameAr.includes(inputValue) ||
        p.nameEn.toLowerCase().includes(inputValue.toLowerCase()) ||
        p.descriptionAr.includes(inputValue) ||
        p.descriptionEn.toLowerCase().includes(inputValue.toLowerCase())
      ).slice(0, 6)
    : [];

  const showDropdown = isFocused && (inputValue.trim().length > 0 ? liveResults.length > 0 : searchHistory.length > 0);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node) &&
          inputRef.current && !inputRef.current.contains(e.target as Node)) {
        setIsFocused(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleSearch = (query: string) => {
    if (!query.trim()) return;
    addToHistory(query.trim());
    setSearchQuery(query.trim());
    setInputValue(query.trim());
    setIsFocused(false);
    setLocation('/');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSearch(inputValue);
    if (e.key === 'Escape') { setIsFocused(false); inputRef.current?.blur(); }
  };

  const handleClear = () => {
    setInputValue('');
    setSearchQuery('');
    inputRef.current?.focus();
  };

  const handleHomeClick = () => {
    setSearchQuery('');
    setInputValue('');
    setLocation('/');
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 h-20 bg-background/90 backdrop-blur-md border-b border-border z-40">
        <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between gap-4">
          
          {/* Left: Hamburger + Home */}
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setIsDrawerOpen(true)}
              className="p-2 -ml-2 text-foreground hover:bg-muted rounded-full transition-colors"
              data-testid="button-hamburger-menu"
            >
              <Menu className="w-6 h-6" />
            </button>
            <button
              onClick={handleHomeClick}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors font-cairo text-sm font-semibold"
              data-testid="button-home-nav"
            >
              <Home className="w-4 h-4" />
              <span>الرئيسية</span>
            </button>
            <Link
              href="/video"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-cairo text-sm font-semibold"
            >
              <Play className="w-4 h-4" />
              <span>إعلان تسويقي</span>
            </Link>
          </div>

          {/* Center: Search Bar */}
          <div className="flex-1 max-w-2xl relative" ref={dropdownRef}>
            <div className="relative">
              <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-muted-foreground" />
              </div>
              <input
                ref={inputRef}
                type="search"
                value={inputValue}
                onChange={e => { setInputValue(e.target.value); setSearchQuery(e.target.value); }}
                onFocus={() => setIsFocused(true)}
                onKeyDown={handleKeyDown}
                placeholder="ابحث في سوق عكاظ..."
                className="block w-full pr-10 pl-10 py-2.5 border border-input rounded-full leading-5 bg-muted/50 placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:bg-background transition-all text-sm font-cairo"
                dir="rtl"
                data-testid="input-search"
              />
              {inputValue && (
                <button onClick={handleClear} className="absolute inset-y-0 left-3 flex items-center text-muted-foreground hover:text-foreground">
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Dropdown */}
            {showDropdown && (
              <div className="absolute top-full mt-2 w-full bg-background border border-border rounded-2xl shadow-xl overflow-hidden z-50" dir="rtl">
                {inputValue.trim().length === 0 ? (
                  // Show history
                  <div>
                    <div className="flex items-center justify-between px-4 py-2.5 border-b border-border">
                      <div className="flex items-center gap-2 text-xs font-outfit text-muted-foreground">
                        <Clock className="w-3.5 h-3.5" />
                        <span>سجل البحث</span>
                      </div>
                      <button onClick={clearHistory} className="text-xs text-primary hover:underline font-outfit">مسح الكل</button>
                    </div>
                    {searchHistory.map((h, i) => (
                      <button
                        key={i}
                        onClick={() => handleSearch(h)}
                        className="w-full text-right flex items-center gap-3 px-4 py-2.5 hover:bg-muted transition-colors"
                      >
                        <Clock className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
                        <span className="font-cairo text-sm">{h}</span>
                      </button>
                    ))}
                  </div>
                ) : (
                  // Show live results
                  <div>
                    <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border text-xs font-outfit text-muted-foreground">
                      <TrendingUp className="w-3.5 h-3.5" />
                      <span>نتائج البحث ({liveResults.length})</span>
                    </div>
                    {liveResults.map(product => (
                      <button
                        key={product.id}
                        onClick={() => handleSearch(inputValue)}
                        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-muted transition-colors"
                      >
                        <img src={product.image} alt={product.nameEn} className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                        <div className="text-right flex-1 min-w-0">
                          <p className="font-cairo font-semibold text-sm text-foreground line-clamp-1">{product.nameAr}</p>
                          <p className="font-outfit text-xs text-muted-foreground line-clamp-1" dir="ltr">{product.nameEn}</p>
                        </div>
                        <span className="font-outfit text-xs font-bold text-primary flex-shrink-0">
                          {new Intl.NumberFormat('ar-EG', { style: 'currency', currency: 'EGP', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(product.price)}
                        </span>
                      </button>
                    ))}
                    <button
                      onClick={() => handleSearch(inputValue)}
                      className="w-full px-4 py-3 bg-primary/5 text-primary font-cairo font-semibold text-sm text-center border-t border-border hover:bg-primary/10 transition-colors"
                    >
                      عرض جميع نتائج "{inputValue}"
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right: Cart + Logo */}
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-foreground hover:bg-muted rounded-full transition-colors group"
              data-testid="button-cart"
            >
              <ShoppingBag className="w-6 h-6 group-hover:scale-110 transition-transform" />
              {itemCount > 0 && (
                <span className="absolute top-0 right-0 bg-primary text-primary-foreground text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full border-2 border-background">
                  {itemCount}
                </span>
              )}
            </button>
            
            <Link href="/" onClick={handleHomeClick} className="flex flex-col items-end group cursor-pointer text-right">
              <span className="text-2xl font-bold font-cairo text-primary group-hover:opacity-80 transition-opacity">
                سوق عكاظ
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

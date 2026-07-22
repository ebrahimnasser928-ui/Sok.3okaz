import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, Home } from 'lucide-react';
import { useLocation } from 'wouter';
import { categories } from '../data/products';
import { useSearch } from '../context/SearchContext';

interface CategoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CategoryDrawer({ isOpen, onClose }: CategoryDrawerProps) {
  const [, setLocation] = useLocation();
  const { setSearchQuery } = useSearch();

  const handleNavigate = (path: string) => {
    setLocation(path);
    onClose();
  };

  const handleHome = () => {
    setSearchQuery('');
    setLocation('/');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 cursor-pointer"
          />
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 left-0 h-full w-80 md:w-96 bg-background shadow-2xl z-50 flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-border bg-primary text-primary-foreground">
              <div className="flex flex-col">
                <span className="text-xl font-bold font-cairo">تصفح الأقسام</span>
                <span className="text-sm font-outfit font-light">Browse Categories</span>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-black/10 rounded-full transition-colors"
                data-testid="button-close-drawer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto py-4" dir="rtl">
              {/* Home link at top */}
              <div className="px-3 py-1">
                <button
                  onClick={handleHome}
                  className="w-full text-right flex items-center gap-3 p-3 rounded-xl hover:bg-primary/5 transition-colors group border border-primary/20 bg-primary/5 mb-2"
                  data-testid="button-drawer-home"
                >
                  <Home className="w-5 h-5 text-primary flex-shrink-0" />
                  <div className="flex flex-col items-start">
                    <span className="font-cairo font-bold text-lg text-primary">الرئيسية</span>
                    <span className="font-outfit text-xs text-muted-foreground">Home</span>
                  </div>
                </button>
              </div>

              <div className="px-3 py-2">
                <span className="font-outfit text-xs text-muted-foreground uppercase tracking-wider px-3">الأقسام</span>
              </div>

              {categories.map((category) => (
                <div key={category.id} className="px-3 py-1">
                  <button
                    onClick={() => handleNavigate(`/category/${category.slug}`)}
                    className="w-full text-right flex items-center justify-between p-3 rounded-xl hover:bg-muted transition-colors group"
                    data-testid={`button-category-${category.slug}`}
                  >
                    <div className="flex flex-col items-start text-right">
                      <span className="font-cairo font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
                        {category.nameAr}
                      </span>
                      <span className="font-outfit text-sm text-muted-foreground">
                        {category.nameEn}
                      </span>
                    </div>
                    {category.subcategories && (
                      <ChevronLeft className="w-5 h-5 text-muted-foreground" />
                    )}
                  </button>
                </div>
              ))}
            </div>
            
            <div className="p-6 border-t border-border bg-muted/30">
              <div className="flex flex-col items-center justify-center text-center space-y-2">
                <span className="font-cairo font-bold text-primary text-xl">سوق عكاظ</span>
                <span className="text-xs text-muted-foreground font-outfit">Premium Marketplace Experience</span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

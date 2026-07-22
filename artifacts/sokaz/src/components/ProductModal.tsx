import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, Minus, Plus, ShoppingCart, CreditCard } from 'lucide-react';
import { Product } from '../data/products';
import { formatCurrency } from '../lib/utils';
import { useCart } from '../context/CartContext';
import { useState, useCallback } from 'react';
import { CheckoutModal } from './CheckoutModal';
import { getFallbackImage, SVG_PLACEHOLDER } from '../lib/imageFallbacks';

interface ProductModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

export function ProductModal({ product, isOpen, onClose }: ProductModalProps) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [imgSrc, setImgSrc] = useState(product.image);
  // 0 = primary, 1 = category fallback, 2 = SVG skeleton (never fails)
  const [fallbackLevel, setFallbackLevel] = useState(0);

  const handleImgError = useCallback(() => {
    if (fallbackLevel === 0) {
      setFallbackLevel(1);
      setImgSrc(getFallbackImage(product.subcategoryId, product.categoryId));
    } else if (fallbackLevel === 1) {
      setFallbackLevel(2);
      setImgSrc(SVG_PLACEHOLDER);
    }
    // level 2 is an inline data URI — it can never fail; no further action needed
  }, [fallbackLevel, product.subcategoryId, product.categoryId]);

  // Reset image state when product changes
  const handleOpen = () => {
    setImgSrc(product.image);
    setFallbackLevel(0);
  };

  const handleAddToCart = () => {
    addItem(product, quantity);
    onClose();
  };

  const handleBuyNow = () => {
    addItem(product, quantity);
    onClose();
    setTimeout(() => setIsCheckoutOpen(true), 300);
  };

  return (
    <>
      <AnimatePresence onExitComplete={handleOpen}>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 p-4 md:p-8 overflow-y-auto flex items-center justify-center cursor-pointer"
            >
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.95 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-background rounded-3xl w-full max-w-4xl overflow-hidden shadow-2xl flex flex-col md:flex-row relative cursor-default"
                dir="rtl"
              >
                <button
                  onClick={onClose}
                  className="absolute top-4 left-4 z-10 p-2 bg-background/80 backdrop-blur-md rounded-full hover:bg-muted transition-colors shadow-sm"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="w-full md:w-1/2 aspect-square md:aspect-auto bg-muted">
                  <img
                    src={imgSrc}
                    alt={product.nameEn}
                    onError={handleImgError}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="w-full md:w-1/2 p-6 md:p-10 flex flex-col">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center gap-1 bg-accent/10 px-2 py-1 rounded-md">
                        <Star className="w-4 h-4 fill-accent text-accent" />
                        <span className="font-outfit font-bold text-accent-foreground text-sm pt-0.5">{product.rating}</span>
                      </div>
                      <span className="text-muted-foreground font-outfit text-sm">({product.reviews} reviews)</span>
                    </div>

                    <h2 className="font-cairo font-bold text-3xl mb-1 text-foreground leading-tight">
                      {product.nameAr}
                    </h2>
                    <h3 className="font-outfit text-xl text-muted-foreground mb-6" dir="ltr">
                      {product.nameEn}
                    </h3>

                    <div className="mb-6">
                      <span className="font-outfit font-extrabold text-4xl text-primary">
                        {formatCurrency(product.price)}
                      </span>
                    </div>

                    <div className="space-y-4 mb-8">
                      <p className="font-cairo text-foreground leading-relaxed">
                        {product.descriptionAr}
                      </p>
                      <p className="font-outfit text-muted-foreground leading-relaxed" dir="ltr">
                        {product.descriptionEn}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4 mt-auto">
                    <div className="flex items-center justify-between p-3 border border-border rounded-xl">
                      <span className="font-cairo font-semibold">الكمية / Quantity</span>
                      <div className="flex items-center gap-4 bg-muted rounded-lg p-1">
                        <button
                          onClick={() => setQuantity(Math.max(1, quantity - 1))}
                          className="w-8 h-8 flex items-center justify-center bg-background rounded shadow-sm hover:text-primary"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="font-outfit font-bold w-6 text-center">{quantity}</span>
                        <button
                          onClick={() => setQuantity(quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center bg-background rounded shadow-sm hover:text-primary"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <button
                        onClick={handleAddToCart}
                        className="flex-1 py-4 bg-secondary text-secondary-foreground font-bold rounded-xl hover:bg-secondary/80 transition-colors flex flex-col items-center justify-center gap-1"
                      >
                        <span className="font-cairo text-sm flex items-center gap-2">
                          <ShoppingCart className="w-4 h-4" /> أضف للسلة
                        </span>
                        <span className="font-outfit text-[10px] opacity-70 uppercase tracking-wider">Add to Cart</span>
                      </button>
                      <button
                        onClick={handleBuyNow}
                        className="flex-1 py-4 bg-primary text-primary-foreground font-bold rounded-xl hover:bg-primary/90 transition-transform active:scale-[0.98] flex flex-col items-center justify-center gap-1 shadow-lg shadow-primary/20"
                      >
                        <span className="font-cairo text-sm flex items-center gap-2">
                          <CreditCard className="w-4 h-4" /> شراء الآن
                        </span>
                        <span className="font-outfit text-[10px] opacity-80 uppercase tracking-wider">Buy Now</span>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <CheckoutModal isOpen={isCheckoutOpen} onClose={() => setIsCheckoutOpen(false)} />
    </>
  );
}

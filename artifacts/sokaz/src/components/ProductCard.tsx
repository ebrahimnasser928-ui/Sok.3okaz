import { motion } from 'framer-motion';
import { Star, ShoppingCart } from 'lucide-react';
import { Product } from '../data/products';
import { formatCurrency } from '../lib/utils';
import { useCart } from '../context/CartContext';
import { useState, useCallback } from 'react';
import { ProductModal } from './ProductModal';
import { getFallbackImage, SVG_PLACEHOLDER } from '../lib/imageFallbacks';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const [isModalOpen, setIsModalOpen] = useState(false);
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

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem(product);
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem(product);
  };

  return (
    <>
      <motion.div
        whileHover={{ y: -5 }}
        className="group flex flex-col bg-card border border-border rounded-2xl overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300"
        onClick={() => setIsModalOpen(true)}
        dir="rtl"
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <img
            src={imgSrc}
            alt={product.nameEn}
            onError={handleImgError}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-3 right-3 bg-background/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 shadow-sm">
            <Star className="w-3.5 h-3.5 fill-accent text-accent" />
            <span className="text-xs font-bold font-outfit pt-0.5">{product.rating}</span>
          </div>
        </div>

        <div className="p-4 flex flex-col flex-1">
          <div className="mb-2 flex-1">
            <h3 className="font-cairo font-bold text-lg leading-tight text-foreground line-clamp-1 mb-1 group-hover:text-primary transition-colors">
              {product.nameAr}
            </h3>
            <p className="font-outfit text-sm text-muted-foreground line-clamp-1" dir="ltr">
              {product.nameEn}
            </p>
          </div>

          <div className="mb-4">
            <span className="font-outfit font-extrabold text-2xl text-primary block">
              {formatCurrency(product.price)}
            </span>
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleAddToCart}
              className="flex items-center justify-center p-3 bg-secondary text-secondary-foreground rounded-xl hover:bg-secondary/80 transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
            </button>
            <button
              onClick={handleBuyNow}
              className="flex-1 bg-primary text-primary-foreground font-bold rounded-xl hover:bg-primary/90 transition-colors flex flex-col items-center justify-center py-2"
            >
              <span className="font-cairo text-sm">شراء الآن</span>
              <span className="font-outfit text-[10px] opacity-80 uppercase tracking-wide">Buy Now</span>
            </button>
          </div>
        </div>
      </motion.div>

      <ProductModal
        product={product}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}

import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, Trash2, ArrowRight, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../lib/utils';
import { useState } from 'react';
import { CheckoutModal } from './CheckoutModal';

export function CartDrawer() {
  const { 
    items, 
    isCartOpen, 
    setIsCartOpen, 
    updateQuantity, 
    removeItem, 
    subtotal, 
    discount, 
    shippingFee, 
    total,
    couponCode,
    applyCoupon
  } = useCart();

  const [couponInput, setCouponInput] = useState(couponCode);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    applyCoupon(couponInput);
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setTimeout(() => setIsCheckoutOpen(true), 300);
  };

  return (
    <>
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 cursor-pointer"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full md:w-[450px] bg-background shadow-2xl z-50 flex flex-col"
              dir="rtl"
            >
              <div className="flex items-center justify-between p-6 border-b border-border bg-background">
                <div className="flex flex-col">
                  <span className="text-xl font-bold font-cairo">سلة المشتريات</span>
                  <span className="text-sm font-outfit font-light text-muted-foreground" dir="ltr">Shopping Cart</span>
                </div>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 bg-muted hover:bg-muted-foreground/20 rounded-full transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {items.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-4">
                  <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-4">
                    <ShoppingCart className="w-10 h-10 text-muted-foreground" />
                  </div>
                  <h3 className="font-cairo font-bold text-xl text-foreground">السلة فارغة</h3>
                  <p className="font-outfit text-muted-foreground">Your cart is currently empty.</p>
                  <button 
                    onClick={() => setIsCartOpen(false)}
                    className="mt-6 px-6 py-3 bg-primary text-primary-foreground font-bold rounded-xl hover:bg-primary/90 transition-colors"
                  >
                    مواصلة التسوق / Continue Shopping
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {items.map((item) => (
                      <div key={item.product.id} className="flex gap-4 bg-card border border-border p-3 rounded-2xl">
                        <div className="w-24 h-24 rounded-xl overflow-hidden bg-muted flex-shrink-0">
                          <img src={item.product.image} alt={item.product.nameEn} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 flex flex-col justify-between">
                          <div className="flex justify-between items-start gap-2">
                            <div>
                              <h4 className="font-cairo font-semibold text-sm line-clamp-1">{item.product.nameAr}</h4>
                              <p className="font-outfit text-xs text-muted-foreground line-clamp-1" dir="ltr">{item.product.nameEn}</p>
                            </div>
                            <button 
                              onClick={() => removeItem(item.product.id)}
                              className="text-muted-foreground hover:text-destructive transition-colors p-1"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          
                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center gap-3 bg-muted rounded-lg p-1">
                              <button 
                                onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                className="w-6 h-6 flex items-center justify-center bg-background rounded shadow-sm"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="font-outfit font-medium text-sm w-4 text-center">{item.quantity}</span>
                              <button 
                                onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                className="w-6 h-6 flex items-center justify-center bg-background rounded shadow-sm"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <span className="font-outfit font-bold text-primary">
                              {formatCurrency(item.product.price * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="p-6 border-t border-border bg-background space-y-4">
                    <form onSubmit={handleApplyCoupon} className="flex gap-2">
                      <input 
                        type="text" 
                        placeholder="كود الخصم / Coupon code (SOKAZ10)"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        className="flex-1 px-4 py-2 border border-border rounded-xl focus:outline-none focus:border-primary font-outfit uppercase"
                        dir="ltr"
                      />
                      <button 
                        type="submit"
                        className="px-4 py-2 bg-secondary text-secondary-foreground font-bold rounded-xl whitespace-nowrap hover:bg-secondary/80"
                      >
                        تطبيق / Apply
                      </button>
                    </form>

                    <div className="space-y-2 text-sm font-outfit">
                      <div className="flex justify-between text-muted-foreground">
                        <span>المجموع الفرعي / Subtotal</span>
                        <span>{formatCurrency(subtotal)}</span>
                      </div>
                      {discount > 0 && (
                        <div className="flex justify-between text-primary">
                          <span>الخصم / Discount</span>
                          <span>-{formatCurrency(discount)}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-muted-foreground">
                        <span>الشحن / Shipping</span>
                        <span>{shippingFee === 0 ? 'مجانًا / Free' : formatCurrency(shippingFee)}</span>
                      </div>
                      <div className="pt-2 border-t border-border flex justify-between font-bold text-lg text-foreground">
                        <span className="font-cairo">الإجمالي / Total</span>
                        <span>{formatCurrency(total)}</span>
                      </div>
                    </div>

                    <button 
                      onClick={handleCheckout}
                      className="w-full py-4 bg-primary text-primary-foreground font-bold rounded-xl hover:bg-primary/90 transition-transform active:scale-[0.98] flex items-center justify-center gap-2"
                    >
                      <span className="font-cairo text-lg">إتمام الطلب</span>
                      <span className="font-outfit font-normal">/ Checkout</span>
                    </button>
                  </div>
                </>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <CheckoutModal isOpen={isCheckoutOpen} onClose={() => setIsCheckoutOpen(false)} />
    </>
  );
}

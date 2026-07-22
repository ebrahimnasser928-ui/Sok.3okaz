import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CreditCard, Banknote, MapPin, Truck, CheckCircle2, Shield, Loader2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../lib/utils';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type Step = 'payment-method' | 'credit-card' | 'summary' | 'success';
type CaptchaState = 'idle' | 'verifying' | 'verified';

export function CheckoutModal({ isOpen, onClose }: CheckoutModalProps) {
  const { total, subtotal, shippingFee, discount, items, clearCart } = useCart();
  const [step, setStep] = useState<Step>('payment-method');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'card'>('cod');
  
  // Card details state
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [isFlipped, setIsFlipped] = useState(false);

  // CAPTCHA state
  const [captchaState, setCaptchaState] = useState<CaptchaState>('idle');

  // Reset captcha when reaching summary step
  useEffect(() => {
    if (step === 'summary') setCaptchaState('idle');
  }, [step]);

  const handleCaptchaClick = () => {
    if (captchaState !== 'idle') return;
    setCaptchaState('verifying');
    const delay = 1000 + Math.random() * 800;
    setTimeout(() => setCaptchaState('verified'), delay);
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    return parts.length ? parts.join(' ') : value;
  };

  const handleNext = () => {
    if (step === 'payment-method') {
      setStep(paymentMethod === 'card' ? 'credit-card' : 'summary');
    } else if (step === 'credit-card') {
      setStep('summary');
    } else if (step === 'summary') {
      setStep('success');
      clearCart();
    }
  };

  const resetAndClose = () => {
    setStep('payment-method');
    setPaymentMethod('cod');
    setCaptchaState('idle');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-md cursor-pointer"
          />
          
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            className="bg-background w-full max-w-xl rounded-3xl shadow-2xl overflow-hidden relative z-10 flex flex-col"
            dir="rtl"
          >
            {step !== 'success' && (
              <div className="flex items-center justify-between p-6 border-b border-border bg-primary text-primary-foreground">
                <div>
                  <h2 className="font-cairo font-bold text-xl">إتمام الطلب</h2>
                  <p className="font-outfit text-xs opacity-80" dir="ltr">Checkout</p>
                </div>
                <button onClick={resetAndClose} className="p-2 hover:bg-black/10 rounded-full transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>
            )}

            <div className="p-6 max-h-[80vh] overflow-y-auto">
              
              {/* STEP 1: Payment Method */}
              {step === 'payment-method' && (
                <div className="space-y-6 animate-in fade-in zoom-in-95">
                  <div className="text-center mb-8">
                    <h3 className="font-cairo font-bold text-2xl text-foreground">اختر طريقة الدفع</h3>
                    <p className="font-outfit text-muted-foreground mt-1" dir="ltr">Select Payment Method</p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <button
                      onClick={() => setPaymentMethod('cod')}
                      className={`p-6 rounded-2xl border-2 flex flex-col items-center gap-4 transition-all ${
                        paymentMethod === 'cod' 
                          ? 'border-primary bg-primary/5 text-primary' 
                          : 'border-border bg-card text-foreground hover:border-primary/50'
                      }`}
                      data-testid="button-payment-cod"
                    >
                      <Banknote className="w-10 h-10" />
                      <div className="text-center">
                        <span className="font-cairo font-bold block text-lg">الدفع عند الاستلام</span>
                        <span className="font-outfit text-sm opacity-70" dir="ltr">Cash on Delivery</span>
                      </div>
                    </button>
                    
                    <button
                      onClick={() => setPaymentMethod('card')}
                      className={`p-6 rounded-2xl border-2 flex flex-col items-center gap-4 transition-all ${
                        paymentMethod === 'card' 
                          ? 'border-primary bg-primary/5 text-primary' 
                          : 'border-border bg-card text-foreground hover:border-primary/50'
                      }`}
                      data-testid="button-payment-card"
                    >
                      <CreditCard className="w-10 h-10" />
                      <div className="text-center">
                        <span className="font-cairo font-bold block text-lg">بطاقة ائتمان</span>
                        <span className="font-outfit text-sm opacity-70" dir="ltr">Credit Card</span>
                      </div>
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2a: Credit Card Input */}
              {step === 'credit-card' && (
                <div className="space-y-8 animate-in fade-in slide-in-from-right-8">
                  <div className="perspective-1000">
                    <motion.div
                      animate={{ rotateY: isFlipped ? 180 : 0 }}
                      transition={{ duration: 0.6, type: 'spring' }}
                      className="w-full h-48 bg-gradient-to-br from-primary to-emerald-900 rounded-2xl p-6 text-white shadow-xl relative preserve-3d"
                      dir="ltr"
                    >
                      {!isFlipped ? (
                        <div className="flex flex-col h-full justify-between backface-hidden">
                          <div className="flex justify-between items-center">
                            <CreditCard className="w-8 h-8 opacity-80" />
                            <div className="text-lg font-bold italic tracking-wider">sokaz.</div>
                          </div>
                          <div>
                            <div className="font-outfit text-2xl tracking-[0.2em] mb-2 drop-shadow-md">
                              {cardNumber || '•••• •••• •••• ••••'}
                            </div>
                            <div className="flex justify-between text-sm font-outfit uppercase opacity-80">
                              <span>Card Holder</span>
                              <span>{expiry || 'MM/YY'}</span>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col h-full justify-center backface-hidden [transform:rotateY(180deg)]">
                          <div className="w-full h-10 bg-black/40 mb-4 -mx-6" style={{ width: 'calc(100% + 3rem)' }}></div>
                          <div className="bg-white/20 p-2 text-right rounded">
                            <span className="font-mono text-lg">{cvv || '•••'}</span>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  </div>

                  <div className="space-y-4" dir="ltr">
                    <div>
                      <label className="text-sm font-outfit font-medium text-muted-foreground mb-1 block">Card Number</label>
                      <input 
                        type="text" 
                        maxLength={19}
                        value={cardNumber}
                        onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                        onFocus={() => setIsFlipped(false)}
                        className="w-full p-3 bg-muted border border-border rounded-xl focus:border-primary outline-none font-mono text-lg"
                        placeholder="0000 0000 0000 0000"
                        data-testid="input-card-number"
                      />
                    </div>
                    <div className="flex gap-4">
                      <div className="flex-1">
                        <label className="text-sm font-outfit font-medium text-muted-foreground mb-1 block">Expiry</label>
                        <input 
                          type="text" 
                          maxLength={5}
                          value={expiry}
                          onChange={(e) => {
                            let val = e.target.value.replace(/\D/g, '');
                            if (val.length >= 3) val = val.slice(0, 2) + '/' + val.slice(2);
                            setExpiry(val);
                          }}
                          onFocus={() => setIsFlipped(false)}
                          className="w-full p-3 bg-muted border border-border rounded-xl focus:border-primary outline-none font-mono text-lg"
                          placeholder="MM/YY"
                          data-testid="input-card-expiry"
                        />
                      </div>
                      <div className="flex-1">
                        <label className="text-sm font-outfit font-medium text-muted-foreground mb-1 block">CVV</label>
                        <input 
                          type="text" 
                          maxLength={3}
                          value={cvv}
                          onChange={(e) => setCvv(e.target.value.replace(/\D/g, ''))}
                          onFocus={() => setIsFlipped(true)}
                          onBlur={() => setIsFlipped(false)}
                          className="w-full p-3 bg-muted border border-border rounded-xl focus:border-primary outline-none font-mono text-lg"
                          placeholder="123"
                          data-testid="input-card-cvv"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: Summary & Map */}
              {step === 'summary' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-8">
                  
                  {/* Delivery Map Simulation */}
                  <div className="relative w-full h-32 bg-muted rounded-2xl overflow-hidden border border-border flex items-center justify-center">
                    <div className="absolute inset-0 opacity-20 pointer-events-none" style={{
                      backgroundImage: 'radial-gradient(hsl(var(--border)) 1px, transparent 1px)',
                      backgroundSize: '20px 20px'
                    }}></div>
                    
                    <div className="relative w-full max-w-sm flex items-center justify-between px-8 z-10">
                      <div className="flex flex-col items-center">
                        <div className="w-8 h-8 bg-primary/20 text-primary rounded-full flex items-center justify-center mb-2">
                          <MapPin className="w-4 h-4" />
                        </div>
                        <span className="font-cairo text-xs font-bold text-muted-foreground">المستودع</span>
                      </div>
                      
                      <div className="flex-1 h-0.5 bg-border mx-4 relative">
                        <motion.div 
                          initial={{ left: 0 }}
                          animate={{ left: '100%' }}
                          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                          className="absolute top-1/2 -translate-y-1/2 -ml-3 text-primary"
                        >
                          <Truck className="w-6 h-6 fill-background" />
                        </motion.div>
                      </div>

                      <div className="flex flex-col items-center">
                        <div className="w-8 h-8 bg-accent/20 text-accent-foreground rounded-full flex items-center justify-center mb-2 shadow-sm">
                          <MapPin className="w-4 h-4 fill-accent" />
                        </div>
                        <span className="font-cairo text-xs font-bold text-foreground">وجهتك</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-card border border-border rounded-2xl p-5 space-y-4">
                    <h4 className="font-cairo font-bold text-lg mb-2">ملخص الطلب / Order Summary</h4>
                    <div className="space-y-2 max-h-32 overflow-y-auto pr-2">
                      {items.map(item => (
                        <div key={item.product.id} className="flex justify-between items-center text-sm">
                          <span className="font-cairo line-clamp-1 flex-1">{item.quantity}x {item.product.nameAr}</span>
                          <span className="font-outfit font-medium pl-4">{formatCurrency(item.product.price * item.quantity)}</span>
                        </div>
                      ))}
                    </div>
                    
                    <div className="border-t border-border pt-4 space-y-2 text-sm font-outfit">
                      <div className="flex justify-between text-muted-foreground">
                        <span>المجموع / Subtotal</span>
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
                      <div className="pt-2 border-t border-border flex justify-between font-bold text-xl text-foreground">
                        <span className="font-cairo">الإجمالي / Total</span>
                        <span>{formatCurrency(total)}</span>
                      </div>
                    </div>
                  </div>

                  {/* CAPTCHA */}
                  <div
                    className="border border-border rounded-2xl p-4 bg-card flex items-center justify-between cursor-pointer select-none"
                    onClick={handleCaptchaClick}
                    data-testid="captcha-checkbox"
                  >
                    <div className="flex items-center gap-4">
                      {/* Checkbox area */}
                      <div className="w-8 h-8 rounded-md border-2 border-border bg-background flex items-center justify-center flex-shrink-0 overflow-hidden">
                        <AnimatePresence mode="wait">
                          {captchaState === 'idle' && (
                            <motion.span key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="w-5 h-5" />
                          )}
                          {captchaState === 'verifying' && (
                            <motion.div key="spin" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                              <Loader2 className="w-5 h-5 text-primary animate-spin" />
                            </motion.div>
                          )}
                          {captchaState === 'verified' && (
                            <motion.div key="check" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ type: 'spring', damping: 12 }}>
                              <CheckCircle2 className="w-6 h-6 text-primary" />
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      <div className="text-right">
                        <p className="font-cairo font-semibold text-foreground">أنا لست برنامج روبوت</p>
                        <p className="font-outfit text-xs text-muted-foreground" dir="ltr">I'm not a robot</p>
                      </div>
                    </div>

                    <div className="flex flex-col items-center gap-1 flex-shrink-0">
                      <Shield className="w-8 h-8 text-muted-foreground/50" />
                      <span className="font-outfit text-[9px] text-muted-foreground/50 text-center leading-tight">reCAPTCHA<br/>Privacy · Terms</span>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 4: Success */}
              {step === 'success' && (
                <div className="py-12 flex flex-col items-center justify-center text-center space-y-6 animate-in zoom-in">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', damping: 15 }}
                  >
                    <CheckCircle2 className="w-24 h-24 text-primary" />
                  </motion.div>
                  
                  <div>
                    <h2 className="font-cairo font-bold text-3xl text-foreground mb-2">تم تأكيد طلبك بنجاح!</h2>
                    <p className="font-outfit text-lg text-muted-foreground" dir="ltr">Order placed successfully!</p>
                  </div>

                  <div className="bg-muted p-4 rounded-xl w-full max-w-sm">
                    <div className="font-outfit text-sm text-muted-foreground mb-1">Order Number / رقم الطلب</div>
                    <div className="font-mono text-xl font-bold tracking-widest text-primary">
                      #{Math.floor(10000000 + Math.random() * 90000000)}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-muted-foreground bg-primary/5 px-4 py-2 rounded-full border border-primary/20">
                    <Truck className="w-4 h-4 text-primary" />
                    <span className="font-cairo font-medium">التوصيل المتوقع: ٢-٣ أيام عمل</span>
                  </div>

                  <button 
                    onClick={resetAndClose}
                    className="mt-4 px-8 py-3 bg-primary text-primary-foreground font-bold rounded-xl hover:bg-primary/90 transition-colors w-full max-w-sm"
                    data-testid="button-back-home"
                  >
                    <span className="font-cairo">العودة للرئيسية / Back to Home</span>
                  </button>
                </div>
              )}

            </div>

            {/* Footer Buttons */}
            {step !== 'success' && (
              <div className="p-6 border-t border-border bg-muted/30 flex gap-4 mt-auto">
                {step === 'summary' ? (
                  <>
                    <button 
                      onClick={resetAndClose}
                      className="flex-1 py-4 bg-card border border-border text-foreground font-bold rounded-xl hover:bg-muted transition-colors"
                      data-testid="button-cancel-order"
                    >
                      <span className="font-cairo">تجاهل / Cancel</span>
                    </button>
                    <button 
                      onClick={handleNext}
                      disabled={captchaState !== 'verified'}
                      className="flex-1 py-4 bg-primary text-primary-foreground font-bold rounded-xl hover:bg-primary/90 transition-transform active:scale-[0.98] shadow-lg shadow-primary/20 disabled:opacity-40 disabled:pointer-events-none disabled:cursor-not-allowed"
                      data-testid="button-confirm-order"
                    >
                      <span className="font-cairo">تأكيد الطلب / Confirm</span>
                    </button>
                  </>
                ) : (
                  <button 
                    onClick={handleNext}
                    disabled={step === 'credit-card' && (cardNumber.length < 16 || expiry.length < 5 || cvv.length < 3)}
                    className="w-full py-4 bg-primary text-primary-foreground font-bold rounded-xl hover:bg-primary/90 transition-transform active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none"
                    data-testid="button-checkout-continue"
                  >
                    <span className="font-cairo text-lg">متابعة / Continue</span>
                  </button>
                )}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

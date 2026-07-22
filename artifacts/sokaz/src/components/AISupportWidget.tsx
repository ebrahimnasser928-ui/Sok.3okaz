import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Bot, Phone, Clock, ChevronDown } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  time: string;
}

const getTime = () => new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });

const AI_RESPONSES: Array<{ keywords: string[]; response: string }> = [
  {
    keywords: ['طلب', 'order', 'تتبع', 'track', 'أين', 'وين'],
    response: `أهلاً بك في سوق عكاظ! 😊\n\nلتتبع طلبك، يُرجى التوجه إلى قسم "طلباتي" في حسابك وإدخال رقم الطلب. عادةً ما يصل الطلب خلال **2-3 أيام عمل** من تاريخ التأكيد.\n\nهل تريد مساعدة في شيء آخر؟`
  },
  {
    keywords: ['استرداد', 'refund', 'رجوع', 'إرجاع', 'مرتجع', 'return'],
    response: `سياسة الاسترداد لدينا تتيح لك إرجاع المنتج خلال **14 يوم** من تاريخ الاستلام بشرط أن يكون في حالته الأصلية.\n\nخطوات الإرجاع:\n1. تواصل معنا على الخط الساخن 19999\n2. أرسل صورة المنتج\n3. سيتم استرداد المبلغ خلال 5-7 أيام عمل\n\nهل تحتاج مساعدة إضافية؟`
  },
  {
    keywords: ['تالف', 'مكسور', 'خراب', 'damage', 'broken', 'damaged'],
    response: `نأسف جداً لسماع ذلك! 😟\n\nفي حالة وصول المنتج تالفاً، يُرجى:\n1. التقاط صور واضحة للمنتج التالف\n2. الإبلاغ خلال **48 ساعة** من الاستلام\n3. التواصل عبر الخط الساخن **19999**\n\nسنقوم فوراً باستبدال المنتج أو استرداد المبلغ بالكامل. نعتذر عن هذا الإزعاج.`
  },
  {
    keywords: ['توصيل', 'delivery', 'شحن', 'shipping', 'تأخير', 'delay'],
    response: `مواعيد التوصيل المعتادة:\n• **القاهرة والجيزة**: 1-2 يوم عمل\n• **المحافظات الكبرى**: 2-3 أيام عمل\n• **المحافظات النائية**: 3-5 أيام عمل\n\nفي حالة التأخير عن المدة المحددة، نعوضك بـ **كوبون خصم 10%** على طلبك القادم تلقائياً. 🎁`
  },
  {
    keywords: ['دفع', 'payment', 'بطاقة', 'card', 'فيزا', 'visa', 'مشتريات'],
    response: `وسائل الدفع المتاحة في سوق عكاظ:\n• 💳 بطاقات فيزا وماستركارد\n• 💵 الدفع عند الاستلام (كاش)\n• 📱 فودافون كاش وإنستاباي\n\nجميع معاملاتك محمية بتشفير SSL 256-bit. لمساعدة إضافية، اتصل بنا على **19999**.`
  },
  {
    keywords: ['سعر', 'price', 'خصم', 'discount', 'عرض', 'offer', 'كوبون', 'coupon'],
    response: `استخدم كود الخصم **SOKAZ10** للحصول على خصم 10% على جميع المنتجات! 🎉\n\nكما يمكنك الاشتراك في نشرتنا البريدية للحصول على أحدث العروض والتخفيضات الحصرية قبل الجميع.`
  },
  {
    keywords: ['مرحبا', 'hello', 'hi', 'هلو', 'أهلا', 'السلام'],
    response: `أهلاً وسهلاً بك في سوق عكاظ! 👋\n\nأنا المساعد الذكي لخدمة العملاء. يمكنني مساعدتك في:\n• تتبع الطلبات\n• سياسة الإرجاع والاسترداد\n• استفسارات الدفع والشحن\n• شكاوى المنتجات\n\nكيف يمكنني خدمتك اليوم؟`
  },
  {
    keywords: ['شكوى', 'complaint', 'مشكلة', 'problem', 'issue'],
    response: `نأخذ جميع الشكاوى على محمل الجد! 🙏\n\nيمكنك تقديم شكواك عبر:\n• **الخط الساخن**: 19999 (متاح 24/7)\n• **البريد الإلكتروني**: support@sokaz.com\n• **الواتساب**: 01099999999\n\nسيتم التواصل معك خلال **ساعتين** من وقت تلقي الشكوى.`
  },
];

const DEFAULT_RESPONSE = `شكراً لتواصلك مع سوق عكاظ! 🌟\n\nسيتم توجيه استفسارك لأحد ممثلي خدمة العملاء المتخصصين. في الوقت الراهن، يمكنك التواصل معنا مباشرة على:\n\n📞 **الخط الساخن: 19999**\n🕐 مواعيد العمل: من 9 ص حتى 11 م (كل أيام الأسبوع)`;

function getAIResponse(input: string): string {
  const lower = input.toLowerCase();
  for (const rule of AI_RESPONSES) {
    if (rule.keywords.some(k => lower.includes(k))) {
      return rule.response;
    }
  }
  return DEFAULT_RESPONSE;
}

export function AISupportWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '0',
      role: 'assistant',
      text: 'مرحباً بك في سوق عكاظ! 👋\n\nأنا مساعدك الذكي لخدمة العملاء. كيف يمكنني مساعدتك اليوم؟',
      time: getTime()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
    }
  }, [messages, isOpen]);

  const sendMessage = () => {
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMsg: Message = { id: Date.now().toString(), role: 'user', text: trimmed, time: getTime() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response = getAIResponse(trimmed);
      setIsTyping(false);
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        text: response,
        time: getTime()
      }]);
    }, 1200 + Math.random() * 800);
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[90] flex flex-col items-end gap-3">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25 }}
            className="w-[360px] max-w-[calc(100vw-2rem)] bg-background rounded-3xl shadow-2xl border border-border overflow-hidden flex flex-col"
            style={{ height: '520px' }}
            dir="rtl"
          >
            {/* Header */}
            <div className="bg-primary text-primary-foreground p-4 flex items-center justify-between flex-shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary-foreground/20 rounded-full flex items-center justify-center">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-cairo font-bold text-base">مساعد سوق عكاظ</h3>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="font-outfit text-xs opacity-80">متاح الآن</span>
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-1.5 hover:bg-primary-foreground/20 rounded-full transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Hotline Banner */}
            <div className="bg-primary/5 border-b border-primary/10 px-4 py-2.5 flex items-center gap-3 text-sm flex-shrink-0">
              <Phone className="w-4 h-4 text-primary flex-shrink-0" />
              <div>
                <span className="font-cairo font-bold text-primary">الخط الساخن: 19999</span>
                <span className="text-muted-foreground mx-2">|</span>
                <Clock className="w-3 h-3 inline text-muted-foreground" />
                <span className="font-outfit text-muted-foreground mr-1">٩ ص – ١١ م يومياً</span>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-muted/20">
              {messages.map(msg => (
                <div key={msg.id} className={`flex flex-col gap-1 ${msg.role === 'user' ? 'items-start' : 'items-end'}`}>
                  <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'bg-primary text-primary-foreground rounded-tr-sm'
                      : 'bg-background border border-border text-foreground rounded-tl-sm shadow-sm'
                  }`}>
                    <span className="font-cairo">{msg.text}</span>
                  </div>
                  <span className="font-outfit text-[10px] text-muted-foreground px-1">{msg.time}</span>
                </div>
              ))}

              {isTyping && (
                <div className="flex items-end gap-2 justify-end">
                  <div className="bg-background border border-border rounded-2xl rounded-tl-sm px-4 py-3">
                    <div className="flex gap-1 items-center h-4">
                      {[0, 1, 2].map(i => (
                        <motion.span
                          key={i}
                          className="w-2 h-2 bg-primary rounded-full"
                          animate={{ y: [0, -4, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-border bg-background flex-shrink-0">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={handleKey}
                  placeholder="اكتب رسالتك هنا..."
                  className="flex-1 px-4 py-2.5 rounded-xl border border-border bg-muted/50 focus:outline-none focus:border-primary text-sm font-cairo"
                  dir="rtl"
                />
                <motion.button
                  whileTap={{ scale: 0.92 }}
                  onClick={sendMessage}
                  disabled={!input.trim()}
                  className="w-10 h-10 bg-primary text-primary-foreground rounded-xl flex items-center justify-center disabled:opacity-40 disabled:pointer-events-none flex-shrink-0"
                >
                  <Send className="w-4 h-4 rotate-180" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FAB Button */}
      <motion.button
        onClick={() => setIsOpen(o => !o)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 bg-primary text-primary-foreground rounded-full shadow-xl shadow-primary/30 flex items-center justify-center relative"
        data-testid="button-ai-support"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <ChevronDown className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div key="open" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }}>
              <Bot className="w-6 h-6" />
            </motion.div>
          )}
        </AnimatePresence>
        {!isOpen && (
          <span className="absolute -top-1 -left-1 w-4 h-4 bg-green-500 rounded-full border-2 border-background animate-pulse" />
        )}
      </motion.button>
    </div>
  );
}

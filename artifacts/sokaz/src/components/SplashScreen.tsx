import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function SplashScreen() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 30000); // 30 seconds as requested
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
          onClick={() => setIsVisible(false)}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-primary text-primary-foreground cursor-pointer"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-center"
          >
            <h1 className="text-6xl md:text-8xl font-bold font-cairo mb-4 tracking-tight drop-shadow-sm">
              سوق عكاز يرحب بكم
            </h1>
            <p className="text-xl md:text-2xl font-outfit font-light tracking-widest uppercase opacity-90">
              Welcome to sok 3okaz
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: 2, duration: 1 }}
            className="absolute bottom-12 text-sm font-outfit tracking-widest"
          >
            TAP ANYWHERE TO CONTINUE
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

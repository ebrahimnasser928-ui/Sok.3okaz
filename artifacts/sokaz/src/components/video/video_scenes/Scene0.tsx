import { motion } from 'framer-motion';

export function Scene0() {
  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center text-center bg-[#0A0A0A]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#C9A84C]/20 via-[#0A0A0A] to-[#0A0A0A]"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 3, ease: 'easeOut' }}
      />
      
      <motion.div
        initial={{ y: 50, opacity: 0, scale: 0.9 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="z-10"
      >
        <h1 className="text-8xl font-bold font-cairo text-[#C9A84C] mb-6 drop-shadow-lg" dir="rtl">
          سوق عكاظ
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2, ease: 'easeOut' }}
          className="text-3xl text-white/90 font-cairo tracking-wide"
          dir="rtl"
        >
          السوق الفاخر الأول في مصر
        </motion.p>
      </motion.div>
      
      {/* Decorative lines */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-[1px] h-32 bg-gradient-to-b from-transparent via-[#C9A84C]/50 to-transparent"
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: 128, opacity: 1 }}
        transition={{ duration: 1.5, delay: 1 }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-[1px] h-32 bg-gradient-to-t from-transparent via-[#C9A84C]/50 to-transparent"
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: 128, opacity: 1 }}
        transition={{ duration: 1.5, delay: 1.5 }}
      />
    </motion.div>
  );
}

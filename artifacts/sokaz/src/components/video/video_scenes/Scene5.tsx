import { motion } from 'framer-motion';

export function Scene5() {
  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center text-center bg-[#0A0A0A]"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, filter: 'blur(20px)' }}
      transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#C9A84C]/10 via-[#0A0A0A] to-[#0A0A0A]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
      />
      
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.5 }}
        className="z-10 flex flex-col items-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1, delay: 1, type: 'spring' }}
          className="w-24 h-24 rounded-full border-2 border-[#C9A84C] flex items-center justify-center mb-8"
        >
          <span className="text-4xl text-[#C9A84C] font-cairo font-bold">ع</span>
        </motion.div>
        
        <h2 className="text-7xl font-bold font-cairo text-white mb-6 drop-shadow-xl" dir="rtl">
          تسوق <span className="text-[#C9A84C]">بفخامة</span>
        </h2>
        <p className="text-2xl text-[#C9A84C] font-cairo" dir="rtl">
          sok3okaz.com
        </p>
      </motion.div>
      
      {/* Sweeping light effect */}
      <motion.div
        className="absolute inset-0 z-20 pointer-events-none"
        initial={{ x: '-100%', opacity: 0 }}
        animate={{ x: '100%', opacity: 0.2 }}
        transition={{ duration: 2.5, delay: 1.5, ease: 'easeInOut' }}
        style={{
          background: 'linear-gradient(90deg, transparent, #C9A84C, transparent)',
          mixBlendMode: 'overlay'
        }}
      />
    </motion.div>
  );
}

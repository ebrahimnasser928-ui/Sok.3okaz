import { motion } from 'framer-motion';

export function Scene4() {
  return (
    <motion.div
      className="absolute inset-0 flex items-center justify-between px-24 bg-[#0A0A0A] overflow-hidden"
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="z-20 w-1/2" dir="rtl">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="h-[2px] w-24 bg-[#C9A84C] mb-8 origin-right"
        />
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="text-6xl font-bold font-cairo text-white mb-4 leading-tight drop-shadow-md"
        >
          بقالة <span className="text-[#C9A84C]">فاخرة</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="text-2xl text-white/70 font-cairo"
        >
          مذاق استثنائي لا يُنسى
        </motion.p>
      </div>

      <div className="relative z-10 w-1/2 h-full flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: -50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6 }}
          className="absolute z-10 w-[280px] h-[350px] right-20 top-20"
        >
          <img 
            src={`${import.meta.env.BASE_URL}iranian-saffron.webp`} 
            alt="Saffron" 
            className="w-full h-full object-cover rounded-xl shadow-2xl border border-white/5"
          />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8, x: 50 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1.2, delay: 1 }}
          className="absolute z-20 w-[220px] h-[280px] left-10 bottom-20"
        >
          <img 
            src={`${import.meta.env.BASE_URL}sinai-honey.jpg`} 
            alt="Sinai Honey" 
            className="w-full h-full object-cover rounded-xl shadow-2xl border border-[#C9A84C]/20"
          />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.4 }}
          className="absolute z-30 w-[200px] h-[250px] right-10 bottom-10"
        >
          <img 
            src={`${import.meta.env.BASE_URL}arabic-coffee-blend.jpg`} 
            alt="Arabic Coffee" 
            className="w-full h-full object-cover rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] border border-white/10"
          />
        </motion.div>
      </div>
    </motion.div>
  );
}

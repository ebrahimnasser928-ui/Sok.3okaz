import { motion } from 'framer-motion';

export function Scene2() {
  return (
    <motion.div
      className="absolute inset-0 flex items-center justify-between px-24 bg-[#0A0A0A] overflow-hidden"
      initial={{ opacity: 0, scale: 1.05 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, y: 100, filter: 'blur(10px)' }}
      transition={{ duration: 1.2 }}
    >
      <motion.div 
        className="absolute right-0 top-0 w-1/2 h-full bg-[#C9A84C]/5"
        initial={{ skewX: 20, x: '100%' }}
        animate={{ skewX: 0, x: 0 }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
      />
      
      <div className="relative z-10 w-1/2 h-full flex items-center justify-center">
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.4, type: 'spring' }}
          className="absolute z-10 left-10 top-20 w-[300px] h-[350px]"
        >
          <img 
            src={`${import.meta.env.BASE_URL}gucci-gg-marmont.jpg`} 
            alt="Gucci Bag" 
            className="w-full h-full object-cover rounded-lg shadow-2xl border border-white/10"
          />
        </motion.div>
        
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.8, type: 'spring' }}
          className="absolute z-20 right-10 bottom-20 w-[350px] h-[450px]"
        >
          <img 
            src={`${import.meta.env.BASE_URL}moroccan-kaftan.webp`} 
            alt="Moroccan Kaftan" 
            className="w-full h-full object-cover rounded-lg shadow-[0_20px_50px_rgba(201,168,76,0.1)] border border-[#C9A84C]/20"
          />
        </motion.div>
      </div>

      <div className="z-30 w-1/2 text-right flex flex-col items-end" dir="rtl">
        <motion.h2
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="text-6xl font-bold font-cairo text-white mb-4 leading-tight drop-shadow-md"
        >
          أزياء <span className="text-[#C9A84C]">وحقائب</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="text-2xl text-white/70 font-cairo"
        >
          تصاميم حصرية لإطلالة فريدة
        </motion.p>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 100 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          className="h-[2px] bg-[#C9A84C] mt-8"
        />
      </div>

    </motion.div>
  );
}

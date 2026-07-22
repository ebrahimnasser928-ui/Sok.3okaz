import { motion } from 'framer-motion';

export function Scene1() {
  return (
    <motion.div
      className="absolute inset-0 flex items-center justify-between px-24 bg-[#0A0A0A] overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, x: -100, filter: 'blur(10px)' }}
      transition={{ duration: 1 }}
    >
      <motion.div 
        className="absolute inset-0 bg-[#C9A84C]/5"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
      />
      
      <div className="z-10 w-1/2" dir="rtl">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 100 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="h-[2px] bg-[#C9A84C] mb-8"
        />
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="text-6xl font-bold font-cairo text-white mb-4 leading-tight drop-shadow-md"
        >
          ساعات <span className="text-[#C9A84C]">فاخرة</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="text-2xl text-white/70 font-cairo"
        >
          أرقى الماركات العالمية بين يديك
        </motion.p>
      </div>

      <div className="relative z-10 w-1/2 h-full flex items-center justify-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0, rotateY: 30 }}
          animate={{ scale: 1, opacity: 1, rotateY: 0 }}
          transition={{ duration: 1.5, delay: 0.5, type: 'spring', stiffness: 100, damping: 20 }}
          className="relative w-[400px] h-[500px]"
          style={{ perspective: 1000 }}
        >
          <img 
            src={`${import.meta.env.BASE_URL}patek-nautilus-5711.webp`} 
            alt="Patek Nautilus" 
            className="absolute inset-0 w-full h-full object-cover rounded-xl shadow-[0_20px_50px_rgba(201,168,76,0.15)]"
          />
          <div className="absolute inset-0 rounded-xl ring-1 ring-[#C9A84C]/30" />
        </motion.div>

        <motion.div
          initial={{ scale: 0.8, opacity: 0, x: -50, y: 100 }}
          animate={{ scale: 1, opacity: 1, x: -100, y: 150 }}
          transition={{ duration: 1.5, delay: 1.2, type: 'spring', stiffness: 100, damping: 20 }}
          className="absolute z-20 w-[250px] h-[300px]"
        >
          <img 
            src={`${import.meta.env.BASE_URL}rolex-daytona.jpg`} 
            alt="Rolex Daytona" 
            className="absolute inset-0 w-full h-full object-cover rounded-xl shadow-[0_20px_40px_rgba(0,0,0,0.5)] border border-[#C9A84C]/20"
          />
        </motion.div>
      </div>
    </motion.div>
  );
}

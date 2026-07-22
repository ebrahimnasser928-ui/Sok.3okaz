import { motion } from 'framer-motion';

export function Scene3() {
  return (
    <motion.div
      className="absolute inset-0 flex items-center justify-center bg-[#0A0A0A] overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
      transition={{ duration: 1 }}
    >
      <motion.div 
        className="absolute inset-0"
        initial={{ scale: 1.2, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.4 }}
        transition={{ duration: 4, ease: 'easeOut' }}
      >
        <img 
          src={`${import.meta.env.BASE_URL}persian-rug.webp`} 
          alt="Persian Rug Background" 
          className="w-full h-full object-cover opacity-30 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/50 to-[#0A0A0A]" />
      </motion.div>
      
      <div className="z-20 flex flex-col items-center text-center" dir="rtl">
        <motion.div
          initial={{ scale: 0.8, opacity: 0, rotateZ: -10 }}
          animate={{ scale: 1, opacity: 1, rotateZ: 0 }}
          transition={{ duration: 1.5, delay: 0.5, type: 'spring' }}
          className="relative w-[300px] h-[400px] mb-12"
        >
          <img 
            src={`${import.meta.env.BASE_URL}arabian-dagger.jpg`} 
            alt="Arabian Dagger" 
            className="w-full h-full object-cover rounded-md shadow-2xl ring-1 ring-[#C9A84C]/50"
          />
          <motion.div 
            className="absolute -inset-4 border border-[#C9A84C]/30 rounded-lg"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
          />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="text-6xl font-bold font-cairo text-white mb-4 drop-shadow-lg"
        >
          تحف <span className="text-[#C9A84C]">ومقتنيات</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="text-2xl text-white/80 font-cairo"
        >
          عبق الماضي برؤية عصرية
        </motion.p>
      </div>

    </motion.div>
  );
}

import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 1;
      });
    }, 15);

    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{ y: '-100%' }}
      transition={{ duration: 1, ease: [0.65, 0, 0.35, 1], delay: 0.2 }}
      className="fixed inset-0 z-[100] bg-luxury-black flex flex-col items-center justify-center pointer-events-none"
    >
      <div className="flex flex-col items-center space-y-12">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center space-x-2"
        >
          <span className="font-serif text-3xl md:text-5xl font-bold tracking-tighter text-white">
            Jegan S K<span className="text-luxury-gray">.</span>
          </span>
        </motion.div>

        <div className="relative w-40 h-[1px] bg-white/10 rounded-full overflow-hidden">
          <motion.div 
            className="absolute inset-0 bg-white origin-left"
            style={{ scaleX: progress / 100 }}
          />
        </div>

        <motion.div 
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           className="text-[10px] uppercase tracking-[0.6em] text-white/40 font-bold"
        >
          Initializing Experience
        </motion.div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 overflow-hidden">
         <motion.span 
           animate={{ y: [40, 0, -40] }}
           transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
           className="text-[15vw] font-serif font-black text-white/[0.03] leading-none whitespace-nowrap block"
         >
           MINIMALISM • LUXURY • AI • ENGINEERING • MINIMALISM
         </motion.span>
      </div>
    </motion.div>
  );
}

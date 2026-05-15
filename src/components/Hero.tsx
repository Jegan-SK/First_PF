import { motion } from 'motion/react';
import { MousePointer2, ArrowDown } from 'lucide-react';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 60, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 1, ease: [0.65, 0, 0.35, 1] },
    },
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-24 overflow-hidden bg-luxury-white">
      {/* Subtle Background pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-7xl mx-auto flex flex-col items-center text-center space-y-12"
      >
        <motion.div variants={itemVariants} className="flex flex-col items-center space-y-4">
          <span className="text-xs uppercase tracking-[0.3em] text-luxury-gray font-medium">
            AI/DS Engineering Student
          </span>
          <h1 className="text-6xl md:text-9xl font-serif tracking-tighter leading-[0.9] text-luxury-black">
            Jegan S K
          </h1>
          <p className="text-lg md:text-xl font-light text-luxury-gray max-w-2xl">
            Building AI products & modern digital experiences. <br />
            1st year learner based in Chennai.
          </p>
        </motion.div>

        <motion.div 
          variants={itemVariants}
          className="relative group"
        >
          <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full p-2 border border-luxury-line overflow-hidden">
            <div className="w-full h-full rounded-full bg-neutral-200 overflow-hidden">
               {/* Replace with actual image src: C:\Users\acer\OneDrive\Desktop\1.jpg */}
              <img 
                src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=1000&auto=format&fit=crop" 
                alt="Jegan S K" 
                className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100"
              />
            </div>
            {/* Animated Ring */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full border border-dashed border-luxury-black/10 pointer-events-none"
            />
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.5, duration: 0.5 }}
            className="absolute -bottom-2 -right-2 bg-luxury-black text-white p-3 rounded-full hidden md:block"
          >
            <MousePointer2 size={16} />
          </motion.div>
        </motion.div>

        <motion.div variants={itemVariants} className="flex flex-col items-center space-y-6 pt-12">
           <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center"
          >
            <span className="text-[10px] uppercase tracking-widest text-luxury-gray mb-2">Scroll to explore</span>
            <div className="w-px h-12 bg-luxury-line"></div>
            <ArrowDown size={14} className="text-luxury-gray mt-2" />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Side Label */}
      <div className="absolute left-10 bottom-24 hidden lg:block">
        <span className="vertical-rl text-[10px] uppercase tracking-[0.5em] text-luxury-gray/40 font-medium transform rotate-180">
          EST. 2007 • CHENNAI • INDIA
        </span>
      </div>
    </section>
  );
}

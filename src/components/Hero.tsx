import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { MousePointer2, ArrowDown, Camera } from 'lucide-react';
import fallbackPhoto from '../assets/images/profile_photo_1788691896855.jpg';

export default function Hero() {
  const [photoSrc, setPhotoSrc] = useState<string>(() => {
    return localStorage.getItem('jegan_profile_photo') || '/1.jpg';
  });
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem('jegan_profile_photo');
    if (!saved) {
      const img = new Image();
      img.src = '/1.jpg';
      img.onload = () => setPhotoSrc('/1.jpg');
      img.onerror = () => setPhotoSrc(fallbackPhoto);
    }
  }, []);

  const handleFileUpload = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      if (result) {
        setPhotoSrc(result);
        localStorage.setItem('jegan_profile_photo', result);
      }
    };
    reader.readAsDataURL(file);
  };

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
            2nd year AI/DS student based in Chennai.
          </p>
        </motion.div>

        <motion.div 
          variants={itemVariants}
          className="relative group"
        >
          <div 
            onClick={() => fileInputRef.current?.click()}
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              if (e.dataTransfer.files?.[0]) {
                handleFileUpload(e.dataTransfer.files[0]);
              }
            }}
            className={`interactive relative w-48 h-48 md:w-64 md:h-64 rounded-full p-2 border transition-all duration-500 cursor-pointer overflow-hidden ${
              isDragging 
                ? 'border-luxury-black scale-105 shadow-2xl bg-neutral-100' 
                : 'border-luxury-line hover:border-luxury-black'
            }`}
            title="Click or drag and drop your photo here (1.jpg)"
          >
            <div className="w-full h-full rounded-full bg-neutral-200 overflow-hidden relative">
              <img 
                src={photoSrc} 
                alt="Jegan S K" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover filter grayscale contrast-110 brightness-95 transition-all duration-700 scale-105 group-hover:scale-100"
              />
              {/* Subtle hover prompt to upload or replace photo directly */}
              <div className="absolute inset-0 bg-luxury-black/45 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white p-4 text-center">
                <Camera size={22} className="mb-1.5" />
                <span className="text-[10px] uppercase tracking-widest font-semibold">Replace Photo</span>
                <span className="text-[8px] tracking-wider opacity-75 mt-0.5">Click or drop 1.jpg</span>
              </div>
            </div>

            <input 
              type="file" 
              ref={fileInputRef} 
              accept="image/*" 
              className="hidden" 
              onChange={(e) => {
                if (e.target.files?.[0]) {
                  handleFileUpload(e.target.files[0]);
                }
              }} 
            />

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
            onClick={() => fileInputRef.current?.click()}
            className="interactive absolute -bottom-2 -right-2 bg-luxury-black text-white p-3 rounded-full hidden md:flex items-center justify-center cursor-pointer shadow-lg hover:scale-110 transition-transform"
            title="Upload photo"
          >
            <Camera size={16} />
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

import { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'motion/react';

export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 200 };
  const springX = useSpring(cursorX, springConfig);
  const springY = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleHoverStart = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('button') ||
        target.closest('a') ||
        target.classList.contains('interactive')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleHoverStart);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleHoverStart);
    };
  }, [cursorX, cursorY]);

  return (
    <motion.div
      className="custom-cursor w-8 h-8 rounded-full border border-luxury-black flex items-center justify-center overflow-hidden"
      style={{
        translateX: springX,
        translateY: springY,
        left: -16,
        top: -16,
        scale: isHovering ? 2.5 : 1,
        backgroundColor: isHovering ? '#0A0A0A' : 'transparent',
      }}
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: 'spring', damping: 20, stiffness: 100 }}
    >
      <motion.div 
        animate={{ 
          scale: isHovering ? 0.5 : 1,
          backgroundColor: isHovering ? '#F9F9F8' : '#0A0A0A',
          opacity: 1 
        }}
        className="w-1.5 h-1.5 rounded-full"
      />
    </motion.div>
  );
}

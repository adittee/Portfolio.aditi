import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

export function PixelCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updatePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.classList.contains('pixel-interactive')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', updatePosition);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', updatePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <motion.div
      className="fixed pointer-events-none z-[999] mix-blend-difference"
      animate={{
        x: position.x - 12,
        y: position.y - 12,
      }}
      transition={{
        type: "spring",
        damping: 30,
        stiffness: 300,
        mass: 0.5,
      }}
    >
      <div 
        className={`transition-all duration-200 ${
          isHovering 
            ? 'w-8 h-8 border-2 border-[#00ffd1] shadow-[0_0_10px_#00ffd1]' 
            : 'w-6 h-6 border-2 border-[#7b5cfb] shadow-[0_0_8px_#7b5cfb]'
        }`}
        style={{
          clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
          imageRendering: 'pixelated',
        }}
      />
    </motion.div>
  );
}
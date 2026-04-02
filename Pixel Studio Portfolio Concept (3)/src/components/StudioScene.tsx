import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Coffee, MessageCircle, User, BookOpen, Monitor } from 'lucide-react';
import { MicIcon } from './MicIcon';

interface StudioSceneProps {
  onNavigate: (scene: 'projects' | 'about' | 'contact' | 'blog' | 'sidequests' | 'techlab') => void;
}

export function StudioScene({ onNavigate }: StudioSceneProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Background - City window with parallax */}
      <motion.div
        className="absolute inset-0 transition-colors duration-700"
        style={{
          background: 'linear-gradient(to bottom, #1a1a2e, #0d0d1a)',
          x: mousePosition.x * -0.5,
          y: mousePosition.y * -0.5,
        }}
      >
        {/* Animated stars (dark mode) or clouds (light mode) */}
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 60}%`,
              imageRendering: 'pixelated',
              boxShadow: '0 0 8px rgba(255, 255, 255, 0.8), 0 0 12px rgba(255, 255, 255, 0.6)',
            }}
            animate={{
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </motion.div>

      {/* Main studio content */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="relative w-full max-w-4xl px-8">
          {/* Studio title */}
          <motion.h2
            className="text-center mb-12 text-[#7b5cfb]"
            style={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: '24px',
              textShadow: '0 0 20px rgba(123, 92, 251, 0.6)',
            }}
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            ADITI'S PROTOCOL
          </motion.h2>

          {/* Interactive objects grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            {/* Computer - Experiences */}
            <InteractiveObject
              icon={<MicIcon className="w-12 h-12" />}
              label="EXPERIENCES"
              color="#7b5cfb"
              delay={0.4}
              onClick={() => onNavigate('projects')}
            />

            {/* Bookshelf - Education */}
            <InteractiveObject
              icon={<BookOpen className="w-12 h-12" />}
              label="SIDE QUESTS"
              color="#00ffd1"
              delay={0.5}
              onClick={() => onNavigate('sidequests')}
            />

            {/* Mirror - About */}
            <InteractiveObject
              icon={<User className="w-12 h-12" />}
              label="ABOUT ME"
              color="#7b5cfb"
              delay={0.6}
              onClick={() => onNavigate('about')}
            />

            {/* Coffee - Blog */}
            <InteractiveObject
              icon={<Coffee className="w-12 h-12" />}
              label="THOUGHTS"
              color="#00ffd1"
              delay={0.7}
              onClick={() => onNavigate('blog')}
            />

            {/* Window - Contact */}
            <InteractiveObject
              icon={<MessageCircle className="w-12 h-12" />}
              label="CONTACT"
              color="#7b5cfb"
              delay={0.8}
              onClick={() => onNavigate('contact')}
            />

            {/* Tech Lab */}
            <InteractiveObject
              icon={<Monitor className="w-12 h-12" />}
              label="TECH LAB"
              color="#7b5cfb"
              delay={0.9}
              onClick={() => onNavigate('techlab')}
            />
          </div>

          {/* Ambient subtitle */}
          <motion.p
            className="text-center mt-12 text-[#4a4a6a]"
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: '18px',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            Click on any object to explore
          </motion.p>
        </div>
      </motion.div>
    </div>
  );
}

interface InteractiveObjectProps {
  icon: React.ReactNode;
  label: string;
  color: string;
  delay: number;
  onClick: () => void;
}

function InteractiveObject({ icon, label, color, delay, onClick }: InteractiveObjectProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="pixel-interactive relative flex flex-col items-center justify-center p-6 cursor-pointer border-2 transition-colors duration-700"
      style={{
        imageRendering: 'pixelated',
        background: 'linear-gradient(to bottom right, #1a1a2e, #0d0d1a)',
        borderColor: '#2a2a4a',
      }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ 
        scale: 1.05,
        borderColor: color,
        boxShadow: `0 0 20px ${color}40`,
      }}
      transition={{ delay }}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        style={{ color }}
        animate={isHovered ? {
          textShadow: [`0 0 10px ${color}`, `0 0 20px ${color}`, `0 0 10px ${color}`],
        } : {}}
        transition={{ duration: 1, repeat: isHovered ? Infinity : 0 }}
      >
        {icon}
      </motion.div>
      <motion.p
        className="mt-4 text-center"
        style={{
          color,
          fontFamily: "'VT323', monospace",
          fontSize: '16px',
        }}
      >
        {label}
      </motion.p>

      {/* Pixel particles on hover */}
      {isHovered && (
        <>
          {Array.from({ length: 8 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1"
              style={{
                backgroundColor: color,
                imageRendering: 'pixelated',
              }}
              initial={{
                x: 0,
                y: 0,
                opacity: 1,
              }}
              animate={{
                x: Math.cos((i / 8) * Math.PI * 2) * 40,
                y: Math.sin((i / 8) * Math.PI * 2) * 40,
                opacity: 0,
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
              }}
            />
          ))}
        </>
      )}
    </motion.div>
  );
}
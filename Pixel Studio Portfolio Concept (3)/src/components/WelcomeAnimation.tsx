import { motion } from 'motion/react';

export function WelcomeAnimation() {
  return (
    <div className="relative w-full h-full bg-[#0d0d1a] overflow-hidden">
      {/* Starry background */}
      <div className="absolute inset-0">
        {Array.from({ length: 50 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              imageRendering: 'pixelated',
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
            }}
            transition={{
              duration: 2 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Shooting star */}
      <motion.div
        className="absolute w-2 h-2 bg-[#00ffd1] shadow-[0_0_10px_#00ffd1]"
        style={{ imageRendering: 'pixelated' }}
        initial={{ x: '-10%', y: '20%' }}
        animate={{ x: '110%', y: '70%' }}
        transition={{
          duration: 2,
          ease: "easeInOut",
        }}
      />
      
      {/* Shooting star trail */}
      <motion.div
        className="absolute h-0.5 bg-gradient-to-r from-transparent via-[#00ffd1] to-transparent"
        initial={{ 
          x: '-10%', 
          y: '20%',
          width: '100px',
          opacity: 0.6,
        }}
        animate={{ 
          x: '110%', 
          y: '70%',
          opacity: 0,
        }}
        transition={{
          duration: 2,
          ease: "easeInOut",
        }}
      />

      {/* Welcome text */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          <motion.h1
            className="text-[#7b5cfb] mb-4"
            style={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: '32px',
              textShadow: '0 0 20px rgba(123, 92, 251, 0.8)',
              imageRendering: 'pixelated',
            }}
            animate={{
              textShadow: [
                '0 0 20px rgba(123, 92, 251, 0.8)',
                '0 0 30px rgba(123, 92, 251, 1)',
                '0 0 20px rgba(123, 92, 251, 0.8)',
              ],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          >
            ADITI'S PROTOCOL
          </motion.h1>
          <motion.p
            className="text-[#00ffd1]"
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: '24px',
              imageRendering: 'pixelated',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
          >
            Welcome to the Digital Universe
          </motion.p>
        </motion.div>
      </div>

      {/* Pixel transition effect */}
      <motion.div
        className="absolute inset-0 bg-[#0d0d1a]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4.5, duration: 0.5 }}
      />
    </div>
  );
}
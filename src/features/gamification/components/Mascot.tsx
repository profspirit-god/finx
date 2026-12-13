import { motion } from 'framer-motion';

type Mood = 'idle' | 'happy' | 'thinking' | 'wave';

export default function Mascot({ mood = 'idle', size = 64 }: { mood?: Mood; size?: number }) {
  return (
    <motion.div
      animate={
        mood === 'happy'
          ? { y: [0, -8, 0] }
          : mood === 'thinking'
            ? { rotate: [0, -5, 5, -5, 0] }
            : mood === 'wave'
              ? { rotate: [0, 10, -10, 10, 0] }
              : { y: [0, -4, 0] }
      }
      transition={{
        duration: mood === 'thinking' ? 2 : 3,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      className="relative shrink-0 flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Golden Horn */}
        <path d="M50 10 L60 30 L40 30 Z" fill="#F5B800" stroke="#A87A00" strokeWidth="2" strokeLinejoin="round" />

        {/* Main Head (White Fur) */}
        <path d="M30 40 C20 40, 15 60, 20 80 C25 90, 75 90, 80 80 C85 60, 80 40, 70 40 Z" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="2" />
        
        {/* Ears */}
        <path d="M30 40 L20 20 L35 30 Z" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="2" strokeLinejoin="round" />
        <path d="M70 40 L80 20 L65 30 Z" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="2" strokeLinejoin="round" />

        {/* Formal Collar (Red Accent) */}
        <path d="M30 80 Q50 95, 70 80 L75 90 Q50 100, 25 90 Z" fill="#FF5C5C" />
        <path d="M45 85 L55 85 L50 92 Z" fill="#000000" />

        {/* Eyes (Glowing Red) */}
        {mood === 'happy' ? (
          <>
            <path d="M35 55 Q40 50, 45 55" stroke="#FF5C5C" strokeWidth="3" strokeLinecap="round" />
            <path d="M55 55 Q60 50, 65 55" stroke="#FF5C5C" strokeWidth="3" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="40" cy="55" r="4" fill="#FF0000" />
            <circle cx="60" cy="55" r="4" fill="#FF0000" />
            {/* Eye Glow */}
            <circle cx="40" cy="55" r="8" fill="#FF0000" opacity="0.2" />
            <circle cx="60" cy="55" r="8" fill="#FF0000" opacity="0.2" />
          </>
        )}

        {/* Snout */}
        <ellipse cx="50" cy="65" rx="10" ry="6" fill="#E5E7EB" />
        <circle cx="50" cy="63" r="2" fill="#000000" />
      </svg>
    </motion.div>
  );
}
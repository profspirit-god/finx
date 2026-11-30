import { motion } from 'framer-motion';

export default function BootSplash() {
  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-[var(--bg)]">
      <div className="flex flex-col items-center gap-4">
        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          className="w-20 h-20 rounded-2xl glass flex items-center justify-center"
        >
          <span className="text-4xl font-semibold">
            <span className="text-white">F</span>
            <span className="text-gold-400">X</span>
          </span>
        </motion.div>
        <p className="text-sm text-dim">Loading FinX…</p>
      </div>
    </div>
  );
}
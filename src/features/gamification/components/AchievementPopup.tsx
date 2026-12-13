import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award } from 'lucide-react';
import { useAchievementsStore } from '../state/achievements.store';
import { ACHIEVEMENTS } from '../lib/achievements';
import { playAchievementSound } from '../lib/sounds';

export default function AchievementPopup() {
  const pendingPopup = useAchievementsStore((s) => s.pendingPopup);
  const dismissPopup = useAchievementsStore((s) => s.dismissPopup);

  useEffect(() => {
    if (pendingPopup) {
      playAchievementSound();
      const timer = setTimeout(() => {
        void dismissPopup();
      }, 4500); // Auto-dismiss after 4.5 seconds
      return () => clearTimeout(timer);
    }
  }, [pendingPopup, dismissPopup]);

  const achievement = pendingPopup ? ACHIEVEMENTS.find((a) => a.id === pendingPopup) : null;

  return (
    <AnimatePresence>
      {achievement && (
        <motion.div
          initial={{ y: -100, opacity: 0, scale: 0.9 }}
          animate={{ y: 20, opacity: 1, scale: 1 }}
          exit={{ y: -100, opacity: 0, scale: 0.9 }}
          transition={{ type: 'spring', bounce: 0.5 }}
          className="fixed top-4 left-1/2 -translate-x-1/2 z-[200] w-[90%] max-w-sm"
        >
          <div className="glass-strong p-4 flex items-center gap-4 border border-gold-400 shadow-gold relative overflow-hidden">
            {/* Celebration glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-gold-400/20 via-transparent to-gold-400/20 pointer-events-none" />
            
            <div className="w-12 h-12 rounded-full bg-gold-400 flex items-center justify-center shrink-0 text-black">
              <Award size={24} strokeWidth={2} />
            </div>
            
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-gold-400 uppercase tracking-wider mb-0.5">Achievement Unlocked</p>
              <p className="text-sm font-medium text-white truncate">{achievement.title}</p>
              <p className="text-xs text-dim truncate">{achievement.description}</p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
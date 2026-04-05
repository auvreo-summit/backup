import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GoldLine } from './svg/GoldLine';
import { GoldMandala } from './svg/CulturalArt';

const LOGO_URL = "https://customer-assets.emergentagent.com/job_a3a1a2e2-d74e-4f28-911b-dea7b99bca04/artifacts/7v43x337_auvreo%20iys%20logo.png";

export const SplashScreen = ({ onEnter }) => {
  const [stage, setStage] = useState(0);
  // 0: logo, 1: title, 2: motto, 3: gold line, 4: button

  useEffect(() => {
    const timers = [
      setTimeout(() => setStage(1), 800),
      setTimeout(() => setStage(2), 1800),
      setTimeout(() => setStage(3), 2800),
      setTimeout(() => setStage(4), 3800),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-[#340404] flex flex-col items-center justify-center"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Gold Mandala Background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <GoldMandala size={600} opacity={0.08} className="md:w-[800px] md:h-[800px]" />
      </div>

      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="mb-8 relative z-10"
      >
        <img
          src={LOGO_URL}
          alt="AUVREO IYS Logo"
          className="w-48 h-48 md:w-64 md:h-64 object-contain"
          data-testid="splash-logo"
        />
      </motion.div>

      {/* Title */}
      <AnimatePresence>
        {stage >= 1 && (
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-heading text-2xl md:text-4xl lg:text-5xl text-[#F4EDE4] text-center tracking-wider mb-2"
            data-testid="splash-title"
          >
            AUVREO INTERNATIONAL YOUTH SUMMIT
          </motion.h1>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {stage >= 1 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="font-heading text-3xl md:text-5xl text-[#C9A44C] gold-glow mb-8"
            data-testid="splash-year"
          >
            2026
          </motion.p>
        )}
      </AnimatePresence>

      {/* Motto */}
      <AnimatePresence>
        {stage >= 2 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-8"
          >
            <p className="font-heading text-2xl md:text-3xl text-[#C9A44C] mb-2" data-testid="splash-motto-sanskrit">
              विष्वम् एक मंचम्
            </p>
            <p className="font-body text-lg md:text-xl text-[#F4EDE4] italic mb-1" data-testid="splash-motto-transliteration">
              Vishwam Ek Mancham
            </p>
            <p className="font-body text-base md:text-lg text-[#F4EDE4]/80" data-testid="splash-motto-english">
              The World On One Stage
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Gold Line Animation */}
      <AnimatePresence>
        {stage >= 3 && (
          <GoldLine delay={0} className="mb-12" />
        )}
      </AnimatePresence>

      {/* Enter Button */}
      <AnimatePresence>
        {stage >= 4 && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            onClick={onEnter}
            className="bg-[#B83333] text-white border border-[#C9A44C] px-10 py-4 uppercase tracking-[0.3em] text-sm font-body hover:bg-[#8B1E1E] hover:shadow-[0_0_20px_rgba(201,164,76,0.4)] transition-all duration-300"
            data-testid="enter-summit-btn"
          >
            Enter Summit
          </motion.button>
        )}
      </AnimatePresence>

      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-10 left-10 w-20 h-20 border border-[#C9A44C]/10 rotate-45"
          animate={{ rotate: [45, 90, 45] }}
          transition={{ duration: 20, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-16 h-16 border border-[#C9A44C]/10 rotate-12"
          animate={{ rotate: [12, -12, 12] }}
          transition={{ duration: 15, repeat: Infinity }}
        />
        <motion.div
          className="absolute top-1/4 right-1/4 w-2 h-2 bg-[#C9A44C]/20 rounded-full"
          animate={{ scale: [1, 1.5, 1], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
      </div>
    </motion.div>
  );
};

export default SplashScreen;

import { motion } from 'framer-motion';
import { DelhiSkyline } from './svg/DelhiSkyline';
import { AshokaChakra } from './svg/AshokaChakra';
import { FloatingParticles } from './svg/FloatingElements';
import { MadhubaniLotusMotif } from './svg/CulturalArt';
import { CountdownTimer } from './CountdownTimer';
import { ChevronDown } from 'lucide-react';

export const HeroSection = () => {
  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center bg-[#340404] overflow-hidden"
      data-testid="hero-section"
    >
      {/* Background Elements */}
      <DelhiSkyline opacity={0.12} />
      
      {/* Ashoka Chakra - Floating Background */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-10">
        <AshokaChakra size={600} animate={true} />
      </div>

      {/* Floating Particles */}
      <FloatingParticles count={20} />

      {/* Floating Madhubani Motifs in Corners */}
      <div className="absolute top-32 left-8 hidden lg:block">
        <MadhubaniLotusMotif size={50} opacity={0.12} />
      </div>
      <div className="absolute top-48 right-12 hidden lg:block">
        <MadhubaniLotusMotif size={40} opacity={0.1} />
      </div>
      <div className="absolute bottom-32 left-16 hidden lg:block">
        <MadhubaniLotusMotif size={45} opacity={0.1} />
      </div>
      <div className="absolute bottom-48 right-8 hidden lg:block">
        <MadhubaniLotusMotif size={55} opacity={0.12} />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto pt-24 md:pt-20">
        {/* Event Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-block mb-4 md:mb-6"
        >
          <span className="font-body text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.4em] text-[#C9A44C] border border-[#C9A44C]/30 px-3 py-1.5 sm:px-4 sm:py-2">
            October 17–18, 2026 • New Delhi, India
          </span>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-[#F4EDE4] tracking-tight leading-tight mb-3 md:mb-4"
          data-testid="hero-title"
        >
          AUVREO
          <br />
          <span className="text-[#C9A44C] gold-glow">INTERNATIONAL</span>
          <br />
          YOUTH SUMMIT
        </motion.h1>

        {/* Year */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="font-heading text-6xl md:text-8xl text-[#C9A44C]/20 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 -z-10 select-none"
        >
          2026
        </motion.p>

        {/* NEW: Powerful branding line */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="font-body text-sm sm:text-base md:text-lg text-[#C9A44C] tracking-wide mb-3 md:mb-4 px-2"
          data-testid="hero-branding-line"
        >
          "Bringing the world to one stage — in the heart of India."
        </motion.p>

        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="my-4 md:my-6"
        >
          <p className="font-body text-base sm:text-lg md:text-xl text-[#F4EDE4]/90 italic mb-1 sm:mb-2" data-testid="hero-tagline">
            This is not just a MUN.
          </p>
          <p className="font-body text-base sm:text-lg md:text-xl text-[#F4EDE4]/90" data-testid="hero-subtitle">
            This is a <span className="text-[#C9A44C]">global youth experience</span>.
          </p>
        </motion.div>

        {/* Delegate Count */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mb-6 md:mb-10"
        >
          <p className="font-heading text-xl sm:text-2xl md:text-3xl text-[#F4EDE4]" data-testid="hero-delegate-count">
            Only <span className="text-[#C9A44C] gold-glow text-3xl sm:text-4xl md:text-5xl font-semibold">260</span> Delegates Worldwide
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-2"
        >
          <motion.a
            href="https://beacons.ai/auvreosummit"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#B83333] text-white border border-[#C9A44C] px-6 sm:px-10 py-3 sm:py-4 uppercase tracking-[0.15em] sm:tracking-[0.2em] text-xs sm:text-sm font-body hover:bg-[#8B1E1E] hover:shadow-[0_0_25px_rgba(201,164,76,0.4)] transition-all duration-300 w-full sm:w-auto text-center"
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            data-testid="hero-apply-btn"
          >
            Apply Now
          </motion.a>
          <motion.button
            onClick={() => document.getElementById('packages')?.scrollIntoView({ behavior: 'smooth' })}
            className="border border-[#C9A44C] text-[#C9A44C] px-6 sm:px-10 py-3 sm:py-4 uppercase tracking-[0.15em] sm:tracking-[0.2em] text-xs sm:text-sm font-body hover:bg-[#C9A44C] hover:text-[#340404] transition-all duration-300 w-full sm:w-auto text-center"
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            data-testid="hero-packages-btn"
          >
            View Delegate Packages
          </motion.button>
        </motion.div>

        {/* Countdown Timer */}
        <div className="mt-12">
          <CountdownTimer />
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.button
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-[#C9A44C]"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        data-testid="scroll-indicator"
      >
        <ChevronDown size={32} />
      </motion.button>

      {/* Decorative corner elements */}
      <div className="absolute top-24 left-8 w-24 h-24 border-l border-t border-[#C9A44C]/20" />
      <div className="absolute top-24 right-8 w-24 h-24 border-r border-t border-[#C9A44C]/20" />
      <div className="absolute bottom-8 left-8 w-24 h-24 border-l border-b border-[#C9A44C]/20" />
      <div className="absolute bottom-8 right-8 w-24 h-24 border-r border-b border-[#C9A44C]/20" />
    </section>
  );
};

export default HeroSection;

import { motion } from 'framer-motion';
import { GoldDivider } from './svg/GoldLine';
import { Utensils, Music, Landmark, Palette, Sparkles, Heart } from 'lucide-react';

const cultureHighlights = [
  {
    icon: Landmark,
    title: 'Historic Monuments',
    description: 'Visit iconic landmarks like India Gate, Red Fort, and Qutub Minar',
  },
  {
    icon: Utensils,
    title: 'Culinary Journey',
    description: 'Savor authentic Indian cuisine from street food to royal delicacies',
  },
  {
    icon: Palette,
    title: 'Art & Heritage',
    description: 'Experience traditional arts, crafts, and timeless cultural performances',
  },
  {
    icon: Music,
    title: 'Music & Dance',
    description: 'Witness classical and folk performances that tell India\'s story',
  },
];

export const ExploreCultureSection = () => {
  return (
    <section
      id="explore-culture"
      className="relative bg-[#340404] py-20 md:py-28 overflow-hidden"
      data-testid="explore-culture-section"
    >
      {/* Background Pattern - Paisley inspired */}
      <div className="absolute inset-0 opacity-5">
        <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
          <pattern id="paisley" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
            <path d="M25 5 Q35 15 25 25 Q15 35 25 45 Q35 35 45 35 Q35 25 35 15 Q35 5 25 5" fill="none" stroke="#C9A44C" strokeWidth="0.5" />
            <circle cx="25" cy="25" r="3" fill="#C9A44C" opacity="0.3" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#paisley)" />
        </svg>
      </div>

      {/* Decorative Rangoli corners */}
      <div className="absolute top-8 left-8 opacity-20 hidden md:block">
        <svg width="80" height="80" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="35" fill="none" stroke="#C9A44C" strokeWidth="1" />
          <circle cx="40" cy="40" r="25" fill="none" stroke="#C9A44C" strokeWidth="0.5" />
          <circle cx="40" cy="40" r="15" fill="none" stroke="#C9A44C" strokeWidth="0.5" />
          <path d="M40 5 L40 15 M40 65 L40 75 M5 40 L15 40 M65 40 L75 40" stroke="#C9A44C" strokeWidth="1" />
          <path d="M15 15 L22 22 M58 58 L65 65 M15 65 L22 58 M58 22 L65 15" stroke="#C9A44C" strokeWidth="0.5" />
        </svg>
      </div>
      <div className="absolute bottom-8 right-8 opacity-20 hidden md:block">
        <svg width="80" height="80" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="35" fill="none" stroke="#C9A44C" strokeWidth="1" />
          <circle cx="40" cy="40" r="25" fill="none" stroke="#C9A44C" strokeWidth="0.5" />
          <circle cx="40" cy="40" r="15" fill="none" stroke="#C9A44C" strokeWidth="0.5" />
          <path d="M40 5 L40 15 M40 65 L40 75 M5 40 L15 40 M65 40 L75 40" stroke="#C9A44C" strokeWidth="1" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 mb-4"
          >
            <Sparkles className="w-5 h-5 text-[#C9A44C]" />
            <span className="font-body text-xs uppercase tracking-[0.2em] sm:tracking-[0.3em] text-[#C9A44C]">
              Beyond The Conference
            </span>
            <Sparkles className="w-5 h-5 text-[#C9A44C]" />
          </motion.div>
          
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#F4EDE4] tracking-tight mb-4 md:mb-6" data-testid="explore-culture-title">
            Explore the Soul of
            <br />
            <span className="text-[#C9A44C] gold-glow">Incredible India</span>
          </h2>
          
          <p className="font-body text-base sm:text-lg text-[#F4EDE4]/80 max-w-2xl mx-auto leading-relaxed px-4">
            Your summit experience extends beyond the conference halls. Immerse yourself in the rich tapestry of Indian culture, heritage, and hospitality.
          </p>
        </motion.div>

        {/* Culture Quote */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <div className="inline-block relative">
            <div className="absolute -top-4 -left-4 text-4xl md:text-5xl text-[#C9A44C]/30 font-heading">"</div>
            <p className="font-heading text-xl sm:text-2xl md:text-3xl text-[#F4EDE4] italic px-8 md:px-12" data-testid="culture-quote">
              Come for the summit,
              <br />
              <span className="text-[#C9A44C]">stay for the experience.</span>
            </p>
            <div className="absolute -bottom-4 -right-4 text-4xl md:text-5xl text-[#C9A44C]/30 font-heading">"</div>
          </div>
        </motion.div>

        {/* Culture Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12 md:mb-16">
          {cultureHighlights.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, borderColor: 'rgba(201, 164, 76, 0.6)' }}
              className="bg-[#340404]/50 border border-[#C9A44C]/20 p-5 md:p-6 text-center transition-all duration-300"
              data-testid={`culture-highlight-${index}`}
            >
              <div className="w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-[#C9A44C]/20 to-[#8B1E1E]/20 mx-auto flex items-center justify-center mb-4 border border-[#C9A44C]/30">
                <item.icon className="w-6 h-6 md:w-7 md:h-7 text-[#C9A44C]" />
              </div>
              <h3 className="font-heading text-lg md:text-xl text-[#F4EDE4] mb-2">{item.title}</h3>
              <p className="font-body text-sm text-[#F4EDE4]/60">{item.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Tagline with Heart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-3 bg-[#8B1E1E]/30 border border-[#C9A44C]/30 px-6 py-3 md:px-8 md:py-4">
            <Heart className="w-5 h-5 text-[#C9A44C] animate-pulse" />
            <p className="font-body text-sm md:text-base text-[#F4EDE4]/90">
              <span className="text-[#C9A44C]">Atithi Devo Bhava</span> — Guest is God
            </p>
            <Heart className="w-5 h-5 text-[#C9A44C] animate-pulse" />
          </div>
        </motion.div>

        <GoldDivider className="mt-12 md:mt-16" />
      </div>
    </section>
  );
};

export default ExploreCultureSection;

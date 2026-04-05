import { motion } from 'framer-motion';
import { GoldDivider } from './svg/GoldLine';
import { MadhubaniDivider } from './svg/MadhubaniPattern';
import { RangoliPattern, PeacockFeather } from './svg/CulturalArt';
import { Globe, Users, Award, Sparkles } from 'lucide-react';

const features = [
  {
    icon: Globe,
    title: 'Global Platform',
    description: 'Connect with delegates from across India and around the world',
  },
  {
    icon: Users,
    title: 'Future Leaders',
    description: 'Network with ambitious students, diplomats, and innovators',
  },
  {
    icon: Award,
    title: 'Recognition',
    description: 'Certificates, awards, and professional acknowledgment',
  },
  {
    icon: Sparkles,
    title: 'Unique Experience',
    description: 'Debate, diplomacy, networking, and cultural immersion',
  },
];

export const AboutSection = () => {
  return (
    <section
      id="about"
      className="relative bg-[#F4EDE4] py-20 md:py-28 overflow-hidden"
      data-testid="about-section"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 pattern-dots opacity-30" />

      {/* Rangoli decorations */}
      <div className="absolute top-10 left-10 hidden lg:block">
        <RangoliPattern size={100} opacity={0.08} />
      </div>
      <div className="absolute bottom-10 right-10 hidden lg:block">
        <RangoliPattern size={80} opacity={0.06} />
      </div>
      
      {/* Peacock feather decoration */}
      <div className="absolute top-20 right-20 hidden xl:block">
        <PeacockFeather size={60} opacity={0.1} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="font-body text-xs uppercase tracking-[0.3em] text-[#8B1E1E] mb-4 block">
            About The Summit
          </span>
          <h2 className="font-heading text-3xl md:text-5xl text-[#340404] tracking-tight mb-6" data-testid="about-title">
            A Curated International
            <br />
            <span className="text-[#8B1E1E]">Youth Experience</span>
          </h2>
          <MadhubaniDivider />
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <p className="font-body text-lg md:text-xl text-[#340404]/90 leading-relaxed mb-6" data-testid="about-description">
              AUVREO IYS 2026 is not just a conference — it is a curated international youth 
              experience in New Delhi, designed for future leaders, diplomats, innovators, 
              and changemakers.
            </p>
            <p className="font-body text-lg text-[#340404]/80 leading-relaxed mb-6">
              With only <span className="font-semibold text-[#8B1E1E]">260 delegate positions</span> worldwide, 
              the summit brings together ambitious students from across India and around the world 
              for diplomacy, debate, networking, and global exposure.
            </p>
            
            {/* Motto Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="bg-[#340404] p-8 border-l-4 border-[#C9A44C]"
            >
              <p className="font-heading text-2xl text-[#C9A44C] mb-2">विष्वम् एक मंचम्</p>
              <p className="font-body text-lg text-[#F4EDE4]/90 italic mb-1">Vishwam Ek Mancham</p>
              <p className="font-body text-sm text-[#F4EDE4]/70">"The World On One Stage"</p>
            </motion.div>
          </motion.div>

          {/* Feature Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, boxShadow: '0 10px 30px rgba(52,4,4,0.1)' }}
                className="bg-[#ECE2D5] p-6 border border-[#C9A44C]/30 hover:border-[#C9A44C]/60 transition-all duration-300"
                data-testid={`about-feature-${index}`}
              >
                <feature.icon className="w-8 h-8 text-[#8B1E1E] mb-4" />
                <h3 className="font-heading text-lg text-[#340404] mb-2">{feature.title}</h3>
                <p className="font-body text-sm text-[#340404]/70">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <GoldDivider />
          <p className="font-heading text-xl md:text-2xl text-[#340404]/80 italic max-w-3xl mx-auto">
            "Our motto represents our vision: bringing the world together on one stage, 
            in the heart of India's capital."
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;

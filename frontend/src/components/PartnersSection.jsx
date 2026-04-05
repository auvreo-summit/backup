import { motion } from 'framer-motion';
import { GoldDivider } from './svg/GoldLine';
import { MadhubaniDivider } from './svg/MadhubaniPattern';
import { AshokaChakra } from './svg/AshokaChakra';

const AMETHYST_LOGO = "https://customer-assets.emergentagent.com/job_youth-summit-delhi/artifacts/rgk4sotv_WhatsApp_Image_2026-04-04_at_1.40.36_PM-removebg-preview.png";
const WRITISTIC_LOGO = "https://customer-assets.emergentagent.com/job_youth-summit-delhi/artifacts/hixh5jn9_WS-removebg-preview.png";

const partners = [
  {
    name: 'The Amethyst Group',
    role: 'Growth & Strategic Partner',
    logo: AMETHYST_LOGO,
    description: 'The Amethyst Group supports AUVREO IYS through strategic growth, outreach, delegate engagement, and institutional collaboration. Their support helps expand our reach across regions and build meaningful partnerships.',
  },
  {
    name: 'Writistic Studios',
    role: 'Creative Partner',
    logo: WRITISTIC_LOGO,
    description: 'Writistic Studios leads the visual identity and creative direction of AUVREO IYS, including branding, design, media creatives, and digital presence, helping shape the visual voice of the conference.',
  },
];

export const PartnersSection = () => {
  return (
    <section
      id="partners"
      className="relative bg-[#F4EDE4] py-20 md:py-28 overflow-hidden"
      data-testid="partners-section"
    >
      {/* Madhubani Border Top */}
      <div className="absolute top-0 left-0 right-0 h-3 opacity-20">
        <svg width="100%" height="12" viewBox="0 0 1200 12" preserveAspectRatio="xMidYMid slice">
          <pattern id="madhubani-top-border" x="0" y="0" width="60" height="12" patternUnits="userSpaceOnUse">
            <path d="M0 12 Q15 0 30 12 Q45 0 60 12" fill="none" stroke="#C9A44C" strokeWidth="1.5" />
            <circle cx="30" cy="8" r="2" fill="#C9A44C" opacity="0.6" />
          </pattern>
          <rect width="100%" height="12" fill="url(#madhubani-top-border)" />
        </svg>
      </div>

      {/* Madhubani Border Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-3 opacity-20">
        <svg width="100%" height="12" viewBox="0 0 1200 12" preserveAspectRatio="xMidYMid slice">
          <pattern id="madhubani-bottom-border" x="0" y="0" width="60" height="12" patternUnits="userSpaceOnUse">
            <path d="M0 0 Q15 12 30 0 Q45 12 60 0" fill="none" stroke="#C9A44C" strokeWidth="1.5" />
            <circle cx="30" cy="4" r="2" fill="#C9A44C" opacity="0.6" />
          </pattern>
          <rect width="100%" height="12" fill="url(#madhubani-bottom-border)" />
        </svg>
      </div>

      {/* Faint Ashoka Chakra Watermark */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none">
        <AshokaChakra size={500} animate={false} />
      </div>

      {/* Background Pattern */}
      <div className="absolute inset-0 pattern-dots opacity-15" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="font-body text-xs uppercase tracking-[0.2em] sm:tracking-[0.3em] text-[#8B1E1E] mb-3 block">
            Collaborations & Associations
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl text-[#340404] tracking-tight mb-4 md:mb-6" data-testid="partners-title">
            Our <span className="text-[#8B1E1E]">Partners</span>
          </h2>
          
          {/* Gold Line */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="w-24 h-0.5 bg-gradient-to-r from-transparent via-[#C9A44C] to-transparent mx-auto mb-6"
          />
          
          <p className="font-body text-base sm:text-lg text-[#340404]/70 max-w-2xl mx-auto px-4">
            We are proud to work with organizations that believe in youth leadership, global dialogue, and meaningful impact.
          </p>
          
          {/* Thin gold line under subtitle */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
            className="w-16 h-px bg-[#C9A44C]/50 mx-auto mt-6"
          />
        </motion.div>

        {/* Partner Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-12 md:mb-16">
          {partners.map((partner, index) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, x: index === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(52,4,4,0.12)' }}
              className="relative bg-white/90 backdrop-blur-sm rounded-lg shadow-lg border border-[#C9A44C]/20 overflow-hidden group transition-all duration-500"
              data-testid={`partner-card-${index}`}
            >
              {/* Gold border line on top */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#C9A44C]/50 via-[#C9A44C] to-[#C9A44C]/50" />
              
              {/* Proud Partner Badge */}
              <div className="absolute top-4 right-4 z-10">
                <span className="bg-[#C9A44C] text-[#8B1E1E] text-[10px] sm:text-xs font-body font-semibold uppercase tracking-wider px-2 sm:px-3 py-1 shadow-md">
                  Proud Partner
                </span>
              </div>

              {/* Card Content */}
              <div className="p-6 sm:p-8 text-center">
                {/* Logo */}
                <motion.div 
                  className="w-28 h-28 sm:w-36 sm:h-36 mx-auto mb-6 flex items-center justify-center bg-[#340404] rounded-lg p-4 overflow-hidden"
                >
                  <motion.img
                    src={partner.logo}
                    alt={partner.name}
                    className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-110"
                    data-testid={`partner-logo-${index}`}
                  />
                </motion.div>

                {/* Name */}
                <h3 className="font-heading text-xl sm:text-2xl text-[#340404] mb-2">
                  {partner.name}
                </h3>

                {/* Role */}
                <p className="font-body text-sm text-[#C9A44C] uppercase tracking-wider mb-4">
                  {partner.role}
                </p>

                {/* Description */}
                <p className="font-body text-sm sm:text-base text-[#340404]/70 leading-relaxed">
                  {partner.description}
                </p>
              </div>

              {/* Bottom accent line on hover */}
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#C9A44C] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>

        {/* Bottom Branding Line */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="font-heading text-lg sm:text-xl text-[#340404]/80 italic mb-4" data-testid="partners-tagline">
            "We are proud to welcome our partners to the <span className="text-[#8B1E1E]">AUVREO family</span>."
          </p>
          
          {/* Small gold divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="w-20 h-px bg-[#C9A44C] mx-auto"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default PartnersSection;

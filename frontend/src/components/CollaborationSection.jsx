import { motion } from 'framer-motion';
import { GoldDivider } from './svg/GoldLine';
import { Globe, GraduationCap, Camera, Handshake, ExternalLink, MessageCircle } from 'lucide-react';

const partnerTypes = [
  {
    icon: Globe,
    title: 'International Partners',
    description: 'Global organizations and international networks',
  },
  {
    icon: GraduationCap,
    title: 'School / Institution Collaborations',
    description: 'Educational institutions and academic bodies',
  },
  {
    icon: Camera,
    title: 'Media & Coverage Partners',
    description: 'Media platforms and content creators',
  },
  {
    icon: Handshake,
    title: 'Sponsorship Opportunities',
    description: 'Corporate sponsors and brand partners',
  },
];

export const CollaborationSection = () => {
  return (
    <section
      id="collaboration"
      className="relative bg-[#F4EDE4] py-24 md:py-32 overflow-hidden"
      data-testid="collaboration-section"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 pattern-dots opacity-20" />

      {/* Floating Madhubani motifs */}
      <div className="absolute top-20 right-20 opacity-10">
        <svg width="100" height="100" viewBox="0 0 100 100">
          <path d="M50 10 Q35 30 50 50 Q65 30 50 10" fill="none" stroke="#340404" strokeWidth="1.5" />
          <path d="M50 50 Q30 35 10 50 Q30 65 50 50" fill="none" stroke="#340404" strokeWidth="1.5" />
          <path d="M50 50 Q70 35 90 50 Q70 65 50 50" fill="none" stroke="#340404" strokeWidth="1.5" />
          <path d="M50 50 Q35 70 50 90 Q65 70 50 50" fill="none" stroke="#340404" strokeWidth="1.5" />
          <circle cx="50" cy="50" r="8" fill="none" stroke="#340404" strokeWidth="1" />
          <circle cx="50" cy="50" r="3" fill="#340404" opacity="0.5" />
        </svg>
      </div>
      <div className="absolute bottom-20 left-20 opacity-10">
        <svg width="80" height="80" viewBox="0 0 80 80">
          <path d="M40 5 L45 20 L60 20 L48 30 L53 45 L40 35 L27 45 L32 30 L20 20 L35 20 Z" fill="none" stroke="#340404" strokeWidth="1" />
          <circle cx="40" cy="40" r="10" fill="none" stroke="#340404" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="font-body text-xs uppercase tracking-[0.3em] text-[#8B1E1E] mb-4 block">
            Partner With Us
          </span>
          <h2 className="font-heading text-3xl md:text-5xl text-[#340404] tracking-tight mb-6" data-testid="collaboration-title">
            Collaborate
            <br />
            <span className="text-[#8B1E1E]">With Us</span>
          </h2>
        </motion.div>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <p className="font-body text-lg text-[#340404]/80 leading-relaxed mb-4" data-testid="collaboration-text-1">
            We are open to collaborations, partnerships, and institutional associations for AUVREO IYS 2026.
          </p>
          <p className="font-body text-lg text-[#340404]/80 leading-relaxed" data-testid="collaboration-text-2">
            Whether you represent a school, organization, media platform, or international network — we invite you to collaborate and build this global experience together.
          </p>
        </motion.div>

        {/* Partner Types Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {partnerTypes.map((partner, index) => (
            <motion.div
              key={partner.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, boxShadow: '0 10px 30px rgba(52,4,4,0.15)' }}
              className="bg-[#ECE2D5] p-6 border border-[#C9A44C]/30 hover:border-[#C9A44C]/60 transition-all duration-300 text-center"
              data-testid={`partner-type-${index}`}
            >
              <div className="w-14 h-14 bg-[#340404] mx-auto flex items-center justify-center mb-4">
                <partner.icon className="w-7 h-7 text-[#C9A44C]" />
              </div>
              <h3 className="font-heading text-lg text-[#340404] mb-2">{partner.title}</h3>
              <p className="font-body text-sm text-[#340404]/60">{partner.description}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
        >
          <motion.a
            href="https://wa.me/918887604134?text=Hi%2C%20I%27m%20interested%20in%20collaborating%20with%20AUVREO%20IYS%202026"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-[#B83333] text-white border border-[#C9A44C] px-8 py-4 uppercase tracking-[0.15em] text-sm font-body hover:bg-[#8B1E1E] hover:shadow-[0_0_20px_rgba(201,164,76,0.3)] transition-all duration-300"
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            data-testid="contact-collaboration-btn"
          >
            <MessageCircle className="w-5 h-5" />
            Contact for Collaboration
          </motion.a>
          <motion.a
            href="https://beacons.ai/auvreosummit"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 border border-[#340404] text-[#340404] px-8 py-4 uppercase tracking-[0.15em] text-sm font-body hover:bg-[#340404] hover:text-[#F4EDE4] transition-all duration-300"
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            data-testid="partner-with-us-btn"
          >
            <ExternalLink className="w-5 h-5" />
            Partner With Us
          </motion.a>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="font-body text-sm text-[#340404]/70 mb-2">
            For queries, collaborations, or partnerships:
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-[#340404]">
            <span className="font-body">📞 +91 8887604134</span>
            <span className="hidden sm:block text-[#C9A44C]">•</span>
            <a
              href="https://beacons.ai/auvreosummit"
              target="_blank"
              rel="noopener noreferrer"
              className="font-body hover:text-[#8B1E1E] transition-colors"
            >
              🔗 beacons.ai/auvreosummit
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CollaborationSection;

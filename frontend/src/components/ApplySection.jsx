import { motion } from 'framer-motion';
import { GoldDivider } from './svg/GoldLine';
import { ExternalLink, MessageCircle, Phone } from 'lucide-react';

export const ApplySection = () => {
  return (
    <section
      id="apply"
      className="relative bg-[#340404] py-24 md:py-32 overflow-hidden"
      data-testid="apply-section"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 pattern-madhubani opacity-10" />

      <div className="relative max-w-4xl mx-auto px-6 md:px-12 text-center">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <span className="font-body text-xs uppercase tracking-[0.3em] text-[#C9A44C] mb-4 block">
            Join Us
          </span>
          <h2 className="font-heading text-3xl md:text-5xl text-[#F4EDE4] tracking-tight mb-6" data-testid="apply-title">
            Ready to Be Part of
            <br />
            <span className="text-[#C9A44C] gold-glow">The 260?</span>
          </h2>
          <GoldDivider />
        </motion.div>

        {/* Info Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-12 max-w-2xl mx-auto"
        >
          <p className="font-body text-lg text-[#F4EDE4]/80 mb-4" data-testid="apply-description">
            For queries, collaborations, or partnerships:
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-[#F4EDE4]/90 mb-6">
            <span className="font-body">📞 +91 8887604134</span>
            <span className="hidden sm:block text-[#C9A44C]">•</span>
            <a
              href="https://beacons.ai/auvreosummit"
              target="_blank"
              rel="noopener noreferrer"
              className="font-body hover:text-[#C9A44C] transition-colors"
            >
              🔗 beacons.ai/auvreosummit
            </a>
          </div>
          <p className="font-body text-[#F4EDE4]/60">
            For applications and full details, use the link below.
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-8"
        >
          {/* Apply Button */}
          <motion.a
            href="https://beacons.ai/auvreosummit"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-[#B83333] text-white border border-[#C9A44C] px-10 py-5 uppercase tracking-[0.2em] text-sm font-body hover:bg-[#8B1E1E] hover:shadow-[0_0_30px_rgba(201,164,76,0.4)] transition-all duration-300 w-full sm:w-auto justify-center"
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            data-testid="apply-now-btn"
          >
            <ExternalLink className="w-5 h-5" />
            Apply Now
          </motion.a>

          {/* WhatsApp/Contact Button */}
          <motion.a
            href="https://wa.me/918887604134"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 border border-[#C9A44C] text-[#C9A44C] px-10 py-5 uppercase tracking-[0.2em] text-sm font-body hover:bg-[#C9A44C] hover:text-[#340404] transition-all duration-300 w-full sm:w-auto justify-center"
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            data-testid="whatsapp-btn"
          >
            <MessageCircle className="w-5 h-5" />
            Contact / WhatsApp
          </motion.a>
        </motion.div>

        {/* Rolling basis note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center font-body text-sm text-[#F4EDE4]/60 mb-8"
          data-testid="rolling-basis-note"
        >
          Applications are reviewed on a rolling basis. <span className="text-[#C9A44C]">Limited delegate capacity: 260.</span>
        </motion.p>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="flex items-center justify-center gap-2 text-[#F4EDE4]/60"
        >
          <Phone className="w-4 h-4" />
          <span className="font-body text-sm">+91 8887604134</span>
        </motion.div>

        {/* Closing Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 pt-12 border-t border-[#C9A44C]/20"
        >
          <p className="font-heading text-xl md:text-2xl text-[#F4EDE4]/90 italic mb-4" data-testid="closing-line-1">
            This is not just a MUN.
          </p>
          <p className="font-heading text-2xl md:text-3xl text-[#C9A44C] gold-glow mb-6" data-testid="closing-line-2">
            This is AUVREO IYS 2026 — a global youth experience in New Delhi.
          </p>
          <p className="font-body text-lg text-[#F4EDE4]/80" data-testid="closing-cta">
            Apply early. Secure your position. <span className="text-[#C9A44C]">Be part of the 260.</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ApplySection;

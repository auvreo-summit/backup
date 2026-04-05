import { motion } from 'framer-motion';
import { MadhubaniPattern } from './svg/MadhubaniPattern';
import { ExternalLink, Phone } from 'lucide-react';

const LOGO_URL = "https://customer-assets.emergentagent.com/job_a3a1a2e2-d74e-4f28-911b-dea7b99bca04/artifacts/7v43x337_auvreo%20iys%20logo.png";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="relative bg-black py-16 overflow-hidden"
      data-testid="footer"
    >
      {/* Madhubani Pattern Background */}
      <div className="absolute inset-0 opacity-5">
        <MadhubaniPattern width="100%" height={400} opacity={0.3} />
      </div>

      {/* Top Border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#C9A44C] to-transparent opacity-40" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Logo & Motto */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <img
              src={LOGO_URL}
              alt="AUVREO IYS"
              className="w-20 h-20 object-contain mb-4"
              data-testid="footer-logo"
            />
            <h3 className="font-heading text-xl text-[#F4EDE4] mb-2">
              AUVREO IYS 2026
            </h3>
            <p className="font-heading text-lg text-[#C9A44C] mb-1">
              विष्वम् एक मंचम्
            </p>
            <p className="font-body text-sm text-[#F4EDE4]/60 italic">
              Vishwam Ek Mancham
            </p>
          </motion.div>

          {/* Event Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="font-body text-sm uppercase tracking-[0.2em] text-[#C9A44C] mb-4">
              Event Details
            </h4>
            <ul className="space-y-3 font-body text-[#F4EDE4]/80">
              <li>New Delhi, India</li>
              <li>17–18 October 2026</li>
              <li>260 Delegates Only</li>
            </ul>
          </motion.div>

          {/* Contact & Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="font-body text-sm uppercase tracking-[0.2em] text-[#C9A44C] mb-4">
              Connect
            </h4>
            <div className="space-y-3">
              <p className="font-body text-sm text-[#F4EDE4]/60 mb-2">
                For queries, collaborations, or partnerships:
              </p>
              <a
                href="https://beacons.ai/auvreosummit"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-body text-[#F4EDE4]/80 hover:text-[#C9A44C] transition-colors"
                data-testid="footer-apply-link"
              >
                <ExternalLink className="w-4 h-4" />
                Apply Now
              </a>
              <a
                href="tel:+918887604134"
                className="flex items-center gap-2 font-body text-[#F4EDE4]/80 hover:text-[#C9A44C] transition-colors"
                data-testid="footer-phone-link"
              >
                <Phone className="w-4 h-4" />
                +91 8887604134
              </a>
              <a
                href="https://beacons.ai/auvreosummit"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-body text-[#F4EDE4]/80 hover:text-[#C9A44C] transition-colors text-sm"
              >
                🔗 beacons.ai/auvreosummit
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="pt-8 border-t border-[#C9A44C]/20 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p className="font-body text-sm text-[#F4EDE4]/50" data-testid="footer-copyright">
            © {currentYear} AUVREO International Youth Summit. All rights reserved.
          </p>
          <p className="font-body text-xs text-[#F4EDE4]/30">
            The World On One Stage
          </p>
        </motion.div>
      </div>

      {/* Decorative corner elements */}
      <div className="absolute bottom-4 left-4 w-16 h-16 border-l border-b border-[#C9A44C]/10" />
      <div className="absolute bottom-4 right-4 w-16 h-16 border-r border-b border-[#C9A44C]/10" />
    </footer>
  );
};

export default Footer;

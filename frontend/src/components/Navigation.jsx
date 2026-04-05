import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const LOGO_URL = "https://customer-assets.emergentagent.com/job_a3a1a2e2-d74e-4f28-911b-dea7b99bca04/artifacts/7v43x337_auvreo%20iys%20logo.png";

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Committees', href: '#committees' },
  { name: 'Packages', href: '#packages' },
  { name: 'Venue', href: '#venue' },
  { name: 'Contact', href: '#apply' },
];

export const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#340404]/95 backdrop-blur-xl border-b border-[#C9A44C]/20 shadow-lg'
          : 'bg-transparent'
      }`}
      data-testid="navigation"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <motion.a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-3"
            whileHover={{ scale: 1.02 }}
            data-testid="nav-logo"
          >
            <img
              src={LOGO_URL}
              alt="AUVREO IYS"
              className="w-12 h-12 object-contain"
            />
            <div className="hidden sm:block">
              <p className="font-heading text-sm text-[#F4EDE4] tracking-wider">AUVREO IYS</p>
              <p className="font-body text-xs text-[#C9A44C]">2026</p>
            </div>
          </motion.a>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex items-center gap-10">
            {navLinks.map((link) => (
              <motion.button
                key={link.name}
                onClick={() => scrollToSection(link.href)}
                className="font-body text-sm text-[#F4EDE4]/80 hover:text-[#C9A44C] uppercase tracking-wider transition-colors duration-300 whitespace-nowrap"
                whileHover={{ y: -2 }}
                data-testid={`nav-link-${link.name.toLowerCase()}`}
              >
                {link.name}
              </motion.button>
            ))}
          </div>

          {/* Apply Button - Desktop */}
          <motion.a
            href="https://beacons.ai/auvreosummit"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden xl:block bg-[#B83333] text-white border border-[#C9A44C] px-6 py-2.5 uppercase tracking-wider text-xs font-body hover:bg-[#8B1E1E] hover:shadow-[0_0_15px_rgba(201,164,76,0.3)] transition-all duration-300 whitespace-nowrap"
            whileHover={{ scale: 1.02 }}
            data-testid="nav-apply-btn"
          >
            Apply Now
          </motion.a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden text-[#F4EDE4] p-2"
            data-testid="mobile-menu-btn"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="xl:hidden bg-[#340404]/98 backdrop-blur-xl border-t border-[#C9A44C]/20"
            data-testid="mobile-menu"
          >
            <div className="px-6 py-6 space-y-4">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => scrollToSection(link.href)}
                  className="block w-full text-left font-body text-base text-[#F4EDE4]/80 hover:text-[#C9A44C] uppercase tracking-widest py-2 transition-colors"
                  data-testid={`mobile-nav-link-${link.name.toLowerCase()}`}
                >
                  {link.name}
                </button>
              ))}
              <a
                href="https://beacons.ai/auvreosummit"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-[#B83333] text-white text-center border border-[#C9A44C] px-6 py-3 uppercase tracking-widest text-sm font-body hover:bg-[#8B1E1E] transition-all mt-4"
                data-testid="mobile-apply-btn"
              >
                Apply Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navigation;

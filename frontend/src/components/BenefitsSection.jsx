import { motion } from 'framer-motion';
import { GoldDivider } from './svg/GoldLine';
import { DiyaIcon, MadhubaniLotusMotif } from './svg/CulturalArt';
import {
  Award,
  Globe,
  Camera,
  Utensils,
  Users,
  Briefcase,
  Gift,
  HeadphonesIcon,
  Calendar,
  PartyPopper,
  Plane,
  Check,
} from 'lucide-react';

const benefits = [
  { icon: Award, text: 'High-Level Committee Participation' },
  { icon: Globe, text: 'Interaction with Delegates Across India & Abroad' },
  { icon: Award, text: 'Certificates & Recognition' },
  { icon: Camera, text: 'Professional Photography' },
  { icon: Utensils, text: 'Lunch & Refreshments' },
  { icon: Users, text: 'Networking Experience' },
  { icon: Briefcase, text: 'Career Counselling' },
  { icon: Gift, text: 'Delegate Kit' },
  { icon: HeadphonesIcon, text: 'Full Event Support' },
];

const addons = [
  { icon: Calendar, text: 'Extra Conference Day', price: '₹1,500' },
  { icon: PartyPopper, text: 'Social Night', price: '₹1,000' },
  { icon: Plane, text: 'Airport Pickup', price: '₹800' },
];

export const BenefitsSection = () => {
  return (
    <section
      id="benefits"
      className="relative bg-[#340404] py-24 md:py-32 overflow-hidden"
      data-testid="benefits-section"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 pattern-madhubani opacity-15" />

      {/* Floating Madhubani Motifs */}
      <div className="absolute top-20 left-10 hidden lg:block">
        <MadhubaniLotusMotif size={50} opacity={0.1} />
      </div>
      <div className="absolute bottom-32 right-16 hidden lg:block">
        <MadhubaniLotusMotif size={60} opacity={0.12} />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-12">
        {/* What Delegates Get */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          {/* Section Header */}
          <div className="text-center mb-12">
            <span className="font-body text-xs uppercase tracking-[0.3em] text-[#C9A44C] mb-4 block">
              Inclusions
            </span>
            <h2 className="font-heading text-3xl md:text-5xl text-[#F4EDE4] tracking-tight mb-6" data-testid="benefits-title">
              What Delegates
              <br />
              <span className="text-[#C9A44C] gold-glow">Receive</span>
            </h2>
            <GoldDivider />
          </div>

          {/* Benefits Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.text}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="flex items-center gap-4 bg-[#340404]/50 border border-[#C9A44C]/20 hover:border-[#C9A44C]/40 p-5 transition-all duration-300 group"
                data-testid={`benefit-item-${index}`}
              >
                <div className="w-12 h-12 bg-[#8B1E1E] flex items-center justify-center flex-shrink-0 group-hover:bg-[#B83333] transition-colors duration-300">
                  <benefit.icon className="w-5 h-5 text-[#C9A44C]" />
                </div>
                <p className="font-body text-[#F4EDE4]/90">{benefit.text}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Add-ons Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {/* Section Header */}
          <div className="text-center mb-12">
            <span className="font-body text-xs uppercase tracking-[0.3em] text-[#C9A44C] mb-4 block">
              Enhance Your Experience
            </span>
            <h3 className="font-heading text-2xl md:text-4xl text-[#F4EDE4] tracking-tight" data-testid="addons-title">
              Available <span className="text-[#C9A44C]">Add-Ons</span>
            </h3>
          </div>

          {/* Add-ons Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {addons.map((addon, index) => (
              <motion.div
                key={addon.text}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, boxShadow: '0 10px 30px rgba(201,164,76,0.15)' }}
                className="bg-[#ECE2D5] p-6 border border-[#C9A44C]/40 text-center"
                data-testid={`addon-item-${index}`}
              >
                <div className="w-14 h-14 bg-[#340404] mx-auto flex items-center justify-center mb-4">
                  {/* Diya icon as decorative element */}
                  <DiyaIcon size={28} />
                </div>
                <h4 className="font-heading text-lg text-[#340404] mb-2">{addon.text}</h4>
                <p className="font-heading text-2xl text-[#8B1E1E]">{addon.price}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="font-body text-[#F4EDE4]/60 text-sm">
            All add-ons can be selected during the registration process.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default BenefitsSection;

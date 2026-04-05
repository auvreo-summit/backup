import { motion } from 'framer-motion';
import { GoldDivider } from './svg/GoldLine';
import { Shield, Phone, MapPin, Plane, HeartPulse, CheckCircle } from 'lucide-react';

const supportFeatures = [
  {
    icon: Shield,
    title: 'Verified Accommodation',
    description: 'All accommodations are pre-verified for safety, comfort, and quality standards.',
  },
  {
    icon: Phone,
    title: '24/7 Team Support',
    description: 'Round-the-clock support from our dedicated team throughout your summit experience.',
  },
  {
    icon: MapPin,
    title: 'Travel Guidance',
    description: 'Comprehensive travel guidance and support for reaching the venue safely.',
  },
  {
    icon: Plane,
    title: 'Airport Assistance',
    description: 'Dedicated airport pickup and drop services for international delegates.',
    highlight: 'International Delegates',
  },
  {
    icon: HeartPulse,
    title: 'Emergency Support',
    description: 'Immediate emergency response and medical assistance availability.',
  },
  {
    icon: CheckCircle,
    title: 'Delegate Verification',
    description: 'Secure delegate verification process ensuring a safe conference environment.',
  },
];

export const SafetySection = () => {
  return (
    <section
      id="safety"
      className="relative bg-[#F4EDE4] py-20 md:py-28 overflow-hidden"
      data-testid="safety-section"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 pattern-dots opacity-15" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="font-body text-xs uppercase tracking-[0.2em] sm:tracking-[0.3em] text-[#8B1E1E] mb-3 block">
            Your Safety Matters
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#340404] tracking-tight mb-4 md:mb-6" data-testid="safety-title">
            Delegate Safety & <span className="text-[#8B1E1E]">Support</span>
          </h2>
          
          {/* Gold line */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="w-24 h-0.5 bg-gradient-to-r from-transparent via-[#C9A44C] to-transparent mx-auto mb-6"
          />
          
          <p className="font-body text-base sm:text-lg text-[#340404]/70 max-w-2xl mx-auto px-4">
            Your safety and comfort are our top priorities. We ensure a secure and supportive environment throughout the summit.
          </p>
        </motion.div>

        {/* Safety Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {supportFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="relative bg-white/80 backdrop-blur-sm p-6 border border-[#C9A44C]/20 hover:border-[#C9A44C]/40 transition-all duration-300"
              data-testid={`safety-feature-${index}`}
            >
              {/* Highlight badge */}
              {feature.highlight && (
                <div className="absolute -top-2 right-4">
                  <span className="bg-[#8B1E1E] text-white text-[9px] font-body uppercase tracking-wider px-2 py-0.5">
                    {feature.highlight}
                  </span>
                </div>
              )}

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#340404] flex items-center justify-center flex-shrink-0">
                  <feature.icon className="w-6 h-6 text-[#C9A44C]" />
                </div>
                <div>
                  <h3 className="font-heading text-lg text-[#340404] mb-2">{feature.title}</h3>
                  <p className="font-body text-sm text-[#340404]/60">{feature.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <div className="inline-flex items-center gap-3 bg-[#340404] px-6 py-3 border border-[#C9A44C]/30">
            <Shield className="w-5 h-5 text-[#C9A44C]" />
            <p className="font-body text-sm text-[#F4EDE4]/90">
              Committed to providing a <span className="text-[#C9A44C]">safe and secure</span> conference experience
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SafetySection;

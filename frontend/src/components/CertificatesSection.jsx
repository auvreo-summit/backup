import { motion } from 'framer-motion';
import { GoldDivider } from './svg/GoldLine';
import { Award, Medal, Star, FileText, Trophy } from 'lucide-react';

const recognitions = [
  {
    icon: Award,
    title: 'Participation Certificates',
    description: 'Official certificates for all delegates recognizing their participation in the summit.',
  },
  {
    icon: Trophy,
    title: 'Best Delegate Awards',
    description: 'Prestigious awards recognizing outstanding performance in committee sessions.',
  },
  {
    icon: Medal,
    title: 'High Commendations',
    description: 'Special recognition for delegates demonstrating exceptional diplomatic skills.',
  },
  {
    icon: Star,
    title: 'Special Recognitions',
    description: 'Awards for outstanding contributions, research, and leadership during the summit.',
  },
  {
    icon: FileText,
    title: 'Letter of Participation',
    description: 'Official letter confirming participation, available on request for academic purposes.',
  },
];

export const CertificatesSection = () => {
  return (
    <section
      id="certificates"
      className="relative bg-[#340404] py-20 md:py-28 overflow-hidden"
      data-testid="certificates-section"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 pattern-madhubani opacity-10" />

      {/* Decorative corners */}
      <div className="absolute top-8 left-8 w-24 h-24 border-l border-t border-[#C9A44C]/15 hidden lg:block" />
      <div className="absolute bottom-8 right-8 w-24 h-24 border-r border-b border-[#C9A44C]/15 hidden lg:block" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="font-body text-xs uppercase tracking-[0.2em] sm:tracking-[0.3em] text-[#C9A44C] mb-3 block">
            Excellence Recognized
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#F4EDE4] tracking-tight mb-4 md:mb-6" data-testid="certificates-title">
            Certificates & <span className="text-[#C9A44C] gold-glow">Recognition</span>
          </h2>
          <GoldDivider />
          <p className="font-body text-base sm:text-lg text-[#F4EDE4]/70 max-w-2xl mx-auto mt-6 px-4">
            Your achievements deserve recognition. Every delegate receives official certification and outstanding performers receive special awards.
          </p>
        </motion.div>

        {/* Recognition Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {recognitions.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, borderColor: 'rgba(201, 164, 76, 0.5)' }}
              className={`relative bg-[#340404]/50 border border-[#C9A44C]/20 p-6 sm:p-8 transition-all duration-300 ${
                index === 1 ? 'lg:col-span-1 ring-1 ring-[#C9A44C]/30' : ''
              }`}
              data-testid={`certificate-item-${index}`}
            >
              {/* Best Delegate highlight */}
              {index === 1 && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-[#C9A44C] text-[#340404] text-[10px] font-body uppercase tracking-wider px-3 py-1">
                    Most Prestigious
                  </span>
                </div>
              )}

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#8B1E1E]/50 flex items-center justify-center flex-shrink-0 border border-[#C9A44C]/30">
                  <item.icon className="w-6 h-6 text-[#C9A44C]" />
                </div>
                <div>
                  <h3 className="font-heading text-lg sm:text-xl text-[#F4EDE4] mb-2">
                    {item.title}
                  </h3>
                  <p className="font-body text-sm text-[#F4EDE4]/60 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificatesSection;

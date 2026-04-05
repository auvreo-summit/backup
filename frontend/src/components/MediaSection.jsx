import { motion } from 'framer-motion';
import { GoldDivider } from './svg/GoldLine';
import { Camera, Video, Image, Share2, Download } from 'lucide-react';

const mediaFeatures = [
  {
    icon: Camera,
    title: 'Professional Photography',
    description: 'High-quality event photography capturing every moment of your summit experience.',
  },
  {
    icon: Video,
    title: 'Video Coverage',
    description: 'Documentary-style video coverage of key sessions, ceremonies, and highlights.',
  },
  {
    icon: Image,
    title: 'Digital Gallery',
    description: 'Access to a curated digital gallery of official summit photographs.',
  },
  {
    icon: Download,
    title: 'Post-Event Access',
    description: 'All delegates receive access to official photos and media after the summit.',
  },
];

export const MediaSection = () => {
  return (
    <section
      id="media"
      className="relative bg-[#F4EDE4] py-20 md:py-28 overflow-hidden"
      data-testid="media-section"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 pattern-dots opacity-20" />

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
            Capture Every Moment
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#340404] tracking-tight mb-4 md:mb-6" data-testid="media-title">
            Media & <span className="text-[#8B1E1E]">Photography</span> Coverage
          </h2>
          
          {/* Gold line */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="w-24 h-0.5 bg-gradient-to-r from-transparent via-[#C9A44C] to-transparent mx-auto mb-6"
          />
          
          <p className="font-body text-base sm:text-lg text-[#340404]/70 max-w-3xl mx-auto px-4">
            Full professional photography and media coverage will be provided throughout the summit. 
            Delegates will receive access to official summit photographs and media coverage after the event.
          </p>
        </motion.div>

        {/* Media Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {mediaFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-white/80 backdrop-blur-sm p-6 border border-[#C9A44C]/20 hover:border-[#C9A44C]/40 transition-all duration-300 text-center"
              data-testid={`media-feature-${index}`}
            >
              <div className="w-12 h-12 bg-[#340404] mx-auto flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-[#C9A44C]" />
              </div>
              <h3 className="font-heading text-lg text-[#340404] mb-2">{feature.title}</h3>
              <p className="font-body text-sm text-[#340404]/60">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MediaSection;

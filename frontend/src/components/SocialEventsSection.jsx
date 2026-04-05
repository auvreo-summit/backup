import { motion } from 'framer-motion';
import { GoldDivider } from './svg/GoldLine';
import { PartyPopper, Music, Utensils, MapPin, Trophy } from 'lucide-react';

const events = [
  {
    icon: PartyPopper,
    title: 'Delegate Social Night',
    description: 'An evening of celebration, music, and connections with fellow delegates from around the world.',
    highlight: true,
  },
  {
    icon: Music,
    title: 'Cultural Evening',
    description: 'Experience the rich tapestry of Indian culture through performances, art, and traditions.',
  },
  {
    icon: Utensils,
    title: 'Networking Dinner',
    description: 'Exclusive dinner sessions designed to foster meaningful connections and discussions.',
  },
  {
    icon: MapPin,
    title: 'City Experience',
    description: 'Guided exploration of Delhi\'s iconic landmarks, heritage sites, and local experiences.',
  },
  {
    icon: Trophy,
    title: 'Awards & Closing Ceremony',
    description: 'Celebrate achievements with an elegant closing ceremony recognizing outstanding delegates.',
    highlight: true,
  },
];

export const SocialEventsSection = () => {
  return (
    <section
      id="social-events"
      className="relative bg-[#340404] py-20 md:py-28 overflow-hidden"
      data-testid="social-events-section"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 pattern-madhubani opacity-10" />

      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-20 h-20 border border-[#C9A44C]/10 rotate-45 hidden lg:block" />
      <div className="absolute bottom-10 right-10 w-16 h-16 border border-[#C9A44C]/10 rotate-12 hidden lg:block" />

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
            Beyond The Conference
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#F4EDE4] tracking-tight mb-4 md:mb-6" data-testid="social-events-title">
            Social & <span className="text-[#C9A44C] gold-glow">Networking</span> Events
          </h2>
          <GoldDivider />
          <p className="font-body text-base sm:text-lg text-[#F4EDE4]/70 max-w-2xl mx-auto mt-6 px-4">
            The summit experience extends beyond committee sessions. Connect, celebrate, and create memories.
          </p>
        </motion.div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {events.map((event, index) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(201,164,76,0.15)' }}
              className={`relative bg-[#340404]/50 border transition-all duration-500 ${
                event.highlight 
                  ? 'border-[#C9A44C]/50 ring-1 ring-[#C9A44C]/20' 
                  : 'border-[#C9A44C]/20 hover:border-[#C9A44C]/40'
              }`}
              data-testid={`social-event-${index}`}
            >
              {/* Gold top border */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#C9A44C] to-transparent opacity-60" />
              
              {/* Highlight badge */}
              {event.highlight && (
                <div className="absolute -top-3 right-4">
                  <span className="bg-[#C9A44C] text-[#340404] text-[10px] font-body uppercase tracking-wider px-3 py-1">
                    Featured
                  </span>
                </div>
              )}

              <div className="p-6 sm:p-8 text-center">
                {/* Icon */}
                <div className="w-14 h-14 md:w-16 md:h-16 bg-[#8B1E1E]/50 mx-auto flex items-center justify-center mb-5 border border-[#C9A44C]/30">
                  <event.icon className="w-7 h-7 md:w-8 md:h-8 text-[#C9A44C]" />
                </div>

                {/* Title */}
                <h3 className="font-heading text-lg sm:text-xl text-[#F4EDE4] mb-3">
                  {event.title}
                </h3>

                {/* Description */}
                <p className="font-body text-sm text-[#F4EDE4]/60 leading-relaxed">
                  {event.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-12 font-body text-sm text-[#F4EDE4]/50"
        >
          Social events are included for outstation and international delegates. Delhi/NCR delegates can access via add-ons.
        </motion.p>
      </div>
    </section>
  );
};

export default SocialEventsSection;

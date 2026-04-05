import { motion } from 'framer-motion';
import { GoldDivider } from './svg/GoldLine';
import { IndianBorderTop } from './svg/IndianBorder';
import { Scale, Users, Radio, Newspaper, Mic, Flag } from 'lucide-react';

const committees = [
  {
    name: 'AIPPM',
    fullName: 'All India Political Parties Meet',
    description: 'Engage in domestic political discourse and policy-making simulation',
    icon: Scale,
  },
  {
    name: 'UNCSW',
    fullName: 'UN Commission on the Status of Women',
    description: 'Address global gender equality and women\'s empowerment issues',
    icon: Users,
  },
  {
    name: 'DISEC',
    fullName: 'Disarmament & International Security',
    description: 'Tackle global security challenges and disarmament policies',
    icon: Radio,
  },
  {
    name: 'International Press',
    fullName: 'International Press Corps',
    description: 'Report, analyze, and shape the narrative of the summit',
    icon: Newspaper,
  },
  {
    name: 'Influencer Summit',
    fullName: 'Digital Influencer Summit',
    description: 'Explore the intersection of social media and global affairs',
    icon: Mic,
  },
  {
    name: 'Formula 1 Committee',
    fullName: 'F1 Strategy & Management',
    description: 'Simulate high-stakes motorsport team management decisions',
    icon: Flag,
  },
];

export const CommitteesSection = () => {
  return (
    <section
      id="committees"
      className="relative bg-[#340404] py-24 md:py-32 overflow-hidden"
      data-testid="committees-section"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 pattern-madhubani opacity-20" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="font-body text-xs uppercase tracking-[0.3em] text-[#C9A44C] mb-4 block">
            Our Committees
          </span>
          <h2 className="font-heading text-3xl md:text-5xl text-[#F4EDE4] tracking-tight mb-6" data-testid="committees-title">
            Six Unique
            <br />
            <span className="text-[#C9A44C] gold-glow">Experiences</span>
          </h2>
          <GoldDivider />
        </motion.div>

        {/* Committees Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {committees.map((committee, index) => (
            <motion.div
              key={committee.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(201,164,76,0.15)' }}
              className="relative group"
              data-testid={`committee-card-${index}`}
            >
              {/* Card */}
              <div className="bg-[#ECE2D5] border border-[#C9A44C]/30 group-hover:border-[#C9A44C]/60 transition-all duration-500 overflow-hidden">
                {/* Top Border Pattern */}
                <IndianBorderTop className="opacity-60 group-hover:opacity-100 transition-opacity" />
                
                {/* Content */}
                <div className="p-8 pt-6">
                  {/* Icon */}
                  <div className="w-14 h-14 bg-[#340404] flex items-center justify-center mb-6 group-hover:bg-[#8B1E1E] transition-colors duration-300">
                    <committee.icon className="w-7 h-7 text-[#C9A44C]" />
                  </div>
                  
                  {/* Title */}
                  <h3 className="font-heading text-2xl text-[#340404] mb-2">
                    {committee.name}
                  </h3>
                  <p className="font-body text-sm text-[#8B1E1E] uppercase tracking-wider mb-4">
                    {committee.fullName}
                  </p>
                  
                  {/* Description */}
                  <p className="font-body text-sm text-[#340404]/70 leading-relaxed">
                    {committee.description}
                  </p>
                </div>

                {/* Bottom gold accent */}
                <div className="h-1 bg-gradient-to-r from-transparent via-[#C9A44C] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-16 font-body text-[#F4EDE4]/70"
        >
          Each committee offers a unique experience tailored to your interests and expertise.
        </motion.p>
      </div>
    </section>
  );
};

export default CommitteesSection;

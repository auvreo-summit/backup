import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { GoldDivider } from './svg/GoldLine';
import { MadhubaniDivider } from './svg/MadhubaniPattern';
import { MapPin, Plane, Building2, Hotel, Globe, Clock, AlertCircle, CheckCircle, Star } from 'lucide-react';
import { getCurrentPhase, getPhaseInfo, getTimeUntilNextPhase, formatDate, REGISTRATION_PHASES } from '../utils/registrationPhases';

const packages = [
  {
    category: 'Delhi / NCR Delegates',
    icon: MapPin,
    description: '2-Day Core Conference experience',
    duration: '2 Days',
    tiers: [
      { name: 'Early Bird', price: '₹2,200', phase: 'EARLY_BIRD' },
      { name: 'Regular', price: '₹2,800', phase: 'REGULAR' },
      { name: 'Late', price: '₹3,500', phase: 'LATE' },
    ],
  },
  {
    category: 'Outstation Delegates',
    icon: Plane,
    description: '3-Day Summit Experience including socials & networking events',
    duration: '3 Days',
    tiers: [
      { name: 'Early Bird', price: '₹2,800', phase: 'EARLY_BIRD' },
      { name: 'Regular', price: '₹3,500', phase: 'REGULAR' },
      { name: 'Late', price: '₹4,200', phase: 'LATE' },
    ],
  },
  {
    category: 'Tier-2 Accommodation',
    icon: Building2,
    description: 'Standard comfortable accommodation with all essential facilities',
    badge: '3★ Hotel',
    tiers: [
      { name: 'Early Bird', price: '₹3,999', phase: 'EARLY_BIRD' },
      { name: 'Regular', price: '₹4,999', phase: 'REGULAR' },
      { name: 'Late', price: '₹5,999', phase: 'LATE' },
    ],
  },
  {
    category: 'Tier-1 Accommodation',
    icon: Hotel,
    description: 'Premium comfort accommodation with upgraded facilities and priority arrangements',
    badge: '3.5★ Hotel',
    tiers: [
      { name: 'Early Bird', price: '₹7,999', phase: 'EARLY_BIRD' },
      { name: 'Regular', price: '₹8,999', phase: 'REGULAR' },
      { name: 'Late', price: '₹9,999', phase: 'LATE' },
    ],
  },
  {
    category: 'International Delegation',
    icon: Globe,
    description: '3-Day Full Experience + Cultural & Social Programs with 4★ accommodation',
    badge: '4★ Premium',
    duration: '3 Days',
    tiers: [
      { name: 'Early Bird', price: '$220', phase: 'EARLY_BIRD' },
      { name: 'Regular', price: '$250', phase: 'REGULAR' },
      { name: 'Late', price: '$300', phase: 'LATE' },
    ],
  },
];

// Phase Status Banner Component
const PhaseStatusBanner = ({ currentPhase, timeUntilNext }) => {
  const phaseInfo = REGISTRATION_PHASES[currentPhase];
  
  const phaseColors = {
    EARLY_BIRD: 'from-green-600 to-green-700',
    REGULAR: 'from-blue-600 to-blue-700',
    LATE: 'from-orange-600 to-orange-700',
    CLOSED: 'from-red-600 to-red-700',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className={`bg-gradient-to-r ${phaseColors[currentPhase]} p-4 sm:p-6 mb-12 border border-[#C9A44C]/30`}
      data-testid="phase-status-banner"
    >
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-full flex items-center justify-center">
            {currentPhase === 'EARLY_BIRD' && <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-white" />}
            {currentPhase === 'REGULAR' && <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-white" />}
            {currentPhase === 'LATE' && <AlertCircle className="w-5 h-5 sm:w-6 sm:h-6 text-white" />}
            {currentPhase === 'CLOSED' && <AlertCircle className="w-5 h-5 sm:w-6 sm:h-6 text-white" />}
          </div>
          <div>
            <p className="text-white/80 text-xs sm:text-sm uppercase tracking-wider">Current Phase</p>
            <p className="text-white font-heading text-xl sm:text-2xl">{phaseInfo.name} Registration</p>
          </div>
        </div>
        
        {timeUntilNext && currentPhase !== 'CLOSED' && (
          <div className="text-center md:text-right">
            <p className="text-white/80 text-xs sm:text-sm">{timeUntilNext.nextPhaseName} in</p>
            <p className="text-white font-heading text-lg sm:text-xl">
              {timeUntilNext.days} days, {timeUntilNext.hours} hours
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

// Phase Timeline Component
const PhaseTimeline = ({ currentPhase }) => {
  const phases = ['EARLY_BIRD', 'REGULAR', 'LATE'];
  const phaseIndex = phases.indexOf(currentPhase);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="mb-12 px-4"
    >
      <div className="flex items-center justify-between max-w-2xl mx-auto">
        {phases.map((phase, index) => {
          const isActive = phase === currentPhase;
          const isPast = index < phaseIndex;
          const phaseData = REGISTRATION_PHASES[phase];
          
          return (
            <div key={phase} className="flex flex-col items-center relative">
              {/* Connector line */}
              {index < phases.length - 1 && (
                <div 
                  className={`absolute top-4 left-1/2 w-full h-0.5 ${
                    isPast || isActive ? 'bg-[#C9A44C]' : 'bg-[#340404]/20'
                  }`}
                  style={{ width: '100%', left: '50%' }}
                />
              )}
              
              {/* Circle */}
              <div 
                className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center ${
                  isActive 
                    ? 'bg-[#C9A44C] ring-4 ring-[#C9A44C]/30' 
                    : isPast 
                      ? 'bg-[#C9A44C]' 
                      : 'bg-[#340404]/20'
                }`}
              >
                {isPast && <CheckCircle className="w-4 h-4 text-[#340404]" />}
                {isActive && <span className="w-2 h-2 bg-[#340404] rounded-full animate-pulse" />}
              </div>
              
              {/* Label */}
              <p className={`mt-2 text-xs sm:text-sm font-body ${
                isActive ? 'text-[#C9A44C] font-semibold' : isPast ? 'text-[#340404]' : 'text-[#340404]/50'
              }`}>
                {phaseData.name}
              </p>
              <p className={`text-[10px] sm:text-xs ${
                isActive ? 'text-[#340404]' : 'text-[#340404]/50'
              }`}>
                {phase === 'EARLY_BIRD' && 'Till Jun 30'}
                {phase === 'REGULAR' && 'Jul 1 - Sep 15'}
                {phase === 'LATE' && 'Sep 16 - Oct 10'}
              </p>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
};

export const DelegatePackages = () => {
  const [currentPhase, setCurrentPhase] = useState(getCurrentPhase());
  const [timeUntilNext, setTimeUntilNext] = useState(getTimeUntilNextPhase());

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPhase(getCurrentPhase());
      setTimeUntilNext(getTimeUntilNextPhase());
    }, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="packages"
      className="relative bg-[#F4EDE4] py-20 md:py-28 overflow-hidden"
      data-testid="packages-section"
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
          className="text-center mb-12"
        >
          <span className="font-body text-xs uppercase tracking-[0.2em] sm:tracking-[0.3em] text-[#8B1E1E] mb-4 block">
            Delegate Packages
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#340404] tracking-tight mb-6" data-testid="packages-title">
            Choose Your
            <br />
            <span className="text-[#8B1E1E]">Experience</span>
          </h2>
          <MadhubaniDivider />
          <p className="font-body text-base sm:text-lg text-[#340404]/70 max-w-2xl mx-auto mt-6 sm:mt-8 px-4">
            Secure your spot early for the best rates. Limited to 260 delegates worldwide.
          </p>
        </motion.div>

        {/* Phase Status Banner */}
        <PhaseStatusBanner currentPhase={currentPhase} timeUntilNext={timeUntilNext} />

        {/* Phase Timeline */}
        <PhaseTimeline currentPhase={currentPhase} />

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className={`relative bg-[#ECE2D5] border border-[#C9A44C]/30 hover:border-[#C9A44C]/60 transition-all duration-500 shadow-xl hover:shadow-[0_15px_40px_rgba(201,164,76,0.2)] ${
                pkg.badge ? 'ring-2 ring-[#C9A44C]/50' : ''
              }`}
              data-testid={`package-card-${index}`}
            >
              {/* Badge */}
              {pkg.badge && (
                <div className="absolute -top-3 right-4 bg-[#C9A44C] text-[#340404] px-3 sm:px-4 py-1 text-xs font-body uppercase tracking-wider">
                  {pkg.badge}
                </div>
              )}

              {/* Header */}
              <div className="bg-[#340404] p-4 sm:p-6 border-b border-[#C9A44C]/30">
                <div className="flex items-center justify-between mb-2 sm:mb-3">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#8B1E1E] flex items-center justify-center">
                      <pkg.icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#C9A44C]" />
                    </div>
                    <h3 className="font-heading text-lg sm:text-xl text-[#F4EDE4]">{pkg.category}</h3>
                  </div>
                  {pkg.duration && (
                    <span className="text-[10px] sm:text-xs bg-[#C9A44C]/20 text-[#C9A44C] px-2 py-1 font-body uppercase tracking-wider">
                      {pkg.duration}
                    </span>
                  )}
                </div>
                <p className="font-body text-xs sm:text-sm text-[#F4EDE4]/70">{pkg.description}</p>
              </div>

              {/* Pricing Tiers */}
              <div className="p-4 sm:p-6 space-y-3 sm:space-y-4">
                {pkg.tiers.map((tier) => {
                  const isCurrentPhase = tier.phase === currentPhase;
                  const isPastPhase = 
                    (tier.phase === 'EARLY_BIRD' && ['REGULAR', 'LATE', 'CLOSED'].includes(currentPhase)) ||
                    (tier.phase === 'REGULAR' && ['LATE', 'CLOSED'].includes(currentPhase));
                  
                  return (
                    <div
                      key={tier.name}
                      className={`flex justify-between items-center p-3 sm:p-4 transition-all duration-300 ${
                        isCurrentPhase
                          ? 'bg-[#340404] border-2 border-[#C9A44C] shadow-lg'
                          : isPastPhase
                            ? 'bg-[#F4EDE4]/50 border border-[#C9A44C]/10 opacity-50'
                            : 'bg-[#F4EDE4] border border-[#C9A44C]/20'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {isCurrentPhase && (
                          <span className="w-2 h-2 bg-[#C9A44C] rounded-full animate-pulse" />
                        )}
                        {isPastPhase && (
                          <span className="w-2 h-2 bg-[#340404]/30 rounded-full" />
                        )}
                        <span
                          className={`font-body text-xs sm:text-sm uppercase tracking-wider ${
                            isCurrentPhase ? 'text-[#C9A44C] font-semibold' : isPastPhase ? 'text-[#340404]/40 line-through' : 'text-[#340404]/70'
                          }`}
                        >
                          {tier.name}
                        </span>
                        {isCurrentPhase && (
                          <span className="text-[8px] sm:text-[10px] bg-[#C9A44C] text-[#340404] px-1.5 sm:px-2 py-0.5 uppercase tracking-wider font-semibold ml-1">
                            Active
                          </span>
                        )}
                      </div>
                      <span
                        className={`font-heading text-lg sm:text-xl ${
                          isCurrentPhase ? 'text-[#F4EDE4]' : isPastPhase ? 'text-[#340404]/40' : 'text-[#340404]'
                        }`}
                      >
                        {tier.price}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Apply Button */}
              <div className="p-4 sm:p-6 pt-0">
                <motion.a
                  href="https://beacons.ai/auvreosummit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-[#B83333] text-white text-center border border-[#C9A44C] py-2.5 sm:py-3 uppercase tracking-wider sm:tracking-widest text-xs sm:text-sm font-body hover:bg-[#8B1E1E] hover:shadow-[0_0_15px_rgba(201,164,76,0.3)] transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  data-testid={`package-apply-btn-${index}`}
                >
                  Select Package
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Early Bird Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="inline-block bg-[#340404] px-6 sm:px-8 py-4 border border-[#C9A44C]/40 mb-6">
            <p className="font-body text-xs sm:text-sm text-[#C9A44C] uppercase tracking-wider mb-1">
              {currentPhase === 'EARLY_BIRD' ? '🎯 Early Bird Active' : currentPhase === 'REGULAR' ? '📝 Regular Registration' : currentPhase === 'LATE' ? '⚡ Last Chance' : '🚫 Registration Closed'}
            </p>
            <p className="font-body text-sm sm:text-base text-[#F4EDE4]/80">
              {currentPhase === 'EARLY_BIRD' 
                ? 'Lock in the best rates before June 30!' 
                : currentPhase === 'REGULAR'
                  ? 'Standard rates until September 15'
                  : currentPhase === 'LATE'
                    ? 'Limited spots remaining - register now!'
                    : 'Registration has closed for this summit'}
            </p>
          </div>

          {/* Important Note about 2-day/3-day format */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto bg-[#ECE2D5] border-l-4 border-[#C9A44C] p-4 sm:p-6 text-left mb-6"
            data-testid="summit-format-note"
          >
            <p className="font-body text-sm sm:text-base text-[#340404]/90 leading-relaxed mb-3">
              <span className="font-semibold text-[#8B1E1E]">📅 Summit Format:</span> International and outstation delegates will experience a <strong>3-day summit format</strong>, while Delhi/NCR delegates will attend the <strong>2-day core conference</strong>. Additional days can be accessed through add-ons.
            </p>
            <p className="font-body text-sm text-[#340404]/80 mb-3">
              <span className="font-semibold text-[#8B1E1E]">🌟 Pre-Summit Experience:</span> The program begins <strong>unofficially</strong> for outstation and international delegates with <strong>cultural & social programs</strong> at a reputed <strong>4-star hotel</strong>. Interested Delhi/NCR delegates can also join this exclusive experience through an <strong>add-on</strong>.
            </p>
            <p className="font-body text-sm text-[#340404]/70">
              <span className="font-semibold">💡 Note:</span> Delegates may contact the team to request accommodation upgrades or customized arrangements.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default DelegatePackages;

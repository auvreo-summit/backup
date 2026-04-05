import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export const CountdownTimer = ({ className = "" }) => {
  const targetDate = new Date('2026-10-17T09:00:00+05:30').getTime();
  
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const timeUnits = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 1.6 }}
      className={`text-center ${className}`}
      data-testid="countdown-timer"
    >
      {/* Countdown Grid */}
      <div className="flex justify-center items-center gap-2 sm:gap-3 md:gap-4 mb-3 md:mb-4">
        {timeUnits.map((unit, index) => (
          <div key={unit.label} className="flex items-center gap-2 sm:gap-3 md:gap-4">
            <motion.div
              className="flex flex-col items-center"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <div className="relative">
                <div className="bg-[#340404]/50 border border-[#C9A44C]/30 px-2 py-1.5 sm:px-3 sm:py-2 md:px-4 md:py-3 min-w-[50px] sm:min-w-[60px] md:min-w-[75px]">
                  <motion.span
                    key={unit.value}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="font-heading text-xl sm:text-2xl md:text-3xl text-[#C9A44C] gold-glow block"
                  >
                    {String(unit.value).padStart(2, '0')}
                  </motion.span>
                </div>
                {/* Decorative corner - hidden on very small screens */}
                <div className="absolute -top-0.5 -left-0.5 w-1.5 h-1.5 sm:w-2 sm:h-2 border-l border-t border-[#C9A44C]/50 hidden sm:block" />
                <div className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 sm:w-2 sm:h-2 border-r border-t border-[#C9A44C]/50 hidden sm:block" />
                <div className="absolute -bottom-0.5 -left-0.5 w-1.5 h-1.5 sm:w-2 sm:h-2 border-l border-b border-[#C9A44C]/50 hidden sm:block" />
                <div className="absolute -bottom-0.5 -right-0.5 w-1.5 h-1.5 sm:w-2 sm:h-2 border-r border-b border-[#C9A44C]/50 hidden sm:block" />
              </div>
              <span className="font-body text-[10px] sm:text-xs uppercase tracking-wider text-[#F4EDE4]/60 mt-1 sm:mt-2">
                {unit.label}
              </span>
            </motion.div>
            {index < timeUnits.length - 1 && (
              <span className="font-heading text-lg sm:text-xl md:text-2xl text-[#C9A44C]/50 hidden sm:block">:</span>
            )}
          </div>
        ))}
      </div>

      {/* Early Bird Text */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 2 }}
        className="font-body text-xs sm:text-sm uppercase tracking-[0.1em] sm:tracking-[0.2em] text-[#C9A44C] mt-3 md:mt-4 px-2"
        data-testid="early-bird-text"
      >
        ✨ Early Bird Registrations Closing Soon ✨
      </motion.p>
    </motion.div>
  );
};

export default CountdownTimer;

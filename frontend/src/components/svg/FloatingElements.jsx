import { motion } from 'framer-motion';

export const FloatingLotus = ({ className = "", size = 60, delay = 0 }) => {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 60 60"
      className={className}
      animate={{
        y: [0, -10, 0],
        rotate: [0, 5, -5, 0],
      }}
      transition={{
        duration: 6,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      {/* Center */}
      <circle cx="30" cy="30" r="5" fill="#C9A44C" opacity="0.4" />
      {/* Petals */}
      <path
        d="M30 25 Q25 15 30 5 Q35 15 30 25"
        fill="none"
        stroke="#C9A44C"
        strokeWidth="1"
        opacity="0.5"
      />
      <path
        d="M35 28 Q45 23 55 28 Q45 33 35 28"
        fill="none"
        stroke="#C9A44C"
        strokeWidth="1"
        opacity="0.5"
      />
      <path
        d="M25 28 Q15 23 5 28 Q15 33 25 28"
        fill="none"
        stroke="#C9A44C"
        strokeWidth="1"
        opacity="0.5"
      />
      <path
        d="M27 34 Q17 44 22 54 Q32 44 27 34"
        fill="none"
        stroke="#C9A44C"
        strokeWidth="1"
        opacity="0.5"
      />
      <path
        d="M33 34 Q43 44 38 54 Q28 44 33 34"
        fill="none"
        stroke="#C9A44C"
        strokeWidth="1"
        opacity="0.5"
      />
    </motion.svg>
  );
};

export const FloatingDiamond = ({ className = "", size = 30, delay = 0 }) => {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 30 30"
      className={className}
      animate={{
        y: [0, -8, 0],
        opacity: [0.3, 0.6, 0.3],
      }}
      transition={{
        duration: 4,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <path
        d="M15 2 L28 15 L15 28 L2 15 Z"
        fill="none"
        stroke="#C9A44C"
        strokeWidth="1"
      />
      <path
        d="M15 8 L22 15 L15 22 L8 15 Z"
        fill="#C9A44C"
        opacity="0.2"
      />
    </motion.svg>
  );
};

export const FloatingStar = ({ className = "", size = 24, delay = 0 }) => {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={className}
      animate={{
        scale: [1, 1.2, 1],
        rotate: [0, 180, 360],
        opacity: [0.2, 0.5, 0.2],
      }}
      transition={{
        duration: 8,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <path
        d="M12 2 L14 9 L21 9 L15 13 L17 21 L12 16 L7 21 L9 13 L3 9 L10 9 Z"
        fill="#C9A44C"
        opacity="0.3"
      />
    </motion.svg>
  );
};

export const FloatingParticles = ({ count = 15, className = "" }) => {
  const particles = Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 4 + 2,
    delay: Math.random() * 5,
    duration: Math.random() * 4 + 4,
  }));

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-[#C9A44C]"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.1, 0.4, 0.1],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

export default FloatingLotus;

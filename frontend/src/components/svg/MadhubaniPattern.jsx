import { motion } from 'framer-motion';

export const MadhubaniPattern = ({ className = "", width = "100%", height = 60, opacity = 0.2 }) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 1200 60"
      preserveAspectRatio="xMidYMid slice"
      className={className}
    >
      <defs>
        <pattern id="madhubani-lotus" x="0" y="0" width="100" height="60" patternUnits="userSpaceOnUse">
          {/* Lotus Petal Pattern */}
          <motion.path
            d="M50 30 Q40 15 50 5 Q60 15 50 30"
            fill="none"
            stroke="#C9A44C"
            strokeWidth="1"
            opacity={opacity}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
          />
          <motion.path
            d="M50 30 Q35 25 30 30 Q35 35 50 30"
            fill="none"
            stroke="#C9A44C"
            strokeWidth="1"
            opacity={opacity}
          />
          <motion.path
            d="M50 30 Q65 25 70 30 Q65 35 50 30"
            fill="none"
            stroke="#C9A44C"
            strokeWidth="1"
            opacity={opacity}
          />
          {/* Small decorative dots */}
          <circle cx="50" cy="30" r="2" fill="#C9A44C" opacity={opacity * 0.8} />
          <circle cx="20" cy="50" r="1.5" fill="#C9A44C" opacity={opacity * 0.5} />
          <circle cx="80" cy="50" r="1.5" fill="#C9A44C" opacity={opacity * 0.5} />
          {/* Connecting arches */}
          <path
            d="M0 55 Q25 45 50 55 Q75 45 100 55"
            fill="none"
            stroke="#C9A44C"
            strokeWidth="0.5"
            opacity={opacity * 0.6}
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#madhubani-lotus)" />
    </svg>
  );
};

export const MadhubaniDivider = ({ className = "" }) => {
  return (
    <div className={`w-full flex items-center justify-center py-4 ${className}`}>
      <svg width="200" height="30" viewBox="0 0 200 30">
        {/* Left decorative element */}
        <motion.path
          d="M0 15 L30 15"
          stroke="#C9A44C"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          transition={{ duration: 0.8 }}
        />
        <motion.path
          d="M35 15 Q50 5 65 15 Q80 25 95 15"
          fill="none"
          stroke="#C9A44C"
          strokeWidth="1.5"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        />
        {/* Center lotus */}
        <motion.circle
          cx="100"
          cy="15"
          r="6"
          fill="none"
          stroke="#C9A44C"
          strokeWidth="1.5"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        />
        <motion.circle
          cx="100"
          cy="15"
          r="3"
          fill="#C9A44C"
          opacity="0.5"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 0.4, delay: 0.8 }}
        />
        {/* Right decorative element */}
        <motion.path
          d="M105 15 Q120 5 135 15 Q150 25 165 15"
          fill="none"
          stroke="#C9A44C"
          strokeWidth="1.5"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        />
        <motion.path
          d="M170 15 L200 15"
          stroke="#C9A44C"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        />
      </svg>
    </div>
  );
};

export default MadhubaniPattern;

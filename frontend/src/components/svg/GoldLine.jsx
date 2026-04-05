import { motion } from 'framer-motion';

export const GoldLine = ({ className = "", delay = 0 }) => {
  return (
    <motion.div
      className={`w-full flex justify-center ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay }}
    >
      <svg width="400" height="4" viewBox="0 0 400 4">
        <defs>
          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="20%" stopColor="#C9A44C" />
            <stop offset="50%" stopColor="#E5C878" />
            <stop offset="80%" stopColor="#C9A44C" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>
        <motion.line
          x1="0"
          y1="2"
          x2="400"
          y2="2"
          stroke="url(#goldGradient)"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.5, delay: delay + 0.5, ease: "easeOut" }}
        />
      </svg>
    </motion.div>
  );
};

export const GoldDivider = ({ className = "" }) => {
  return (
    <div className={`w-full py-8 ${className}`}>
      <svg width="100%" height="20" viewBox="0 0 800 20" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="goldDividerGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="30%" stopColor="#C9A44C" />
            <stop offset="50%" stopColor="#E5C878" />
            <stop offset="70%" stopColor="#C9A44C" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>
        {/* Main line */}
        <motion.line
          x1="100"
          y1="10"
          x2="700"
          y2="10"
          stroke="url(#goldDividerGradient)"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          transition={{ duration: 1.2 }}
          viewport={{ once: true }}
        />
        {/* Center diamond */}
        <motion.path
          d="M395 10 L400 5 L405 10 L400 15 Z"
          fill="#C9A44C"
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          viewport={{ once: true }}
        />
        {/* Side diamonds */}
        <motion.path
          d="M300 10 L303 7 L306 10 L303 13 Z"
          fill="#C9A44C"
          opacity="0.6"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 0.4, delay: 1 }}
          viewport={{ once: true }}
        />
        <motion.path
          d="M494 10 L497 7 L500 10 L497 13 Z"
          fill="#C9A44C"
          opacity="0.6"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 0.4, delay: 1 }}
          viewport={{ once: true }}
        />
      </svg>
    </div>
  );
};

export default GoldLine;

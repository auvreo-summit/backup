import { motion } from 'framer-motion';

export const AshokaChakra = ({ className = "", size = 300, animate = true }) => {
  const spokes = 24;
  const radius = size / 2 - 10;
  const centerX = size / 2;
  const centerY = size / 2;

  const spokeLines = [];
  for (let i = 0; i < spokes; i++) {
    const angle = (i * 360) / spokes;
    const radian = (angle * Math.PI) / 180;
    const x2 = centerX + Math.cos(radian) * radius;
    const y2 = centerY + Math.sin(radian) * radius;
    spokeLines.push(
      <motion.line
        key={i}
        x1={centerX}
        y1={centerY}
        x2={x2}
        y2={y2}
        stroke="#C9A44C"
        strokeWidth="1"
        opacity="0.3"
        initial={animate ? { pathLength: 0 } : {}}
        animate={animate ? { pathLength: 1 } : {}}
        transition={{ duration: 1.5, delay: i * 0.05 }}
      />
    );
  }

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={className}
      animate={animate ? { rotate: 360 } : {}}
      transition={animate ? { duration: 120, repeat: Infinity, ease: "linear" } : {}}
    >
      {/* Outer Circle */}
      <motion.circle
        cx={centerX}
        cy={centerY}
        r={radius}
        fill="none"
        stroke="#C9A44C"
        strokeWidth="2"
        opacity="0.4"
        initial={animate ? { pathLength: 0 } : {}}
        animate={animate ? { pathLength: 1 } : {}}
        transition={{ duration: 2 }}
      />
      {/* Inner Circle */}
      <motion.circle
        cx={centerX}
        cy={centerY}
        r={radius * 0.3}
        fill="none"
        stroke="#C9A44C"
        strokeWidth="1.5"
        opacity="0.3"
        initial={animate ? { pathLength: 0 } : {}}
        animate={animate ? { pathLength: 1 } : {}}
        transition={{ duration: 1.5, delay: 0.5 }}
      />
      {/* Spokes */}
      {spokeLines}
    </motion.svg>
  );
};

export default AshokaChakra;

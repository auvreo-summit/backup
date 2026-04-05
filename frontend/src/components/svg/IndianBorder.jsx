import { motion } from 'framer-motion';

export const IndianBorderTop = ({ className = "" }) => {
  return (
    <svg
      width="100%"
      height="12"
      viewBox="0 0 400 12"
      preserveAspectRatio="xMidYMid slice"
      className={className}
    >
      <defs>
        <pattern id="indianBorderPattern" x="0" y="0" width="40" height="12" patternUnits="userSpaceOnUse">
          {/* Arch pattern */}
          <path
            d="M0 12 Q10 0 20 12 Q30 0 40 12"
            fill="none"
            stroke="#C9A44C"
            strokeWidth="1.5"
          />
          {/* Small dots */}
          <circle cx="20" cy="8" r="1.5" fill="#C9A44C" opacity="0.6" />
        </pattern>
      </defs>
      <rect width="100%" height="12" fill="url(#indianBorderPattern)" />
    </svg>
  );
};

export const IndianCorner = ({ position = "top-left", size = 40 }) => {
  const rotations = {
    "top-left": 0,
    "top-right": 90,
    "bottom-right": 180,
    "bottom-left": 270,
  };

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      style={{ transform: `rotate(${rotations[position]}deg)` }}
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      {/* Corner decorative pattern */}
      <path
        d="M0 0 L15 0 Q20 0 20 5 L20 20 Q20 25 15 25 L5 25 Q0 25 0 20 L0 0"
        fill="none"
        stroke="#C9A44C"
        strokeWidth="1.5"
      />
      {/* Inner curve */}
      <path
        d="M5 5 Q5 15 15 15"
        fill="none"
        stroke="#C9A44C"
        strokeWidth="1"
        opacity="0.6"
      />
      {/* Small decorative dot */}
      <circle cx="8" cy="8" r="2" fill="#C9A44C" opacity="0.5" />
    </motion.svg>
  );
};

export const CardBorder = ({ children, className = "" }) => {
  return (
    <div className={`relative ${className}`}>
      {/* Corner decorations */}
      <div className="absolute -top-1 -left-1">
        <IndianCorner position="top-left" size={32} />
      </div>
      <div className="absolute -top-1 -right-1">
        <IndianCorner position="top-right" size={32} />
      </div>
      <div className="absolute -bottom-1 -right-1">
        <IndianCorner position="bottom-right" size={32} />
      </div>
      <div className="absolute -bottom-1 -left-1">
        <IndianCorner position="bottom-left" size={32} />
      </div>
      {/* Top border pattern */}
      <div className="absolute top-0 left-8 right-8">
        <IndianBorderTop />
      </div>
      {/* Content */}
      {children}
    </div>
  );
};

export default IndianBorderTop;

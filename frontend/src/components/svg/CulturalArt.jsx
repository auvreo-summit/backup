import { motion } from 'framer-motion';

// Diya (lamp) icon for bullet points
export const DiyaIcon = ({ className = "", size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
    {/* Flame */}
    <motion.path
      d="M12 3 Q9 7 12 11 Q15 7 12 3"
      fill="#C9A44C"
      animate={{
        scale: [1, 1.1, 1],
        opacity: [0.8, 1, 0.8],
      }}
      transition={{
        duration: 1.5,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
    {/* Lamp base */}
    <path
      d="M8 12 Q8 14 10 15 L14 15 Q16 14 16 12 L8 12"
      fill="#B83333"
    />
    {/* Lamp bottom */}
    <path
      d="M9 15 L9 18 Q9 20 12 20 Q15 20 15 18 L15 15"
      fill="#8B1E1E"
    />
  </svg>
);

// Gold Mandala for splash screen background
export const GoldMandala = ({ className = "", size = 400, opacity = 0.1 }) => {
  const petals = 12;
  const layers = 3;

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 400 400"
      className={className}
      style={{ opacity }}
      animate={{ rotate: 360 }}
      transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
    >
      {/* Center circles */}
      <circle cx="200" cy="200" r="20" fill="none" stroke="#C9A44C" strokeWidth="1" />
      <circle cx="200" cy="200" r="10" fill="#C9A44C" opacity="0.3" />

      {/* Petal layers */}
      {Array.from({ length: layers }).map((_, layerIndex) => {
        const radius = 60 + layerIndex * 50;
        return Array.from({ length: petals }).map((_, i) => {
          const angle = (i * 360) / petals;
          
          return (
            <g key={`${layerIndex}-${i}`} transform={`rotate(${angle}, 200, 200)`}>
              {/* Petal shape */}
              <path
                d={`M200 ${200 - radius + 20} Q${200 - 15} ${200 - radius / 2} 200 ${200 - radius} Q${200 + 15} ${200 - radius / 2} 200 ${200 - radius + 20}`}
                fill="none"
                stroke="#C9A44C"
                strokeWidth="0.5"
              />
              {/* Small decorative dot */}
              <circle
                cx="200"
                cy={200 - radius}
                r="3"
                fill="#C9A44C"
                opacity="0.5"
              />
            </g>
          );
        });
      })}

      {/* Outer ring */}
      <circle cx="200" cy="200" r="180" fill="none" stroke="#C9A44C" strokeWidth="1" />
      <circle cx="200" cy="200" r="175" fill="none" stroke="#C9A44C" strokeWidth="0.5" strokeDasharray="5,5" />
    </motion.svg>
  );
};

// Floating Madhubani Lotus Motif
export const MadhubaniLotusMotif = ({ className = "", size = 60, opacity = 0.15 }) => (
  <motion.svg
    width={size}
    height={size}
    viewBox="0 0 60 60"
    className={className}
    style={{ opacity }}
    animate={{
      y: [0, -5, 0],
      rotate: [0, 5, -5, 0],
    }}
    transition={{
      duration: 8,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  >
    {/* Center */}
    <circle cx="30" cy="30" r="6" fill="none" stroke="#C9A44C" strokeWidth="1" />
    <circle cx="30" cy="30" r="3" fill="#C9A44C" />
    
    {/* Petals */}
    <path d="M30 24 Q25 15 30 6 Q35 15 30 24" fill="none" stroke="#C9A44C" strokeWidth="1" />
    <path d="M30 36 Q25 45 30 54 Q35 45 30 36" fill="none" stroke="#C9A44C" strokeWidth="1" />
    <path d="M24 30 Q15 25 6 30 Q15 35 24 30" fill="none" stroke="#C9A44C" strokeWidth="1" />
    <path d="M36 30 Q45 25 54 30 Q45 35 36 30" fill="none" stroke="#C9A44C" strokeWidth="1" />
    
    {/* Diagonal petals */}
    <path d="M25 25 Q18 18 12 12 Q22 18 25 25" fill="none" stroke="#C9A44C" strokeWidth="0.5" />
    <path d="M35 25 Q42 18 48 12 Q38 18 35 25" fill="none" stroke="#C9A44C" strokeWidth="0.5" />
    <path d="M25 35 Q18 42 12 48 Q22 42 25 35" fill="none" stroke="#C9A44C" strokeWidth="0.5" />
    <path d="M35 35 Q42 42 48 48 Q38 42 35 35" fill="none" stroke="#C9A44C" strokeWidth="0.5" />
  </motion.svg>
);

// India Gate silhouette for backgrounds
export const IndiaGateSilhouette = ({ className = "", opacity = 0.1 }) => (
  <svg
    viewBox="0 0 200 150"
    className={className}
    style={{ opacity }}
  >
    <path
      d="M50 150 L50 60 L55 60 L55 50 L65 50 L65 35 Q80 20 100 20 Q120 20 135 35 L135 50 L145 50 L145 60 L150 60 L150 150 M70 150 L70 80 L130 80 L130 150 M85 150 Q100 100 115 150"
      fill="none"
      stroke="#C9A44C"
      strokeWidth="1"
    />
  </svg>
);

// Red Fort silhouette for backgrounds
export const RedFortSilhouette = ({ className = "", opacity = 0.1 }) => (
  <svg
    viewBox="0 0 250 120"
    className={className}
    style={{ opacity }}
  >
    <path
      d="M10 120 L10 60 L20 60 L20 45 L30 35 L40 45 L40 60 L60 60 L60 45 L70 35 L80 45 L80 60 L100 60 L100 45 L110 35 L120 45 L120 60 L140 60 L140 45 L150 35 L160 45 L160 60 L180 60 L180 45 L190 35 L200 45 L200 60 L220 60 L220 45 L230 35 L240 45 L240 60 L240 120"
      fill="none"
      stroke="#C9A44C"
      strokeWidth="1"
    />
    {/* Gate arch */}
    <path
      d="M100 120 Q125 70 150 120"
      fill="none"
      stroke="#C9A44C"
      strokeWidth="1"
    />
    {/* Crenellations */}
    <path
      d="M10 60 L15 55 L20 60 M60 60 L65 55 L70 60 M100 60 L105 55 L110 60 M140 60 L145 55 L150 60 M180 60 L185 55 L190 60 M220 60 L225 55 L230 60"
      fill="none"
      stroke="#C9A44C"
      strokeWidth="0.5"
    />
  </svg>
);

// Rangoli Pattern for section backgrounds
export const RangoliPattern = ({ className = "", size = 120, opacity = 0.1 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 120 120"
    className={className}
    style={{ opacity }}
  >
    {/* Outer circle */}
    <circle cx="60" cy="60" r="55" fill="none" stroke="#C9A44C" strokeWidth="1" />
    {/* Inner circles */}
    <circle cx="60" cy="60" r="40" fill="none" stroke="#C9A44C" strokeWidth="0.5" />
    <circle cx="60" cy="60" r="25" fill="none" stroke="#C9A44C" strokeWidth="0.5" />
    <circle cx="60" cy="60" r="10" fill="#C9A44C" opacity="0.3" />
    
    {/* Petal pattern */}
    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
      <g key={angle} transform={`rotate(${angle}, 60, 60)`}>
        <path
          d="M60 5 Q50 30 60 45 Q70 30 60 5"
          fill="none"
          stroke="#C9A44C"
          strokeWidth="0.5"
        />
        <circle cx="60" cy="18" r="2" fill="#C9A44C" opacity="0.5" />
      </g>
    ))}
    
    {/* Diagonal dots */}
    {[22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map((angle) => {
      const rad = (angle * Math.PI) / 180;
      const x = 60 + Math.cos(rad) * 48;
      const y = 60 + Math.sin(rad) * 48;
      return <circle key={angle} cx={x} cy={y} r="3" fill="#C9A44C" opacity="0.4" />;
    })}
  </svg>
);

// Peacock feather motif
export const PeacockFeather = ({ className = "", size = 80, opacity = 0.15 }) => (
  <motion.svg
    width={size}
    height={size * 2}
    viewBox="0 0 80 160"
    className={className}
    style={{ opacity }}
    animate={{
      rotate: [-3, 3, -3],
    }}
    transition={{
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  >
    {/* Stem */}
    <path
      d="M40 160 Q38 100 40 40"
      fill="none"
      stroke="#C9A44C"
      strokeWidth="1"
    />
    {/* Eye pattern */}
    <ellipse cx="40" cy="35" rx="25" ry="30" fill="none" stroke="#C9A44C" strokeWidth="1" />
    <ellipse cx="40" cy="35" rx="18" ry="22" fill="none" stroke="#8B1E1E" strokeWidth="0.5" />
    <ellipse cx="40" cy="35" rx="10" ry="12" fill="none" stroke="#C9A44C" strokeWidth="0.5" />
    <circle cx="40" cy="35" r="5" fill="#C9A44C" opacity="0.5" />
    {/* Feather strands */}
    <path d="M15 35 Q25 30 40 25" fill="none" stroke="#C9A44C" strokeWidth="0.3" />
    <path d="M65 35 Q55 30 40 25" fill="none" stroke="#C9A44C" strokeWidth="0.3" />
    <path d="M20 50 Q30 45 40 45" fill="none" stroke="#C9A44C" strokeWidth="0.3" />
    <path d="M60 50 Q50 45 40 45" fill="none" stroke="#C9A44C" strokeWidth="0.3" />
  </motion.svg>
);

// Om symbol
export const OmSymbol = ({ className = "", size = 40, opacity = 0.2 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    className={className}
    style={{ opacity }}
  >
    <text
      x="50"
      y="70"
      textAnchor="middle"
      fill="#C9A44C"
      fontSize="60"
      fontFamily="serif"
    >
      ॐ
    </text>
  </svg>
);

export default { DiyaIcon, GoldMandala, MadhubaniLotusMotif, IndiaGateSilhouette, RedFortSilhouette, RangoliPattern, PeacockFeather, OmSymbol };

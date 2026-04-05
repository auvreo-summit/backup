import { motion } from 'framer-motion';

export const DelhiSkyline = ({ className = "", opacity = 0.15 }) => {
  return (
    <svg
      viewBox="0 0 1400 400"
      preserveAspectRatio="xMidYMax slice"
      className={`absolute inset-0 w-full h-full ${className}`}
    >
      {/* India Gate */}
      <motion.g
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: opacity, y: 0 }}
        transition={{ duration: 1.5, delay: 0.2 }}
      >
        <path
          d="M200 350 L200 200 L210 200 L210 180 L230 180 L230 150 Q250 130 270 150 L270 180 L290 180 L290 200 L300 200 L300 350"
          fill="none"
          stroke="#C9A44C"
          strokeWidth="1.5"
        />
        <path
          d="M220 350 L220 220 L280 220 L280 350"
          fill="none"
          stroke="#C9A44C"
          strokeWidth="1"
        />
        {/* Arch */}
        <path
          d="M235 350 Q250 290 265 350"
          fill="none"
          stroke="#C9A44C"
          strokeWidth="1"
        />
      </motion.g>

      {/* Red Fort */}
      <motion.g
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: opacity, y: 0 }}
        transition={{ duration: 1.5, delay: 0.4 }}
      >
        {/* Main structure */}
        <path
          d="M450 350 L450 250 L460 250 L460 230 L470 220 L480 230 L480 250 L520 250 L520 230 L530 220 L540 230 L540 250 L580 250 L580 230 L590 220 L600 230 L600 250 L610 250 L610 350"
          fill="none"
          stroke="#C9A44C"
          strokeWidth="1.5"
        />
        {/* Crenellations */}
        <path
          d="M450 250 L455 245 L460 250 M520 250 L525 245 L530 250 M540 250 L545 245 L550 250 M580 250 L585 245 L590 250 L595 245 L600 250"
          fill="none"
          stroke="#C9A44C"
          strokeWidth="1"
        />
        {/* Gate arch */}
        <path
          d="M500 350 Q530 280 560 350"
          fill="none"
          stroke="#C9A44C"
          strokeWidth="1"
        />
      </motion.g>

      {/* Qutub Minar */}
      <motion.g
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: opacity, y: 0 }}
        transition={{ duration: 1.5, delay: 0.6 }}
      >
        <path
          d="M750 350 L760 150 L765 140 L770 150 L780 350"
          fill="none"
          stroke="#C9A44C"
          strokeWidth="1.5"
        />
        {/* Balconies */}
        <path
          d="M755 200 L775 200 M752 250 L778 250 M748 300 L782 300"
          stroke="#C9A44C"
          strokeWidth="1"
        />
        {/* Decorative bands */}
        <path
          d="M758 180 L772 180 M756 220 L774 220 M754 270 L776 270"
          stroke="#C9A44C"
          strokeWidth="0.5"
        />
      </motion.g>

      {/* Lotus Temple */}
      <motion.g
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: opacity, y: 0 }}
        transition={{ duration: 1.5, delay: 0.8 }}
      >
        {/* Base */}
        <ellipse cx="950" cy="340" rx="60" ry="15" fill="none" stroke="#C9A44C" strokeWidth="1" />
        {/* Petals */}
        <path
          d="M920 340 Q920 280 950 240 Q980 280 980 340"
          fill="none"
          stroke="#C9A44C"
          strokeWidth="1.5"
        />
        <path
          d="M900 340 Q910 300 950 260"
          fill="none"
          stroke="#C9A44C"
          strokeWidth="1"
        />
        <path
          d="M1000 340 Q990 300 950 260"
          fill="none"
          stroke="#C9A44C"
          strokeWidth="1"
        />
        <path
          d="M930 340 Q935 290 950 250"
          fill="none"
          stroke="#C9A44C"
          strokeWidth="1"
        />
        <path
          d="M970 340 Q965 290 950 250"
          fill="none"
          stroke="#C9A44C"
          strokeWidth="1"
        />
      </motion.g>

      {/* Rashtrapati Bhavan */}
      <motion.g
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: opacity, y: 0 }}
        transition={{ duration: 1.5, delay: 1 }}
      >
        {/* Dome */}
        <path
          d="M1150 280 Q1150 220 1200 200 Q1250 220 1250 280"
          fill="none"
          stroke="#C9A44C"
          strokeWidth="1.5"
        />
        {/* Main building */}
        <path
          d="M1100 350 L1100 280 L1150 280 L1150 270 L1250 270 L1250 280 L1300 280 L1300 350"
          fill="none"
          stroke="#C9A44C"
          strokeWidth="1.5"
        />
        {/* Columns */}
        <path
          d="M1120 350 L1120 290 M1140 350 L1140 290 M1160 350 L1160 280 M1180 350 L1180 280 M1200 350 L1200 280 M1220 350 L1220 280 M1240 350 L1240 280 M1260 350 L1260 290 M1280 350 L1280 290"
          stroke="#C9A44C"
          strokeWidth="0.5"
        />
        {/* Flag */}
        <path
          d="M1200 200 L1200 180 M1200 180 L1215 185 L1200 190"
          stroke="#C9A44C"
          strokeWidth="1"
        />
      </motion.g>

      {/* Ground line */}
      <motion.path
        d="M0 350 L1400 350"
        stroke="#C9A44C"
        strokeWidth="0.5"
        opacity={opacity * 0.5}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2 }}
      />
    </svg>
  );
};

export default DelhiSkyline;

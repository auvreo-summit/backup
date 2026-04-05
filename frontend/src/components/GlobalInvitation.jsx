import { motion } from 'framer-motion';
import { GoldDivider } from './svg/GoldLine';

export const GlobalInvitation = () => {
  // Generate connection dots
  const dots = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: 20 + Math.random() * 60,
    y: 20 + Math.random() * 60,
    delay: Math.random() * 2,
    size: 3 + Math.random() * 4,
  }));

  // Connection lines between dots
  const connections = [
    { x1: 30, y1: 35, x2: 50, y2: 50 },
    { x1: 50, y1: 50, x2: 70, y2: 40 },
    { x1: 50, y1: 50, x2: 45, y2: 70 },
    { x1: 30, y1: 60, x2: 50, y2: 50 },
    { x1: 65, y1: 65, x2: 50, y2: 50 },
  ];

  return (
    <section
      id="global-invitation"
      className="relative bg-[#340404] py-24 md:py-32 overflow-hidden"
      data-testid="global-invitation-section"
    >
      {/* Globe Watermark Background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.svg
          viewBox="0 0 400 400"
          className="w-[600px] h-[600px] md:w-[800px] md:h-[800px] opacity-[0.08]"
          animate={{ rotate: 360 }}
          transition={{ duration: 200, repeat: Infinity, ease: "linear" }}
        >
          {/* Globe circles */}
          <circle cx="200" cy="200" r="180" fill="none" stroke="#C9A44C" strokeWidth="1" />
          <circle cx="200" cy="200" r="150" fill="none" stroke="#C9A44C" strokeWidth="0.5" />
          <circle cx="200" cy="200" r="120" fill="none" stroke="#C9A44C" strokeWidth="0.5" />
          {/* Latitude lines */}
          <ellipse cx="200" cy="200" rx="180" ry="60" fill="none" stroke="#C9A44C" strokeWidth="0.5" />
          <ellipse cx="200" cy="200" rx="180" ry="120" fill="none" stroke="#C9A44C" strokeWidth="0.5" />
          {/* Longitude lines */}
          <ellipse cx="200" cy="200" rx="60" ry="180" fill="none" stroke="#C9A44C" strokeWidth="0.5" />
          <ellipse cx="200" cy="200" rx="120" ry="180" fill="none" stroke="#C9A44C" strokeWidth="0.5" />
          <line x1="200" y1="20" x2="200" y2="380" stroke="#C9A44C" strokeWidth="0.5" />
          <line x1="20" y1="200" x2="380" y2="200" stroke="#C9A44C" strokeWidth="0.5" />
        </motion.svg>
      </div>

      {/* Floating Madhubani motifs in corners */}
      <div className="absolute top-10 left-10 opacity-15">
        <svg width="80" height="80" viewBox="0 0 80 80">
          <path d="M40 10 Q30 25 40 40 Q50 25 40 10" fill="none" stroke="#C9A44C" strokeWidth="1" />
          <path d="M40 40 Q25 30 10 40 Q25 50 40 40" fill="none" stroke="#C9A44C" strokeWidth="1" />
          <path d="M40 40 Q55 30 70 40 Q55 50 40 40" fill="none" stroke="#C9A44C" strokeWidth="1" />
          <path d="M40 40 Q30 55 40 70 Q50 55 40 40" fill="none" stroke="#C9A44C" strokeWidth="1" />
          <circle cx="40" cy="40" r="5" fill="#C9A44C" opacity="0.5" />
        </svg>
      </div>
      <div className="absolute bottom-10 right-10 opacity-15">
        <svg width="80" height="80" viewBox="0 0 80 80">
          <path d="M40 10 Q30 25 40 40 Q50 25 40 10" fill="none" stroke="#C9A44C" strokeWidth="1" />
          <path d="M40 40 Q25 30 10 40 Q25 50 40 40" fill="none" stroke="#C9A44C" strokeWidth="1" />
          <path d="M40 40 Q55 30 70 40 Q55 50 40 40" fill="none" stroke="#C9A44C" strokeWidth="1" />
          <path d="M40 40 Q30 55 40 70 Q50 55 40 40" fill="none" stroke="#C9A44C" strokeWidth="1" />
          <circle cx="40" cy="40" r="5" fill="#C9A44C" opacity="0.5" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Globe Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="relative flex items-center justify-center order-2 lg:order-1"
          >
            <svg
              viewBox="0 0 100 100"
              className="w-64 h-64 md:w-80 md:h-80"
            >
              {/* Main globe */}
              <motion.circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="#C9A44C"
                strokeWidth="1.5"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                transition={{ duration: 2 }}
                viewport={{ once: true }}
              />
              {/* Globe grid lines */}
              <motion.ellipse
                cx="50"
                cy="50"
                rx="45"
                ry="15"
                fill="none"
                stroke="#C9A44C"
                strokeWidth="0.5"
                opacity="0.5"
              />
              <motion.ellipse
                cx="50"
                cy="50"
                rx="45"
                ry="30"
                fill="none"
                stroke="#C9A44C"
                strokeWidth="0.5"
                opacity="0.5"
              />
              <motion.ellipse
                cx="50"
                cy="50"
                rx="15"
                ry="45"
                fill="none"
                stroke="#C9A44C"
                strokeWidth="0.5"
                opacity="0.5"
              />
              <motion.ellipse
                cx="50"
                cy="50"
                rx="30"
                ry="45"
                fill="none"
                stroke="#C9A44C"
                strokeWidth="0.5"
                opacity="0.5"
              />
              
              {/* Connection lines */}
              {connections.map((conn, i) => (
                <motion.line
                  key={i}
                  x1={conn.x1}
                  y1={conn.y1}
                  x2={conn.x2}
                  y2={conn.y2}
                  stroke="#C9A44C"
                  strokeWidth="0.5"
                  opacity="0.6"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 0.5 + i * 0.2 }}
                  viewport={{ once: true }}
                />
              ))}
              
              {/* Country dots */}
              {dots.map((dot) => (
                <motion.circle
                  key={dot.id}
                  cx={dot.x}
                  cy={dot.y}
                  r={dot.size / 2}
                  fill="#C9A44C"
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 0.8 }}
                  transition={{ duration: 0.5, delay: dot.delay }}
                  viewport={{ once: true }}
                />
              ))}
              
              {/* Pulsing center (India) */}
              <motion.circle
                cx="60"
                cy="55"
                r="4"
                fill="#B83333"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.8, 1, 0.8],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <motion.circle
                cx="60"
                cy="55"
                r="8"
                fill="none"
                stroke="#B83333"
                strokeWidth="1"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.5, 0, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </svg>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            <span className="font-body text-xs uppercase tracking-[0.2em] sm:tracking-[0.3em] text-[#C9A44C] mb-3 sm:mb-4 block">
              Welcome
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#F4EDE4] tracking-tight mb-6 sm:mb-8" data-testid="global-invitation-title">
              A Global
              <br />
              <span className="text-[#C9A44C] gold-glow">Invitation</span>
            </h2>

            <div className="space-y-4 sm:space-y-6 font-body text-base sm:text-lg text-[#F4EDE4]/90 leading-relaxed">
              <p data-testid="global-invitation-text-1">
                AUVREO International Youth Summit 2026 extends an open invitation to delegates from across the world.
              </p>
              <p data-testid="global-invitation-text-2">
                From India to every corner of the globe — we welcome thinkers, leaders, and changemakers to come together on one stage.
              </p>
              <p className="text-[#C9A44C] font-semibold" data-testid="global-invitation-text-3">
                260 delegates. Multiple nations. One shared platform.
              </p>
              <p data-testid="global-invitation-text-4">
                🌍 Be a part of a truly global youth experience in New Delhi.
              </p>
            </div>

            {/* Open to all countries badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="mt-6 sm:mt-8 inline-block"
            >
              <span className="font-body text-xs sm:text-sm uppercase tracking-[0.15em] sm:tracking-[0.2em] text-[#C9A44C] border border-[#C9A44C]/40 px-4 sm:px-6 py-2 sm:py-3">
                Open to All Countries
              </span>
            </motion.div>
          </motion.div>
        </div>

        <GoldDivider className="mt-12 sm:mt-16" />
      </div>
    </section>
  );
};

export default GlobalInvitation;

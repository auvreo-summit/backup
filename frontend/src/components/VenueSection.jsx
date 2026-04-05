import { motion } from 'framer-motion';
import { MadhubaniDivider } from './svg/MadhubaniPattern';
import { IndiaGateSilhouette, RedFortSilhouette } from './svg/CulturalArt';
import { MapPin, Calendar, Users } from 'lucide-react';

export const VenueSection = () => {
  return (
    <section
      id="venue"
      className="relative bg-[#F4EDE4] py-24 md:py-32 overflow-hidden"
      data-testid="venue-section"
    >
      {/* Background Image Overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/16892574/pexels-photo-16892574.jpeg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* India Gate Silhouette - Left */}
      <div className="absolute bottom-0 left-10 hidden lg:block">
        <IndiaGateSilhouette className="w-48 h-36" opacity={0.08} />
      </div>

      {/* Red Fort Silhouette - Right */}
      <div className="absolute bottom-0 right-10 hidden lg:block">
        <RedFortSilhouette className="w-64 h-32" opacity={0.08} />
      </div>

      {/* SVG Background - India Gate & Red Fort Silhouette */}
      <svg
        className="absolute bottom-0 left-0 right-0 w-full h-64 opacity-10"
        viewBox="0 0 1400 250"
        preserveAspectRatio="xMidYMax slice"
      >
        {/* India Gate */}
        <motion.path
          d="M200 250 L200 100 L210 100 L210 80 L230 80 L230 50 Q250 30 270 50 L270 80 L290 80 L290 100 L300 100 L300 250"
          fill="none"
          stroke="#340404"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          transition={{ duration: 2 }}
          viewport={{ once: true }}
        />
        <motion.path
          d="M235 250 Q250 190 265 250"
          fill="none"
          stroke="#340404"
          strokeWidth="1.5"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          viewport={{ once: true }}
        />

        {/* Red Fort */}
        <motion.path
          d="M550 250 L550 150 L560 150 L560 130 L570 120 L580 130 L580 150 L620 150 L620 130 L630 120 L640 130 L640 150 L680 150 L680 130 L690 120 L700 130 L700 150 L750 150 L750 250"
          fill="none"
          stroke="#340404"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          transition={{ duration: 2, delay: 0.3 }}
          viewport={{ once: true }}
        />
        <motion.path
          d="M620 250 Q650 180 680 250"
          fill="none"
          stroke="#340404"
          strokeWidth="1.5"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          transition={{ duration: 1.5, delay: 0.8 }}
          viewport={{ once: true }}
        />

        {/* Lotus Temple */}
        <motion.path
          d="M1050 250 Q1050 190 1100 160 Q1150 190 1150 250"
          fill="none"
          stroke="#340404"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          transition={{ duration: 2, delay: 0.6 }}
          viewport={{ once: true }}
        />
        <motion.path
          d="M1070 250 Q1080 200 1100 170"
          fill="none"
          stroke="#340404"
          strokeWidth="1.5"
        />
        <motion.path
          d="M1130 250 Q1120 200 1100 170"
          fill="none"
          stroke="#340404"
          strokeWidth="1.5"
        />

        {/* Ground Line */}
        <line x1="0" y1="250" x2="1400" y2="250" stroke="#340404" strokeWidth="1" opacity="0.3" />
      </svg>

      <div className="relative max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="font-body text-xs uppercase tracking-[0.3em] text-[#8B1E1E] mb-4 block">
            The Venue
          </span>
          <h2 className="font-heading text-4xl md:text-6xl text-[#340404] tracking-tight mb-4" data-testid="venue-title">
            New Delhi
          </h2>
          <p className="font-heading text-2xl md:text-3xl text-[#8B1E1E]">India</p>
          <MadhubaniDivider />
        </motion.div>

        {/* Venue Info Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-[#340404] p-8 text-center border border-[#C9A44C]/30"
            data-testid="venue-info-location"
          >
            <MapPin className="w-10 h-10 text-[#C9A44C] mx-auto mb-4" />
            <h3 className="font-heading text-xl text-[#F4EDE4] mb-2">Location</h3>
            <p className="font-body text-[#F4EDE4]/70">New Delhi, India</p>
            <p className="font-body text-sm text-[#C9A44C] mt-2">The Capital City</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="bg-[#340404] p-8 text-center border border-[#C9A44C]/30"
            data-testid="venue-info-dates"
          >
            <Calendar className="w-10 h-10 text-[#C9A44C] mx-auto mb-4" />
            <h3 className="font-heading text-xl text-[#F4EDE4] mb-2">Dates</h3>
            <p className="font-body text-[#F4EDE4]/70">17–18 October</p>
            <p className="font-body text-sm text-[#C9A44C] mt-2">2026</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-[#340404] p-8 text-center border border-[#C9A44C]/30"
            data-testid="venue-info-delegates"
          >
            <Users className="w-10 h-10 text-[#C9A44C] mx-auto mb-4" />
            <h3 className="font-heading text-xl text-[#F4EDE4] mb-2">Delegates</h3>
            <p className="font-body text-[#F4EDE4]/70">Limited to</p>
            <p className="font-heading text-3xl text-[#C9A44C] mt-1 gold-glow">260</p>
          </motion.div>
        </div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="font-heading text-2xl md:text-3xl text-[#340404]/90 italic max-w-3xl mx-auto" data-testid="venue-quote">
            "The capital of India.
            <br />
            <span className="text-[#8B1E1E]">The stage for global youth.</span>"
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default VenueSection;

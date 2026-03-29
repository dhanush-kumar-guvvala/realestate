// FILE: components/Hero.jsx
'use client';

import { motion } from 'framer-motion';
import RsvpText from './ui/RsvpText';

function CityscapeSVG() {
  return (
    <svg
      viewBox="0 0 1440 400"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto text-bark/30 dark:text-gold/10 absolute bottom-0 left-0"
      preserveAspectRatio="none"
    >
      {/* Building shapes */}
      <rect x="0" y="200" width="80" height="200" />
      <rect x="20" y="160" width="40" height="40" />
      <rect x="30" y="140" width="20" height="20" />
      <rect x="100" y="240" width="60" height="160" />
      <rect x="115" y="210" width="30" height="30" />
      <rect x="180" y="180" width="100" height="220" />
      <rect x="200" y="150" width="60" height="30" />
      <rect x="215" y="130" width="30" height="20" />
      <polygon points="220,100 250,130 190,130" />
      <rect x="300" y="220" width="70" height="180" />
      <rect x="310" y="190" width="50" height="30" />
      <rect x="390" y="170" width="90" height="230" />
      <rect x="405" y="140" width="60" height="30" />
      <polygon points="435,110 465,140 405,140" />
      <rect x="500" y="250" width="60" height="150" />
      <rect x="580" y="200" width="80" height="200" />
      <rect x="595" y="170" width="50" height="30" />
      <rect x="680" y="150" width="110" height="250" />
      <rect x="695" y="120" width="80" height="30" />
      <rect x="720" y="90" width="30" height="30" />
      <rect x="810" y="220" width="70" height="180" />
      <rect x="900" y="190" width="90" height="210" />
      <rect x="915" y="160" width="60" height="30" />
      <polygon points="945,130 975,160 915,160" />
      <rect x="1010" y="240" width="60" height="160" />
      <rect x="1090" y="180" width="100" height="220" />
      <rect x="1110" y="150" width="60" height="30" />
      <rect x="1210" y="220" width="80" height="180" />
      <rect x="1225" y="190" width="50" height="30" />
      <rect x="1310" y="200" width="70" height="200" />
      <rect x="1400" y="250" width="40" height="150" />
    </svg>
  );
}

function GrainOverlay() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none opacity-40 animate-grain"
      xmlns="http://www.w3.org/2000/svg"
    >
      <filter id="grain-filter">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.65"
          numOctaves="3"
          stitchTiles="stitch"
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#grain-filter)" opacity="0.08" />
    </svg>
  );
}

function HouseIcon({ size = 48, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
    </svg>
  );
}

function KeyIcon({ size = 48, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12.65 10A6 6 0 1 0 17 14.6V14h2l1-1v-1h1v-2h-4.35A6 6 0 0 0 12.65 10zM9 13a2 2 0 1 1 0-4 2 2 0 0 1 0 4z"/>
    </svg>
  );
}

function BuildingIcon({ size = 48, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M17 11V3H7v4H3v14h8v-4h2v4h8V11h-4zm-8 4H7v-2h2v2zm0-4H7V9h2v2zm0-4H7V5h2v2zm4 8h-2v-2h2v2zm0-4h-2V9h2v2zm0-4h-2V5h2v2zm4 8h-2v-2h2v2zm0-4h-2V9h2v2z"/>
    </svg>
  );
}

function WaveBottom() {
  return (
    <svg
      viewBox="0 0 1440 80"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute bottom-0 left-0 w-full text-surface dark:text-sand-dark"
      preserveAspectRatio="none"
    >
      <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-sand-dark via-bark/80 to-ink" />

      {/* Cityscape silhouette */}
      <CityscapeSVG />

      {/* Grain overlay */}
      <GrainOverlay />

      {/* Floating decorative icons */}
      <div className="absolute top-24 left-10 text-white/10 animate-float-slow pointer-events-none">
        <HouseIcon size={64} />
      </div>
      <div className="absolute top-32 right-16 text-white/10 animate-float-mid pointer-events-none">
        <KeyIcon size={56} />
      </div>
      <div className="absolute bottom-40 left-24 text-white/10 animate-float-fast pointer-events-none">
        <BuildingIcon size={72} />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-3xl mx-auto">
        <motion.span
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-gold text-xs tracking-[0.3em] uppercase mb-6 inline-block"
        >
          South India&apos;s Trusted Real Estate
        </motion.span>

        <h1 className="font-display text-5xl md:text-7xl font-semibold text-white leading-tight mb-6">
          <RsvpText
            text="Your Home. Your Legacy. Your South India."
            className="text-white"
            delay={0.3}
          />
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="font-body text-lg text-white/70 mb-10 max-w-xl"
        >
          Trusted real estate in Hyderabad, Chennai &amp; beyond — by K. Rajan for over 15 years.
        </motion.p>

        <motion.a
          href="#ventures"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.5 }}
          whileHover={{ backgroundColor: '#C9A96E', color: '#1C1A17' }}
          className="font-body text-base border border-gold text-gold rounded-full px-8 py-3 transition-colors duration-300"
        >
          Explore Ventures →
        </motion.a>
      </div>

      {/* Wave bottom */}
      <WaveBottom />
    </section>
  );
}

// FILE: components/FeaturedVenture.jsx
'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import FloatingBadge from './ui/FloatingBadge';
import RsvpText from './ui/RsvpText';

function useCountUp(target, duration = 1500) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, duration]);

  return [count, ref];
}

function DetailedCityscape() {
  return (
    <svg
      viewBox="0 0 1440 500"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute bottom-0 left-0 w-full text-white/5 pointer-events-none"
      preserveAspectRatio="none"
    >
      <rect x="0" y="250" width="100" height="250" />
      <rect x="20" y="210" width="60" height="40" />
      <rect x="35" y="180" width="30" height="30" />
      <polygon points="50,150 80,180 20,180" />
      <rect x="120" y="280" width="80" height="220" />
      <rect x="130" y="250" width="60" height="30" />
      <rect x="220" y="200" width="120" height="300" />
      <rect x="235" y="160" width="90" height="40" />
      <rect x="260" y="130" width="40" height="30" />
      <polygon points="280,95 310,130 250,130" />
      <rect x="360" y="240" width="90" height="260" />
      <rect x="370" y="210" width="70" height="30" />
      <rect x="470" y="190" width="130" height="310" />
      <rect x="480" y="155" width="110" height="35" />
      <rect x="510" y="125" width="50" height="30" />
      <polygon points="535,90 570,125 500,125" />
      <rect x="620" y="260" width="80" height="240" />
      <rect x="720" y="170" width="140" height="330" />
      <rect x="730" y="135" width="120" height="35" />
      <rect x="760" y="100" width="60" height="35" />
      <rect x="780" y="70" width="20" height="30" />
      <rect x="880" y="230" width="100" height="270" />
      <rect x="890" y="200" width="80" height="30" />
      <rect x="1000" y="200" width="120" height="300" />
      <rect x="1010" y="165" width="100" height="35" />
      <polygon points="1060,130 1100,165 1020,165" />
      <rect x="1140" y="255" width="90" height="245" />
      <rect x="1250" y="215" width="110" height="285" />
      <rect x="1260" y="180" width="90" height="35" />
      <rect x="1380" y="270" width="60" height="230" />
    </svg>
  );
}

function GrainOverlay() {
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none animate-grain" xmlns="http://www.w3.org/2000/svg">
      <filter id="feat-grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#feat-grain)" opacity="0.06" />
    </svg>
  );
}

export default function FeaturedVenture() {
  const [area, areaRef] = useCountUp(1200);
  const [floors, floorsRef] = useCountUp(4);

  return (
    <section className="relative min-h-[90vh] overflow-hidden flex items-center">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-bark/90 via-ink to-sand-dark" />
      <DetailedCityscape />
      <GrainOverlay />

      {/* Floating Badge */}
      <FloatingBadge size={70} label="KR" speed="slow" className="absolute top-8 right-8 z-10" />

      {/* Content */}
      <div className="relative z-10 px-12 py-20 max-w-xl">
        <motion.span
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-gold text-xs tracking-[0.3em] uppercase block mb-4"
        >
          Featured
        </motion.span>

        <h2 className="font-display text-4xl md:text-6xl text-white font-semibold leading-tight mb-8">
          <RsvpText text="Greenview Residences, Hyderabad" className="text-white" delay={0.1} />
        </h2>

        {/* Stats */}
        <div className="flex gap-10 mb-10" ref={areaRef}>
          <div>
            <p className="text-4xl font-display text-gold font-semibold" ref={areaRef}>
              {area.toLocaleString()}
            </p>
            <p className="text-xs text-white/50 mt-1 uppercase tracking-widest">sqft</p>
          </div>
          <div>
            <p className="text-4xl font-display text-gold font-semibold" ref={floorsRef}>
              G+{floors}
            </p>
            <p className="text-xs text-white/50 mt-1 uppercase tracking-widest">Floors</p>
          </div>
          <div>
            <p className="text-4xl font-display text-gold font-semibold">✓</p>
            <p className="text-xs text-white/50 mt-1 uppercase tracking-widest">Ready to Move</p>
          </div>
        </div>

        <motion.a
          href="#contact"
          whileHover={{ backgroundColor: '#C9A96E', color: '#1C1A17' }}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="inline-block border border-gold text-gold rounded-full px-8 py-3 font-body text-sm transition-colors duration-300"
        >
          Request Site Visit →
        </motion.a>
      </div>
    </section>
  );
}

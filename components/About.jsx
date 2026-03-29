// FILE: components/About.jsx
'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import FloatingBadge from './ui/FloatingBadge';
import RevealText from './ui/RevealText';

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
      if (start >= target) { setCount(target); clearInterval(timer); }
      else { setCount(Math.floor(start)); }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, duration]);

  return [count, ref];
}

function HouseSmallIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-gold">
      <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
    </svg>
  );
}

const counters = [
  { value: 15, suffix: '+', label: 'Years Experience' },
  { value: 200, suffix: '+', label: 'Properties Sold' },
];

export default function About() {
  const [years, yearsRef] = useCountUp(15);
  const [props, propsRef] = useCountUp(200);

  const counterRefs = [yearsRef, propsRef];
  const counterValues = [years, props];

  return (
    <section id="about" className="py-24 bg-surface dark:bg-surface-dark">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

        {/* Left: Avatar */}
        <div className="flex justify-center">
          <div className="relative">
            {/* Main circle */}
            <div className="w-40 h-40 rounded-full border-2 border-gold bg-sand dark:bg-sand-dark flex items-center justify-center">
              <span className="font-display text-5xl text-gold font-semibold">KR</span>
            </div>

            {/* Rotating ring */}
            <div className="absolute inset-[-8px] rounded-full border-2 border-gold/30 border-t-gold animate-spin pointer-events-none" style={{ animationDuration: '4s' }} />

            {/* Small badge */}
            <FloatingBadge size={36} speed="fast" className="absolute -top-4 -right-4">
              <HouseSmallIcon />
            </FloatingBadge>
          </div>
        </div>

        {/* Right: Content */}
        <div>
          <RevealText delay={0}>
            <h2 className="font-display text-4xl md:text-5xl text-ink dark:text-ink-dark mb-6">
              About K. Rajan
            </h2>
          </RevealText>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-body text-base text-muted leading-relaxed mb-4"
          >
            With over 15 years of experience in South Indian real estate, K. Rajan has helped hundreds of families find their dream homes across Hyderabad, Chennai, Bengaluru, and beyond.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="font-body text-base text-muted leading-relaxed mb-4"
          >
            As an individual owner, every transaction is handled personally — ensuring transparency, fair pricing, and trust that large brokerages simply cannot match.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="font-body text-base text-muted leading-relaxed mb-10"
          >
            All properties listed are RERA verified and legally cleared, giving you confidence to invest with peace of mind.
          </motion.p>

          {/* Trust counters */}
          <div className="flex gap-10">
            {counters.map((c, i) => (
              <div key={i} ref={counterRefs[i]}>
                <p className="font-display text-4xl text-gold font-semibold">
                  {counterValues[i]}{c.suffix}
                </p>
                <p className="font-body text-xs text-muted mt-1 uppercase tracking-widest">{c.label}</p>
              </div>
            ))}
            <div>
              <p className="font-display text-4xl text-gold font-semibold">✓</p>
              <p className="font-body text-xs text-muted mt-1 uppercase tracking-widest">RERA Registered</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

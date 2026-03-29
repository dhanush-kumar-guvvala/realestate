// FILE: components/Listings.jsx
'use client';

import { motion } from 'framer-motion';
import FloatingBadge from './ui/FloatingBadge';
import RsvpText from './ui/RsvpText';

const listings = [
  {
    id: 1,
    title: '3BHK Premium Flat',
    desc: 'Jubilee Hills, Hyderabad — 1450 sqft, 3rd floor, fully furnished, clubhouse access',
    price: '₹ 95L',
    gradient: 'from-amber-800 to-yellow-900',
    icon: 'house',
  },
  {
    id: 2,
    title: 'Commercial Office Space',
    desc: 'Anna Nagar, Chennai — 800 sqft, ground floor, main road, ready for possession',
    price: '₹ 1.1Cr',
    gradient: 'from-teal-900 to-stone-800',
    icon: 'building',
  },
  {
    id: 3,
    title: 'Residential Plot',
    desc: 'Electronic City, Bengaluru — 2400 sqft BDA approved, east-facing corner site',
    price: '₹ 78L',
    gradient: 'from-stone-800 to-bark/80',
    icon: 'plot',
  },
];

function ListingIcon({ type }) {
  const props = { width: 32, height: 32, fill: '#C9A96E', viewBox: '0 0 24 24' };
  switch (type) {
    case 'house':
      return <svg {...props}><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>;
    case 'building':
      return <svg {...props}><path d="M17 11V3H7v4H3v14h8v-4h2v4h8V11h-4zm-8 4H7v-2h2v2zm0-4H7V9h2v2zm0-4H7V5h2v2zm4 8h-2v-2h2v2zm0-4h-2V9h2v2zm0-4h-2V5h2v2zm4 8h-2v-2h2v2zm0-4h-2V9h2v2z"/></svg>;
    case 'plot':
      return <svg {...props}><path d="M20 2H4c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-8 3l6 4-6 4-6-4 6-4zm0 14l-6-4 6-4 6 4-6 4z"/></svg>;
    default:
      return <svg {...props}><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>;
  }
}

export default function Listings() {
  return (
    <section id="listings" className="py-24 bg-ink dark:bg-[#0A0806] relative overflow-hidden">
      {/* Floating Badge */}
      <FloatingBadge size={50} label="KR" speed="mid" className="absolute top-8 left-8 border-gold/40" />

      <div className="max-w-5xl mx-auto px-6">
        <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3 mt-2">Our Portfolio</p>
        <h2 className="font-display text-4xl md:text-5xl text-ink-dark mb-16">
          <RsvpText text="Live Where You Belong" className="text-white" />
        </h2>

        <div className="flex flex-col divide-y divide-gold/10">
          {listings.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: i % 2 === 0 ? -60 : 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: 'easeOut' }}
              className="flex items-center gap-6 py-6"
            >
              {/* Icon box */}
              <div className={`w-16 h-16 flex-shrink-0 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center`}>
                <ListingIcon type={item.icon} />
              </div>

              {/* Details */}
              <div className="flex-1 min-w-0">
                <h3 className="font-display text-xl text-white">{item.title}</h3>
                <p className="text-sm text-white/50 mt-1 truncate">{item.desc}</p>
              </div>

              {/* Price + CTA */}
              <div className="flex-shrink-0 text-right">
                <p className="text-gold font-display text-xl font-semibold">{item.price}</p>
                <a
                  href="#contact"
                  className="text-xs text-white/40 hover:text-gold transition-colors mt-1 inline-block"
                >
                  Enquire →
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

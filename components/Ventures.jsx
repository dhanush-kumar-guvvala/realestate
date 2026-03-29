// FILE: components/Ventures.jsx
'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import RsvpText from './ui/RsvpText';

const ventures = [
  { id: 1, title: '2BHK Flat', location: 'Madhapur, Hyderabad', desc: 'Modern apartment with city view', price: '₹ 45L', badge: 'FOR SALE', gradient: 'from-amber-800 to-yellow-900', icon: 'house' },
  { id: 2, title: '3BHK Villa', location: 'Banjara Hills, Hyderabad', desc: 'Spacious villa with garden', price: '₹ 1.2Cr', badge: 'FOR SALE', gradient: 'from-stone-700 to-amber-900', icon: 'building' },
  { id: 3, title: '1BHK Studio', location: 'Velachery, Chennai', desc: 'Ready-to-move near IT park', price: '₹ 28L', badge: 'FOR RENT', gradient: 'from-red-900 to-stone-800', icon: 'key' },
  { id: 4, title: 'Plot 1200sqft', location: 'Whitefield, Bengaluru', desc: 'BMRDA approved corner plot', price: '₹ 62L', badge: 'OLX', gradient: 'from-teal-900 to-stone-800', icon: 'plot' },
  { id: 5, title: '2BHK Apartment', location: 'RS Puram, Coimbatore', desc: 'Peaceful residential complex', price: '₹ 38L', badge: 'FOR SALE', gradient: 'from-yellow-900 to-amber-800', icon: 'house' },
  { id: 6, title: 'Commercial Shop', location: 'MG Road, Vijayawada', desc: 'Ground floor, main road facing', price: '₹ 55L', badge: 'FOR RENT', gradient: 'from-stone-800 to-red-900', icon: 'shop' },
  { id: 7, title: '2BHK House', location: 'Vijayanagar, Mysuru', desc: 'Independent house, 30x40 site', price: '₹ 48L', badge: 'FOR SALE', gradient: 'from-amber-900 to-yellow-800', icon: 'house' },
];

function CardIcon({ type }) {
  const props = { width: 48, height: 48, fill: 'white', viewBox: '0 0 24 24' };
  switch (type) {
    case 'house':
      return <svg {...props}><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>;
    case 'building':
      return <svg {...props}><path d="M17 11V3H7v4H3v14h8v-4h2v4h8V11h-4zm-8 4H7v-2h2v2zm0-4H7V9h2v2zm0-4H7V5h2v2zm4 8h-2v-2h2v2zm0-4h-2V9h2v2zm0-4h-2V5h2v2zm4 8h-2v-2h2v2zm0-4h-2V9h2v2z"/></svg>;
    case 'key':
      return <svg {...props}><path d="M12.65 10A6 6 0 1 0 17 14.6V14h2l1-1v-1h1v-2h-4.35A6 6 0 0 0 12.65 10zM9 13a2 2 0 1 1 0-4 2 2 0 0 1 0 4z"/></svg>;
    case 'plot':
      return <svg {...props}><path d="M20 2H4c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-8 3l6 4-6 4-6-4 6-4zm0 14l-6-4 6-4 6 4-6 4z"/></svg>;
    case 'shop':
      return <svg {...props}><path d="M20 4H4v2l1 1-1 1v2h1v10h14V10h1V8l-1-1 1-1V4zm-3 14H7v-8h10v8zm-4-9h-2v3h2V9zm3 0h-2v3h2V9zm-6 0H8v3h2V9zm6 5h-2v2h2v-2zm-3 0h-2v2h2v-2zm-3 0H8v2h2v-2z"/></svg>;
    default:
      return <svg {...props}><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>;
  }
}

export default function Ventures() {
  const scrollRef = useRef(null);

  const scroll = (dir) => {
    scrollRef.current?.scrollBy({ left: dir * 300, behavior: 'smooth' });
  };

  return (
    <section id="ventures" className="py-24 bg-sand dark:bg-sand-dark relative overflow-hidden">
      {/* Heading */}
      <div className="px-10 mb-10">
        <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">Our Portfolio</p>
        <h2 className="font-display text-4xl md:text-5xl text-ink dark:text-ink-dark">
          <RsvpText text="Our Ventures" />
        </h2>
      </div>

      {/* Scroll arrows */}
      <button
        onClick={() => scroll(-1)}
        className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-surface dark:bg-surface-dark border border-gold/30 rounded-full p-2 shadow-md hover:border-gold transition-all"
        aria-label="Scroll left"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="15 18 9 12 15 6"/>
        </svg>
      </button>
      <button
        onClick={() => scroll(1)}
        className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-surface dark:bg-surface-dark border border-gold/30 rounded-full p-2 shadow-md hover:border-gold transition-all"
        aria-label="Scroll right"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="9 18 15 12 9 6"/>
        </svg>
      </button>

      {/* Horizontal scroll container */}
      <div
        ref={scrollRef}
        className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-5 px-10 py-5"
      >
        {ventures.map((v) => (
          <motion.div
            key={v.id}
            whileHover={{ y: -6, boxShadow: '0 20px 40px rgba(0,0,0,0.25)' }}
            transition={{ duration: 0.25 }}
            className="w-[280px] h-[280px] flex-shrink-0 snap-start rounded-2xl overflow-hidden border border-gold/10 cursor-pointer"
          >
            {/* Top: gradient + icon */}
            <div className={`h-[60%] bg-gradient-to-br ${v.gradient} flex items-center justify-center`}>
              <CardIcon type={v.icon} />
            </div>

            {/* Bottom: info */}
            <div className="h-[40%] bg-surface dark:bg-surface-dark p-3 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] bg-gold text-ink rounded-full px-2 py-0.5 font-medium">
                    {v.badge}
                  </span>
                </div>
                <p className="font-body text-sm font-medium text-ink dark:text-ink-dark mt-1 leading-tight">
                  {v.title}
                </p>
                <p className="text-xs text-muted mt-0.5 truncate">{v.location}</p>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gold font-medium text-sm">{v.price}</span>
                <div className="flex gap-3">
                  <a href="#contact" className="text-xs text-gold hover:underline">Details →</a>
                  <a href="#" className="text-xs text-muted hover:underline">OLX ↗</a>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

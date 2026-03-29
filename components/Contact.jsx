// FILE: components/Contact.jsx
'use client';

import { motion } from 'framer-motion';
import FloatingBadge from './ui/FloatingBadge';

function PhoneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gold">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.68 3.46 2 2 0 0 1 3.67 1.27h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6 6l1-1a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7a2 2 0 0 1 1.72 2z"/>
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gold">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
      <polyline points="22,6 12,13 2,6"/>
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gold">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
    </svg>
  );
}

const contactRows = [
  { icon: <PhoneIcon />, label: '+91 98765 43210', href: 'tel:+919876543210' },
  { icon: <EmailIcon />, label: 'rajan@krajanproperties.com', href: 'mailto:rajan@krajanproperties.com' },
  { icon: <LocationIcon />, label: 'Banjara Hills, Hyderabad, Telangana', href: '#' },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-sand dark:bg-sand-dark relative overflow-hidden">
      <div className="max-w-md mx-auto px-6 flex flex-col items-center">
        {/* Badge above card */}
        <FloatingBadge size={80} label="KR" speed="slow" className="mb-8" />

        <p className="text-gold text-xs tracking-[0.3em] uppercase mb-2">Get In Touch</p>
        <h2 className="font-display text-4xl text-ink dark:text-ink-dark text-center mb-10">
          Let&apos;s Find Your Home
        </h2>

        {/* Card */}
        <div className="w-full bg-surface dark:bg-surface-dark border border-gold/20 rounded-2xl p-10 shadow-xl">

          {/* Contact rows */}
          <div className="flex flex-col gap-6 mb-8">
            {contactRows.map((row, i) => (
              <motion.a
                key={i}
                href={row.href}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.12 }}
                className="flex items-center gap-4 group"
              >
                <div className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center group-hover:border-gold transition-colors">
                  {row.icon}
                </div>
                <span className="font-body text-sm text-ink/70 dark:text-ink-dark/70 group-hover:text-gold transition-colors">
                  {row.label}
                </span>
              </motion.a>
            ))}
          </div>

          {/* WhatsApp CTA */}
          <motion.div whileHover={{ scale: 1.03 }} transition={{ duration: 0.2 }}>
            <a
              href="https://wa.me/919876543210?text=Hi%20K.%20Rajan,%20I%20am%20interested%20in%20your%20properties."
              target="_blank"
              rel="noopener noreferrer"
              className="relative w-full flex items-center justify-center gap-3 bg-[#25D366] text-white rounded-full px-8 py-3 font-body font-medium text-sm overflow-hidden"
            >
              <span className="absolute inset-0 rounded-full border-2 border-[#25D366] animate-pulse-ring pointer-events-none" />
              <WhatsAppIcon />
              Chat on WhatsApp
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

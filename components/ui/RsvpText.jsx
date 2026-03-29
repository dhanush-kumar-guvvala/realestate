// FILE: components/ui/RsvpText.jsx
'use client';

import { motion } from 'framer-motion';

export default function RsvpText({ text = '', className = '', delay = 0 }) {
  const words = text.split(' ');

  return (
    <span className={`inline-flex flex-wrap gap-x-2 ${className}`}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: i * 0.12 + (delay || 0) }}
          viewport={{ once: true, margin: '-50px' }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

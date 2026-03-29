// FILE: components/Footer.jsx
'use client';

import FloatingBadge from './ui/FloatingBadge';

export default function Footer() {
  return (
    <footer className="bg-[#0E0C0A] border-t border-gold/20 py-8">
      <div className="flex flex-col items-center gap-4">
        <FloatingBadge size={44} label="KR" speed="slow" />
        <p className="font-body text-xs text-muted">
          © 2025 K. Rajan Properties · Hyderabad
        </p>
        <p className="font-body text-xs text-muted/50">
          Trusted South Indian Real Estate · RERA Registered
        </p>
      </div>
    </footer>
  );
}

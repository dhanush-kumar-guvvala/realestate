// FILE: components/ui/FloatingBadge.jsx
'use client';

const speedClass = {
  slow: 'animate-float-slow',
  mid: 'animate-float-mid',
  fast: 'animate-float-fast',
};

export default function FloatingBadge({
  size = 48,
  label = 'KR',
  speed = 'slow',
  className = '',
  children,
}) {
  return (
    <div
      className={`relative flex items-center justify-center rounded-full border-2 border-gold bg-surface dark:bg-surface-dark ${speedClass[speed] || 'animate-float-slow'} ${className}`}
      style={{ width: size, height: size, minWidth: size }}
    >
      {children ? (
        children
      ) : (
        <span
          className="font-display text-gold font-semibold select-none"
          style={{ fontSize: size * 0.33 }}
        >
          {label}
        </span>
      )}
    </div>
  );
}

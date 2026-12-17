import React, { useEffect, useRef, useState } from 'react';

interface MotionRevealProps {
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
}

export function MotionReveal({ children, delayMs = 0, className = '' }: MotionRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function SpiceMotifFloat({
  variant,
  className = '',
}: {
  variant: 'leaf' | 'anise' | 'cardamom';
  className?: string;
}) {
  if (variant === 'leaf') {
    return (
      <svg
        viewBox="0 0 60 60"
        aria-hidden="true"
        className={`pointer-events-none animate-float-gentle ${className}`}
      >
        <path
          d="M12 48 C14 22, 34 10, 50 12 C48 34, 34 46, 12 48 Z"
          fill="#2D5A36"
          opacity="0.22"
        />
        <path
          d="M12 48 Q30 30 48 14"
          stroke="#2D5A36"
          strokeWidth="1.5"
          fill="none"
          opacity="0.35"
        />
      </svg>
    );
  }
  if (variant === 'anise') {
    return (
      <svg
        viewBox="0 0 64 64"
        aria-hidden="true"
        className={`pointer-events-none animate-spin-slow ${className}`}
      >
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <ellipse
            key={deg}
            cx="32"
            cy="15"
            rx="4.2"
            ry="11"
            fill="#8F4C24"
            opacity="0.2"
            transform={`rotate(${deg} 32 32)`}
          />
        ))}
        <circle cx="32" cy="32" r="5" fill="#C85A17" opacity="0.25" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden="true"
      className={`pointer-events-none animate-float-alt ${className}`}
    >
      <ellipse cx="24" cy="24" rx="14" ry="8" transform="rotate(-28 24 24)" fill="#6E8F43" opacity="0.24" />
      <line x1="14" y1="30" x2="34" y2="18" stroke="#4D682B" strokeWidth="1.4" opacity="0.35" />
    </svg>
  );
}

import React, { useEffect, useState } from 'react';

interface TiffinLoaderProps {
  onComplete: () => void;
}

export function TiffinLoader({ onComplete }: TiffinLoaderProps) {
  const [stage, setStage] = useState<'closed' | 'opening' | 'fading'>('closed');

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onComplete();
      return;
    }

    const t1 = window.setTimeout(() => setStage('opening'), 260);
    const t2 = window.setTimeout(() => setStage('fading'), 950);
    const t3 = window.setTimeout(() => onComplete(), 1320);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [onComplete]);

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FAF6EE] transition-opacity duration-300 ${
        stage === 'fading' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="relative w-32 h-36 flex items-center justify-center">
        {/* Rising steam */}
        <div
          className={`absolute -top-6 flex gap-2 transition-opacity duration-500 ${
            stage !== 'closed' ? 'opacity-80' : 'opacity-0'
          }`}
        >
          <span className="w-2 h-8 rounded-full bg-[#C85A17]/20 blur-[2px] animate-steam-1" />
          <span className="w-2.5 h-10 rounded-full bg-[#E09F1F]/20 blur-[2px] animate-steam-2" />
          <span className="w-2 h-7 rounded-full bg-[#C85A17]/20 blur-[2px] animate-steam-3" />
        </div>

        {/* Minimalist animated steel tiffin SVG */}
        <svg viewBox="0 0 120 140" className="w-28 h-32 overflow-visible">
          <defs>
            <linearGradient id="steelGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#9FA6AE" />
              <stop offset="35%" stopColor="#EEF1F4" />
              <stop offset="70%" stopColor="#C1C7CE" />
              <stop offset="100%" stopColor="#7C838B" />
            </linearGradient>
          </defs>

          {/* Bottom shadow */}
          <ellipse cx="60" cy="126" rx="34" ry="5" fill="#1F1A16" opacity="0.12" />

          {/* Bottom Tier */}
          <rect x="30" y="96" width="60" height="24" rx="4" fill="url(#steelGrad)" stroke="#686F77" strokeWidth="1.2" />
          {/* Middle Tier */}
          <g
            className="transition-transform duration-500 ease-out"
            style={{
              transform: stage !== 'closed' ? 'translateY(-4px)' : 'translateY(0px)',
            }}
          >
            <rect x="30" y="72" width="60" height="24" rx="4" fill="url(#steelGrad)" stroke="#686F77" strokeWidth="1.2" />
            <ellipse cx="60" cy="72" rx="30" ry="4" fill="#E09F1F" opacity={stage !== 'closed' ? 0.9 : 0} />
          </g>

          {/* Top Tier */}
          <g
            className="transition-transform duration-500 ease-out"
            style={{
              transform: stage !== 'closed' ? 'translateY(-10px)' : 'translateY(0px)',
            }}
          >
            <rect x="30" y="48" width="60" height="24" rx="4" fill="url(#steelGrad)" stroke="#686F77" strokeWidth="1.2" />
            <ellipse cx="60" cy="48" rx="30" ry="4" fill="#A62B21" opacity={stage !== 'closed' ? 0.9 : 0} />
          </g>

          {/* Lid */}
          <g
            className="transition-transform duration-500 ease-out"
            style={{
              transform:
                stage !== 'closed'
                  ? 'translateY(-22px) rotate(-8deg)'
                  : 'translateY(0px) rotate(0deg)',
              transformOrigin: '60px 48px',
            }}
          >
            <path
              d="M28 48 C28 36, 92 36, 92 48 Z"
              fill="url(#steelGrad)"
              stroke="#686F77"
              strokeWidth="1.2"
            />
            <rect x="53" y="32" width="14" height="5" rx="2.5" fill="#C85A17" />
          </g>

          {/* Side locking straps */}
          <path
            d="M25 54 L25 112 L30 112"
            fill="none"
            stroke="#60676E"
            strokeWidth="2.5"
            strokeLinecap="round"
            className="transition-transform duration-300"
            style={{
              transform: stage !== 'closed' ? 'rotate(12deg)' : 'rotate(0deg)',
              transformOrigin: '25px 112px',
            }}
          />
          <path
            d="M95 54 L95 112 L90 112"
            fill="none"
            stroke="#60676E"
            strokeWidth="2.5"
            strokeLinecap="round"
            className="transition-transform duration-300"
            style={{
              transform: stage !== 'closed' ? 'rotate(-12deg)' : 'rotate(0deg)',
              transformOrigin: '95px 112px',
            }}
          />
        </svg>
      </div>

      <p className="mt-4 font-display text-xl tracking-tight text-[#1F1A16]">DABBA</p>
      <p className="mt-1 text-xs text-[#5C5147] tracking-wide">Unlatching today’s warm tiffin</p>
    </div>
  );
}

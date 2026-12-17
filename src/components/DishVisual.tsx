import React, { useState } from 'react';
import type { IllustrationVariant } from '../types/dabba';

interface DishVisualProps {
  name: string;
  image?: string;
  illustrationVariant?: IllustrationVariant;
  className?: string;
}

export function DishVisual({
  name,
  image,
  illustrationVariant = 'rajma',
  className = 'w-full h-full',
}: DishVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (image && !imgError) {
    return (
      <img
        src={image}
        alt={name}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`${className} object-cover`}
        loading="lazy"
      />
    );
  }

  return <CulinaryPlateSVG variant={illustrationVariant} title={name} className={className} />;
}

function CulinaryPlateSVG({
  variant,
  title,
  className,
}: {
  variant: IllustrationVariant;
  title: string;
  className?: string;
}) {
  const palette =
    variant === 'rajma'
      ? { bg: '#F4ECE0', gravy: '#8F291E', accent: '#E09F1F', side: '#FBF9F4' }
      : variant === 'millet'
        ? { bg: '#EFF2EA', gravy: '#3C6E47', accent: '#D89B2B', side: '#8B6854' }
        : variant === 'paneer'
          ? { bg: '#F7EFE2', gravy: '#D97224', accent: '#E6B23C', side: '#F6E8CC' }
          : { bg: '#F5EBDD', gravy: '#B23A24', accent: '#E09F1F', side: '#F4D8A8' };

  return (
    <div
      role="img"
      aria-label={title}
      className={`${className} relative flex items-center justify-center overflow-hidden`}
      style={{ backgroundColor: palette.bg }}
    >
      <svg viewBox="0 0 400 300" className="w-full h-full">
        {/* Handloom linen mat */}
        <rect x="24" y="24" width="352" height="252" rx="16" fill="#FAF6EE" stroke="#E2D6C3" strokeWidth="1.5" />
        <line x1="36" y1="42" x2="364" y2="42" stroke="#E8DEC9" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="36" y1="258" x2="364" y2="258" stroke="#E8DEC9" strokeWidth="1" strokeDasharray="4 4" />

        {/* Stainless-steel Thali plate */}
        <circle cx="200" cy="150" r="106" fill="#D9DEE3" stroke="#9AA2AB" strokeWidth="2.5" />
        <circle cx="200" cy="150" r="97" fill="#ECEFF2" stroke="#BAC1C9" strokeWidth="1" />

        {/* Main Katori Bowl */}
        <circle cx="155" cy="145" r="46" fill="#C4CBD3" stroke="#858D96" strokeWidth="2" />
        <circle cx="155" cy="145" r="40" fill={palette.gravy} />
        {/* Gravy shimmer & garnish */}
        <ellipse cx="144" cy="134" rx="14" ry="8" fill="#FFFFFF" opacity="0.14" />
        <circle cx="152" cy="144" r="5" fill={palette.accent} />
        <circle cx="166" cy="139" r="3.5" fill="#2D5A36" />
        <circle cx="146" cy="155" r="3" fill="#2D5A36" />
        <circle cx="161" cy="156" r="4" fill={palette.accent} opacity="0.85" />

        {/* Rice / Roti compartment */}
        <circle cx="248" cy="126" r="36" fill="#C4CBD3" stroke="#858D96" strokeWidth="1.8" />
        <circle cx="248" cy="126" r="31" fill={palette.side} />
        {/* Grain or roti spots */}
        <circle cx="240" cy="118" r="2.5" fill="#8C6239" opacity="0.45" />
        <circle cx="255" cy="124" r="2" fill="#2D5A36" opacity="0.7" />
        <circle cx="245" cy="134" r="2.2" fill="#8C6239" opacity="0.4" />
        <circle cx="257" cy="133" r="1.8" fill="#8C6239" opacity="0.35" />

        {/* Pickle & Onion Katori */}
        <circle cx="236" cy="196" r="24" fill="#C4CBD3" stroke="#858D96" strokeWidth="1.5" />
        <circle cx="236" cy="196" r="20" fill="#B53827" />
        <circle cx="232" cy="192" r="4" fill="#E09F1F" opacity="0.8" />
        <circle cx="242" cy="200" r="3" fill="#641E16" />

        {/* Fresh lemon & onion rings on side */}
        <circle cx="168" cy="210" r="14" fill="none" stroke="#9B3B5A" strokeWidth="3" />
        <circle cx="168" cy="210" r="9" fill="none" stroke="#C56A87" strokeWidth="2" />
        <path d="M188 205 A12 12 0 0 1 206 218 Z" fill="#E4C13A" />

        {/* Fresh coriander sprig */}
        <path d="M196 90 Q206 78 214 86 Q204 96 196 90 Z" fill="#2D5A36" />
        <path d="M198 91 Q190 80 183 88 Q192 97 198 91 Z" fill="#3B7346" />
      </svg>
    </div>
  );
}

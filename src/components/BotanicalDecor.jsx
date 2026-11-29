import React from 'react';
import { motion } from 'framer-motion';

/** Minimalist Sage-Green Line-Art Ganesha Emblem */
export function GaneshCrest({ className = 'w-12 h-12 text-sage-700' }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      {/* Crown / Mukut */}
      <path d="M32,18 C36,10 44,10 48,18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M27,23 C33,19 47,19 53,23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="40" cy="10" r="2" fill="currentColor" />
      {/* Forehead Tilak */}
      <path d="M40,24 L40,29" stroke="#8B6F38" strokeWidth="2" strokeLinecap="round" />
      {/* Ears */}
      <path d="M26,28 C16,28 14,42 22,46 C26,48 28,42 28,36" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M54,28 C64,28 66,42 58,46 C54,48 52,42 52,36" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      {/* Trunk sweeping gracefully */}
      <path d="M35,34 C35,44 38,52 46,52 C51,52 53,48 50,45" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      {/* Seated Posture & Dhoti */}
      <path d="M28,50 C24,58 28,66 40,66 C52,66 56,58 52,50" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M30,66 C24,68 24,72 34,72 L46,72 C56,72 56,68 50,66" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/** Lush Botanical Banana Leaves, Palm Fronds & Indian Peacock Corner Artwork */
export function BotanicalCorner({ className = '' }) {
  return (
    <svg
      viewBox="0 0 320 380"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="bananaLeaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#9DB39E" />
          <stop offset="100%" stopColor="#5D7461" />
        </linearGradient>
        <linearGradient id="bananaLeafLight" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#B8C9B7" />
          <stop offset="100%" stopColor="#778E7A" />
        </linearGradient>
        <linearGradient id="peacockBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1E5F74" />
          <stop offset="60%" stopColor="#2A7B88" />
          <stop offset="100%" stopColor="#4A5D50" />
        </linearGradient>
      </defs>

      {/* Large Sweeping Banana Leaf (Upper) */}
      <g>
        <path
          d="M-10,195 C45,140 120,105 215,120 C180,155 110,185 -10,205 Z"
          fill="url(#bananaLeaf)"
          opacity="0.9"
        />
        <path
          d="M-10,195 C45,140 120,105 215,120"
          stroke="#465A4A"
          strokeWidth="1.4"
        />
        {/* Leaf Rib Veins */}
        <path d="M35,172 L52,145 M68,155 L88,128 M105,140 L125,118 M142,130 L160,115" stroke="#E8EFE9" strokeWidth="0.9" opacity="0.55" />
      </g>

      {/* Second Broad Banana Leaf (Mid-Right) */}
      <g>
        <path
          d="M-15,245 C55,195 145,165 230,188 C195,222 115,245 -15,258 Z"
          fill="url(#bananaLeafLight)"
          opacity="0.88"
        />
        <path d="M-15,245 C55,195 145,165 230,188" stroke="#546958" strokeWidth="1.2" />
        <path d="M40,224 L60,198 M82,208 L104,185 M128,196 L148,178" stroke="#F4F8F4" strokeWidth="0.8" opacity="0.55" />
      </g>

      {/* Slender Palm Frond */}
      <g stroke="#4E6352" strokeWidth="1.2" fill="none" opacity="0.85">
        <path d="M18,380 C25,310 40,250 75,205" stroke="#7A6548" strokeWidth="2.2" />
        {[
          'M75,205 Q45,190 25,202',
          'M75,205 Q55,175 40,178',
          'M75,205 Q78,172 72,162',
          'M75,205 Q102,178 116,184',
          'M75,205 Q108,198 124,212',
          'M75,205 Q100,222 114,240',
        ].map((d, idx) => (
          <path key={idx} d={d} stroke="#5B705E" strokeWidth="1.4" />
        ))}
      </g>

      {/* Lower Foliage Leaves */}
      <path
        d="M-10,330 C30,275 85,255 135,280 C95,318 40,342 -10,350 Z"
        fill="#6D8470"
        opacity="0.75"
      />

      {/* Graceful Indian Peacock at Bottom Left */}
      <g transform="translate(88, 305)">
        {/* Flowing Tail Plumage */}
        <path
          d="M-12,48 C-48,60 -78,72 -96,80 C-72,56 -40,42 -8,38 Z"
          fill="#4E6A58"
          opacity="0.85"
        />
        <circle cx="-55" cy="58" r="4" fill="#9A7B3E" opacity="0.75" />
        <circle cx="-55" cy="58" r="1.8" fill="#1E5F74" />
        <circle cx="-74" cy="67" r="3.5" fill="#9A7B3E" opacity="0.75" />
        <circle cx="-74" cy="67" r="1.5" fill="#1E5F74" />

        {/* Peacock Wing & Body */}
        <ellipse cx="14" cy="34" rx="26" ry="12" transform="rotate(-14 14 34)" fill="#8B7355" opacity="0.88" />
        <path
          d="M-4,40 C6,24 24,22 34,28 C44,12 42,-8 46,-18 C48,-24 54,-24 56,-18 C54,-14 50,-12 49,-4 C48,12 46,32 28,42 C14,48 0,46 -4,40 Z"
          fill="url(#peacockBody)"
        />
        {/* Crown Plume */}
        <path d="M50,-22 L47,-30 M52,-22 L52,-31 M54,-22 L57,-29" stroke="#1E5F74" strokeWidth="1" />
        <circle cx="47" cy="-30" r="1.2" fill="#9A7B3E" />
        <circle cx="52" cy="-31" r="1.2" fill="#9A7B3E" />
        <circle cx="57" cy="-29" r="1.2" fill="#9A7B3E" />
        {/* Beak */}
        <path d="M56,-19 L62,-17 L56,-15 Z" fill="#8B6F38" />
        {/* Legs */}
        <path d="M12,44 L10,65 M22,42 L24,65" stroke="#6E5A44" strokeWidth="1.4" />
      </g>
    </svg>
  );
}

/** Delicate Animated Butterflies Fluttering Around the Stationery */
export function FlutteringButterflies() {
  const butterflies = [
    { id: 1, left: '16%', top: '26%', duration: 11, delay: 0, scale: 0.9, color: '#9A7B3E' },
    { id: 2, left: '78%', top: '22%', duration: 13, delay: 1.5, scale: 0.78, color: '#5E7264' },
    { id: 3, left: '24%', top: '66%', duration: 12, delay: 0.8, scale: 0.85, color: '#B59457' },
    { id: 4, left: '74%', top: '70%', duration: 14, delay: 2.2, scale: 0.75, color: '#7A5C2E' },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-30" aria-hidden="true">
      {butterflies.map((b) => (
        <motion.div
          key={b.id}
          initial={{ x: 0, y: 0, opacity: 0.85 }}
          animate={{
            x: [0, 18, -12, 22, 0],
            y: [0, -24, -10, -30, 0],
            rotate: [-6, 8, -10, 6, -6],
          }}
          transition={{
            duration: b.duration,
            delay: b.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ left: b.left, top: b.top, scale: b.scale }}
          className="absolute"
        >
          <motion.svg
            viewBox="0 0 40 40"
            className="w-7 h-7 sm:w-8 sm:h-8 drop-shadow-sm"
            animate={{ scaleX: [1, 0.35, 1] }}
            transition={{ duration: 0.55, repeat: Infinity, ease: 'easeInOut' }}
          >
            {/* Left Wings */}
            <path d="M20,20 C12,8 2,10 5,20 C7,25 14,24 20,20 Z" fill={b.color} fillOpacity="0.72" />
            <path d="M20,21 C12,24 8,32 14,33 C18,34 20,27 20,21 Z" fill={b.color} fillOpacity="0.55" />
            {/* Right Wings */}
            <path d="M20,20 C28,8 38,10 35,20 C33,25 26,24 20,20 Z" fill={b.color} fillOpacity="0.72" />
            <path d="M20,21 C28,24 32,32 26,33 C22,34 20,27 20,21 Z" fill={b.color} fillOpacity="0.55" />
            {/* Body */}
            <line x1="20" y1="14" x2="20" y2="29" stroke="#3E3426" strokeWidth="1.3" strokeLinecap="round" />
          </motion.svg>
        </motion.div>
      ))}
    </div>
  );
}

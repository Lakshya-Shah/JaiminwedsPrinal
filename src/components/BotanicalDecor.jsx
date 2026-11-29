import React from 'react';
import { motion } from 'framer-motion';

/** Minimalist Sage-Green Line-Art Ganesha Emblem */
export function GaneshCrest({ className = 'w-12 h-12 text-sage-700' }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      <path d="M32,18 C36,10 44,10 48,18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M27,23 C33,19 47,19 53,23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="40" cy="10" r="2" fill="currentColor" />
      <path d="M40,24 L40,29" stroke="#8B6F38" strokeWidth="2" strokeLinecap="round" />
      <path d="M26,28 C16,28 14,42 22,46 C26,48 28,42 28,36" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M54,28 C64,28 66,42 58,46 C54,48 52,42 52,36" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M35,34 C35,44 38,52 46,52 C51,52 53,48 50,45" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M28,50 C24,58 28,66 40,66 C52,66 56,58 52,50" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M30,66 C24,68 24,72 34,72 L46,72 C56,72 56,68 50,66" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/** Lush Botanical Banana Leaves, Textured Palm Fronds & Detailed Indian Peacock */
export function BotanicalCorner({ className = '' }) {
  return (
    <svg
      viewBox="0 0 360 420"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="leafRich1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#A9BEA6" />
          <stop offset="50%" stopColor="#77907A" />
          <stop offset="100%" stopColor="#465D4A" />
        </linearGradient>
        <linearGradient id="leafRich2" x1="0" y1="0" x2="1" y2="0.8">
          <stop offset="0%" stopColor="#C2D2BF" />
          <stop offset="55%" stopColor="#8CA28E" />
          <stop offset="100%" stopColor="#58705C" />
        </linearGradient>
        <linearGradient id="leafShadow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#657D68" />
          <stop offset="100%" stopColor="#3B4F3F" />
        </linearGradient>
        <linearGradient id="peacockNeck" x1="0" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#1B5D7A" />
          <stop offset="50%" stopColor="#26798A" />
          <stop offset="100%" stopColor="#386659" />
        </linearGradient>
        <linearGradient id="palmTrunk" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7B654D" />
          <stop offset="100%" stopColor="#A38B70" />
        </linearGradient>
      </defs>

      {/* Background Soft Foliage Silhouette */}
      <path
        d="M-15,215 C35,130 95,70 185,55 C155,110 90,165 -15,225 Z"
        fill="url(#leafShadow)"
        opacity="0.35"
      />

      {/* Upper Sweeping Banana Leaf with Natural Torn/Wavy Edge & Fine Venation */}
      <g>
        <path
          d="M-12,188 C30,132 82,92 145,84 L138,94 L154,84 C188,82 224,90 258,108 C242,124 222,135 200,142 L210,134 L190,145 C140,165 65,180 -12,198 Z"
          fill="url(#leafRich1)"
        />
        {/* Central Midrib */}
        <path
          d="M-10,192 C60,138 145,102 252,108"
          stroke="#E3ECE2"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.85"
        />
        <path
          d="M-10,192 C60,138 145,102 252,108"
          stroke="#465D4A"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
        {/* Delicate Parallel Leaf Veins */}
        <g stroke="#DCE8DB" strokeWidth="0.8" opacity="0.65">
          <path d="M22,172 Q42,144 68,125 M44,158 Q66,128 95,108 M68,144 Q92,115 122,97 M94,132 Q118,104 148,91 M122,122 Q146,98 176,90 M152,114 Q176,95 204,93 M182,110 Q204,98 228,100" />
          <path d="M28,176 Q58,166 86,162 M56,162 Q88,154 118,150 M86,148 Q120,142 150,138 M118,136 Q150,132 180,129 M150,126 Q180,124 208,122" />
        </g>
      </g>

      {/* Mid Sweeping Banana Leaf (Overlapping) */}
      <g>
        <path
          d="M-14,252 C38,196 108,162 182,162 L174,170 L192,163 C222,165 250,174 274,190 C252,208 218,220 180,226 L192,218 L170,228 C110,242 42,250 -14,262 Z"
          fill="url(#leafRich2)"
        />
        <path
          d="M-12,256 C62,208 158,178 268,190"
          stroke="#EAF2E9"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.85"
        />
        <g stroke="#EFF5EE" strokeWidth="0.75" opacity="0.6">
          <path d="M26,236 Q52,208 82,190 M54,222 Q82,194 114,178 M86,210 Q114,184 146,170 M118,198 Q146,176 178,168 M152,190 Q178,174 210,172 M186,186 Q210,176 238,178" />
          <path d="M32,242 Q66,232 98,228 M66,228 Q102,220 134,216 M102,216 Q138,210 170,206 M138,206 Q172,202 204,198" />
        </g>
      </g>

      {/* Textured Palm Tree Trunk & Lush Radiating Fronds */}
      <g>
        <path
          d="M24,420 C30,348 46,282 84,226"
          stroke="url(#palmTrunk)"
          strokeWidth="7"
          strokeLinecap="round"
        />
        {/* Trunk Texture Rings */}
        <g stroke="#5C4936" strokeWidth="1.1" opacity="0.55">
          <path d="M24,395 L31,396 M28,370 L35,371 M33,345 L40,346 M40,320 L47,322 M49,295 L56,298 M60,270 L67,274 M72,248 L78,252" />
        </g>
        {/* Lush Drooping Palm Fronds */}
        {[
          { cx: 84, cy: 226, ex: 18, ey: 215, c1x: 52, c1y: 196 },
          { cx: 84, cy: 226, ex: 34, ey: 184, c1x: 56, c1y: 186 },
          { cx: 84, cy: 226, ex: 72, ey: 158, c1x: 74, c1y: 182 },
          { cx: 84, cy: 226, ex: 118, ey: 168, c1x: 102, c1y: 184 },
          { cx: 84, cy: 226, ex: 148, ey: 204, c1x: 122, c1y: 194 },
          { cx: 84, cy: 226, ex: 152, ey: 244, c1x: 126, c1y: 222 },
          { cx: 84, cy: 226, ex: 126, ey: 276, c1x: 112, c1y: 252 },
          { cx: 84, cy: 226, ex: 32, ey: 266, c1x: 52, c1y: 246 },
        ].map((f, idx) => (
          <g key={idx}>
            <path
              d={`M${f.cx},${f.cy} Q${f.c1x},${f.c1y} ${f.ex},${f.ey}`}
              stroke="#4D6351"
              strokeWidth="1.5"
              fill="none"
            />
            <path
              d={`M${f.cx},${f.cy} Q${f.c1x},${f.c1y - 8} ${f.ex},${f.ey} Q${f.c1x},${f.c1y + 8} ${f.cx},${f.cy} Z`}
              fill="#6C846E"
              opacity="0.48"
            />
          </g>
        ))}
      </g>

      {/* Lower Lush Ground Foliage */}
      <path
        d="M-12,358 C24,296 86,274 146,298 C108,338 48,366 -12,374 Z"
        fill="url(#leafShadow)"
        opacity="0.88"
      />
      <path
        d="M-8,382 C36,336 92,324 136,348 C94,376 42,394 -8,396 Z"
        fill="#7E9680"
        opacity="0.78"
      />

      {/* Detailed Indian Peacock Perched at Bottom-Left */}
      <g transform="translate(102, 342)">
        {/* Flowing Tail Train with Iridescent Ocelli */}
        <path
          d="M-12,48 C-54,62 -86,74 -108,82 C-82,56 -46,42 -8,38 Z"
          fill="#4A6B57"
          opacity="0.92"
        />
        <g>
          <ellipse cx="-50" cy="57" rx="5.5" ry="3.8" transform="rotate(-18 -50 57)" fill="#B59457" opacity="0.85" />
          <circle cx="-50" cy="57" r="2.1" fill="#1B5D7A" />
          <ellipse cx="-72" cy="66" rx="5" ry="3.5" transform="rotate(-18 -72 66)" fill="#B59457" opacity="0.85" />
          <circle cx="-72" cy="66" r="1.8" fill="#1B5D7A" />
          <ellipse cx="-90" cy="74" rx="4" ry="2.8" transform="rotate(-18 -90 74)" fill="#B59457" opacity="0.8" />
          <circle cx="-90" cy="74" r="1.4" fill="#1B5D7A" />
        </g>

        {/* Wing with Subtle Feather Barring */}
        <ellipse cx="16" cy="34" rx="28" ry="13" transform="rotate(-14 16 34)" fill="#9E8768" />
        <path
          d="M-2,36 Q16,28 34,26 M2,41 Q18,34 36,32 M8,45 Q22,39 36,37"
          stroke="#F3ECE0"
          strokeWidth="0.9"
          opacity="0.65"
        />

        {/* Iridescent Blue-Teal Neck & Breast */}
        <path
          d="M-6,42 C4,24 24,22 36,28 C46,12 44,-8 48,-20 C50,-26 56,-26 58,-20 C56,-15 52,-12 51,-4 C50,14 48,34 30,44 C14,50 0,48 -6,42 Z"
          fill="url(#peacockNeck)"
        />
        {/* Eye & White Facial Patch */}
        <ellipse cx="52.5" cy="-20" rx="2.4" ry="1.6" fill="#FAF8F4" />
        <circle cx="53" cy="-20" r="1" fill="#1F2421" />

        {/* Crown Plume */}
        <path d="M51,-24 L47,-33 M53,-24 L53,-34 M55,-24 L59,-32" stroke="#1B5D7A" strokeWidth="1.1" />
        <circle cx="47" cy="-33" r="1.4" fill="#B59457" />
        <circle cx="53" cy="-34" r="1.4" fill="#B59457" />
        <circle cx="59" cy="-32" r="1.4" fill="#B59457" />

        {/* Beak */}
        <path d="M58,-20 L65,-18 L58,-16 Z" fill="#9A7B3E" />

        {/* Legs */}
        <path d="M12,46 L10,68 M24,44 L26,68" stroke="#6E5A44" strokeWidth="1.5" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/** Fine-Art Botanical Butterflies with Detailed Wing Venation & Graceful Flight */
export function FlutteringButterflies() {
  const butterflies = [
    {
      id: 1,
      left: '14%',
      top: '24%',
      duration: 12,
      delay: 0,
      scale: 1.0,
      wingPrimary: '#D4AF6A',
      wingSecondary: '#F6E8C8',
      wingBorder: '#4A3923',
      flightX: [0, 26, -14, 30, 0],
      flightY: [0, -28, -12, -36, 0],
    },
    {
      id: 2,
      left: '80%',
      top: '20%',
      duration: 14,
      delay: 1.2,
      scale: 0.92,
      wingPrimary: '#86A18B',
      wingSecondary: '#EFF5EF',
      wingBorder: '#324236',
      flightX: [0, -24, 16, -28, 0],
      flightY: [0, -22, -34, -14, 0],
    },
    {
      id: 3,
      left: '20%',
      top: '63%',
      duration: 13,
      delay: 0.7,
      scale: 0.95,
      wingPrimary: '#C99E52',
      wingSecondary: '#FAF0DC',
      wingBorder: '#573F1E',
      flightX: [0, 22, 38, 12, 0],
      flightY: [0, -24, -10, -32, 0],
    },
    {
      id: 4,
      left: '74%',
      top: '68%',
      duration: 15,
      delay: 2.0,
      scale: 0.88,
      wingPrimary: '#7C9885',
      wingSecondary: '#F4F8F4',
      wingBorder: '#2D3D31',
      flightX: [0, -20, -34, -10, 0],
      flightY: [0, -26, -12, -30, 0],
    },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-30" aria-hidden="true">
      {butterflies.map((b) => (
        <motion.div
          key={b.id}
          initial={{ x: 0, y: 0, opacity: 0.92 }}
          animate={{
            x: b.flightX,
            y: b.flightY,
            rotate: [-8, 10, -6, 12, -8],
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
            viewBox="0 0 64 56"
            className="w-10 h-10 sm:w-12 sm:h-12 drop-shadow-[0_4px_8px_rgba(31,36,33,0.14)]"
            animate={{ scaleX: [1, 0.28, 1] }}
            transition={{ duration: 0.52, repeat: Infinity, ease: 'easeInOut' }}
          >
            {/* Left Forewing */}
            <path
              d="M32,26 C22,8 5,6 6,21 C7,29 19,30 32,26 Z"
              fill={b.wingPrimary}
              stroke={b.wingBorder}
              strokeWidth="1.2"
            />
            <path
              d="M29,24 C21,13 11,12 11,20 C11,25 19,26 29,24 Z"
              fill={b.wingSecondary}
              opacity="0.72"
            />
            {/* Left Hindwing */}
            <path
              d="M32,27 C21,30 12,42 20,47 C26,50 31,40 32,27 Z"
              fill={b.wingPrimary}
              stroke={b.wingBorder}
              strokeWidth="1.1"
            />
            <circle cx="14" cy="17" r="1.4" fill="#FFFDF8" opacity="0.9" />
            <circle cx="21" cy="40" r="1.2" fill="#FFFDF8" opacity="0.85" />

            {/* Right Forewing */}
            <path
              d="M32,26 C42,8 59,6 58,21 C57,29 45,30 32,26 Z"
              fill={b.wingPrimary}
              stroke={b.wingBorder}
              strokeWidth="1.2"
            />
            <path
              d="M35,24 C43,13 53,12 53,20 C53,25 45,26 35,24 Z"
              fill={b.wingSecondary}
              opacity="0.72"
            />
            {/* Right Hindwing */}
            <path
              d="M32,27 C43,30 52,42 44,47 C38,50 33,40 32,27 Z"
              fill={b.wingPrimary}
              stroke={b.wingBorder}
              strokeWidth="1.1"
            />
            <circle cx="50" cy="17" r="1.4" fill="#FFFDF8" opacity="0.9" />
            <circle cx="43" cy="40" r="1.2" fill="#FFFDF8" opacity="0.85" />

            {/* Delicate Body & Antennae */}
            <ellipse cx="32" cy="29" rx="1.6" ry="8.5" fill={b.wingBorder} />
            <path d="M31.5,20 Q27,12 24,11 M32.5,20 Q37,12 40,11" stroke={b.wingBorder} strokeWidth="0.9" strokeLinecap="round" fill="none" />
          </motion.svg>
        </motion.div>
      ))}
    </div>
  );
}

import React, { useMemo } from 'react';

export default function FloatingLanterns({ count = 18 }) {
  // Pre-calculate stable random values for performance
  const lanterns = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${(i * (100 / count) + Math.sin(i * 1.5) * 5 + 3) % 94}%`,
      duration: `${14 + (i % 7) * 3}s`,
      delay: `${(i * 1.2) % 12}s`,
      scale: 0.6 + (i % 5) * 0.12,
      opacity: 0.4 + (i % 4) * 0.15,
      drift: `${(i % 2 === 0 ? 1 : -1) * (20 + (i % 3) * 15)}px`,
    }));
  }, [count]);

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {lanterns.map((l) => (
        <div
          key={l.id}
          className="absolute bottom-0"
          style={{
            left: l.left,
            animation: `lanternFloatUp ${l.duration} ease-in-out infinite`,
            animationDelay: l.delay,
            transform: `scale(${l.scale})`,
            opacity: l.opacity,
          }}
        >
          {/* Glowing Lantern Graphic */}
          <div className="relative flex flex-col items-center">
            {/* Top Loop */}
            <div className="w-2.5 h-2.5 border border-royal-gold/60 rounded-full" />
            <div className="w-0.5 h-2 bg-royal-gold/60" />

            {/* Lantern Body */}
            <div className="relative w-8 h-12 bg-gradient-to-b from-amber-200/90 via-amber-400/80 to-amber-600/90 rounded-sm shadow-[0_0_25px_rgba(251,191,36,0.85)] flex items-center justify-center border border-amber-300/60">
              {/* Inner Flame Glow */}
              <div className="w-3 h-5 bg-white/95 rounded-full blur-[2px] animate-pulse" />
              {/* Palace Lattice Lines */}
              <div className="absolute inset-x-0 top-1/3 h-[1px] bg-amber-900/40" />
              <div className="absolute inset-x-0 bottom-1/3 h-[1px] bg-amber-900/40" />
              <div className="absolute inset-y-0 left-1/2 w-[1px] bg-amber-900/30" />
            </div>

            {/* Bottom Golden Tassel */}
            <div className="w-1 h-3 bg-royal-gold/80 rounded-b" />
            {/* Ambient Golden Halo */}
            <div className="absolute inset-0 -m-3 rounded-full bg-amber-400/20 blur-md pointer-events-none" />
          </div>
        </div>
      ))}

      <style>{`
        @keyframes lanternFloatUp {
          0% {
            transform: translateY(110vh) translateX(0px) rotate(-2deg);
            opacity: 0;
          }
          10% {
            opacity: 0.85;
          }
          85% {
            opacity: 0.85;
          }
          100% {
            transform: translateY(-20vh) translateX(30px) rotate(4deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}

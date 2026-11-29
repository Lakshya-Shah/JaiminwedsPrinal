import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronUp } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { BotanicalCorner, FlutteringButterflies, GaneshCrest } from './BotanicalDecor';

export default function OpeningEnvelope({ onStartMusic, isLanguageHindi }) {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // 1. Wax seal & prompt fade out as user begins scrolling
  const sealOpacity = useTransform(scrollYProgress, [0, 0.24], [1, 0]);
  const sealScale = useTransform(scrollYProgress, [0, 0.24], [1, 1.12]);

  // 2. Top flap unfolds upward in 3D (0deg -> 175deg)
  const topFlapRotate = useTransform(scrollYProgress, [0.05, 0.45], [0, 175]);
  const topFlapZIndex = useTransform(scrollYProgress, [0.22, 0.23], [30, 5]);

  // 3. Left, right, and bottom flaps part outward & fade
  const bottomFlapY = useTransform(scrollYProgress, [0.25, 0.75], ['0%', '100%']);
  const leftFlapX = useTransform(scrollYProgress, [0.25, 0.75], ['0%', '-100%']);
  const rightFlapX = useTransform(scrollYProgress, [0.25, 0.75], ['0%', '100%']);
  const envelopeOpacity = useTransform(scrollYProgress, [0.55, 0.9], [1, 0]);

  // 4. Inner Botanical Card Reveal (Hidden at scroll=0)
  const innerScale = useTransform(scrollYProgress, [0.18, 0.85], [0.95, 1]);
  const innerOpacity = useTransform(scrollYProgress, [0.18, 0.55], [0, 1]);

  const handleTapToOpen = () => {
    if (onStartMusic) onStartMusic();
    const targetScroll = containerRef.current
      ? containerRef.current.offsetHeight - window.innerHeight * 0.12
      : window.innerHeight * 1.4;
    window.scrollTo({
      top: targetScroll,
      behavior: 'smooth',
    });
  };

  return (
    <div ref={containerRef} className="relative h-[190vh] w-full">
      {/* Sticky Viewport Container: Calm Warm Linen Backdrop */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#EFE8DC] flex items-center justify-center sm:p-8">

        {/* Soft Sunlit Glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, rgba(255,252,247,0.75) 0%, rgba(239,232,220,0.4) 60%, rgba(224,213,195,0.65) 100%)',
          }}
          aria-hidden="true"
        />

        {/* Layer 1: Inner Botanical Arch Reveal (Hidden at scroll=0) */}
        <motion.div
          style={{ scale: innerScale, opacity: innerOpacity }}
          className="absolute inset-0 z-0 flex flex-col items-center justify-center bg-ivory-100 text-ink-900 px-6 pointer-events-none overflow-hidden"
        >
          <div className="absolute inset-4 sm:inset-8 rounded-[36px] sm:rounded-t-[140px] sm:rounded-b-[36px] border border-gold-300/65 pointer-events-none" />
          <BotanicalCorner className="absolute -bottom-2 -left-2 w-48 sm:w-64 opacity-90" />
          <FlutteringButterflies />

          <div className="relative z-10 text-center max-w-md flex flex-col items-center">
            <GaneshCrest className="w-11 h-11 text-sage-700 mb-2" />
            <p className="font-cormorant italic text-lg sm:text-xl text-sage-700 mb-3">
              {isLanguageHindi ? "श्री गणेशाय नमः" : "Shri Ganeshay Namah"}
            </p>
            <div className="flex items-center gap-2 w-32 mb-5" aria-hidden="true">
              <span className="flex-1 h-[1px] bg-gold-300" />
              <span className="w-1.5 h-1.5 rotate-45 bg-gold-500" />
              <span className="flex-1 h-[1px] bg-gold-300" />
            </div>
            <p className="font-cinzel text-[11px] tracking-[0.25em] uppercase text-gold-700 mb-2">
              {isLanguageHindi ? weddingConfig.couple.groom.firstName + " एवं " + weddingConfig.couple.bride.firstName : "Jaimin & Prinal"}
            </p>
            <p className="font-playfair text-4xl sm:text-5xl font-semibold text-gold-700 tracking-tight">
              {isLanguageHindi ? "०६ फरवरी २०२८" : "06 February 2028"}
            </p>
            <p className="font-cinzel text-[11px] tracking-[0.22em] uppercase text-sage-700 mt-4">
              {isLanguageHindi ? "सायं ७:३० बजे से" : "7:30 PM Onwards"}
            </p>
            <p className="font-playfair text-xl sm:text-2xl text-sage-700 mt-2">
              {isLanguageHindi ? weddingConfig.venue.nameHi : weddingConfig.venue.name}
            </p>
            <p className="font-cormorant italic text-lg text-sage-600 mt-5">
              {isLanguageHindi ? "आपके स्नेह की प्रतीक्षा में।" : "We'd love to celebrate with you."}
            </p>
          </div>
        </motion.div>

        {/* Layer 2: Clean, Simple, Minimalist Cotton-Paper Envelope */}
        <motion.div
          style={{ opacity: envelopeOpacity }}
          className="relative z-20 w-full h-full sm:h-[86vh] sm:max-h-[720px] max-w-[460px] mx-auto bg-[#F7F2E8] sm:rounded-2xl shadow-[0_28px_75px_rgba(45,36,24,0.16),0_4px_14px_rgba(45,36,24,0.06)] border border-[#E5DAC7] overflow-hidden"
        >
          {/* Subtle Fine Paper Grain */}
          <div
            className="absolute inset-0 opacity-45 pointer-events-none"
            style={{
              backgroundImage: `radial-gradient(#cfc2ac 0.6px, transparent 0.6px)`,
              backgroundSize: '18px 18px',
            }}
          />

          {/* Subtle Delicate Corner Leaves (Bottom-Left Only, Unobtrusive) */}
          <BotanicalCorner className="absolute -bottom-4 -left-4 w-40 sm:w-44 z-[26] opacity-80" />

          {/* Left Flap */}
          <motion.div style={{ x: leftFlapX }} className="absolute inset-0 z-10 pointer-events-none">
            <div
              className="w-full h-full bg-gradient-to-r from-[#EFE7D8] to-[#F8F3EA]"
              style={{ clipPath: 'polygon(0 0, 50% 50%, 0 100%)' }}
            />
          </motion.div>

          {/* Right Flap */}
          <motion.div style={{ x: rightFlapX }} className="absolute inset-0 z-10 pointer-events-none">
            <div
              className="w-full h-full bg-gradient-to-l from-[#EFE7D8] to-[#F8F3EA]"
              style={{ clipPath: 'polygon(100% 0, 50% 50%, 100% 100%)' }}
            />
          </motion.div>

          {/* Bottom Flap */}
          <motion.div style={{ y: bottomFlapY }} className="absolute inset-0 z-20 pointer-events-none">
            <div
              className="w-full h-full bg-gradient-to-t from-[#EDE4D4] via-[#F5EFE4] to-[#FAF6EE]"
              style={{ clipPath: 'polygon(0 100%, 50% 50%, 100% 100%)' }}
            />
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <polyline points="0,100 50,50 100,100" fill="none" stroke="#D7CAB4" strokeWidth="0.32" />
            </svg>
          </motion.div>

          {/* Top Flap (Clean, Uncrowded) */}
          <motion.div
            style={{
              rotateX: topFlapRotate,
              zIndex: topFlapZIndex,
              transformOrigin: 'top center',
              transformPerspective: 1400,
            }}
            className="absolute inset-0 pointer-events-none"
          >
            <div
              className="w-full h-full bg-gradient-to-b from-[#EFE6D7] via-[#F7F1E7] to-[#FCF9F3] shadow-[0_10px_28px_rgba(45,36,24,0.08)]"
              style={{ clipPath: 'polygon(0 0, 100% 0, 50% 51%)' }}
            />
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <polyline points="0,0 50,51 100,0" fill="none" stroke="#D2C4AC" strokeWidth="0.38" />
            </svg>
          </motion.div>

          {/* Center Wax Seal & Simple Editorial Caption */}
          <motion.div
            style={{ opacity: sealOpacity, scale: sealScale }}
            className="absolute inset-0 z-40 flex flex-col items-center justify-center pointer-events-none"
          >
            <button
              type="button"
              onClick={handleTapToOpen}
              aria-label={isLanguageHindi ? 'निमंत्रण पत्र खोलने के लिए दबाएं' : 'Open wedding invitation envelope'}
              className="pointer-events-auto group flex flex-col items-center justify-center cursor-pointer select-none rounded-2xl p-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-600 focus-visible:ring-offset-4 focus-visible:ring-offset-[#F7F2E8]"
            >
              {/* Sculpted Crimson Wax Seal */}
              <div className="relative flex items-center justify-center w-24 h-24 sm:w-28 sm:h-28">
                <div className="absolute inset-1 rounded-full bg-black/20 blur-md translate-y-2" />
                <svg
                  viewBox="0 0 120 120"
                  className="w-full h-full drop-shadow-[0_6px_14px_rgba(70,5,12,0.38)] transition-transform duration-300 group-hover:scale-105"
                  aria-hidden="true"
                >
                  <defs>
                    <radialGradient id="crimsonWax" cx="35%" cy="30%" r="70%">
                      <stop offset="0%" stopColor="#9E1B28" />
                      <stop offset="55%" stopColor="#7A1822" />
                      <stop offset="100%" stopColor="#4D0A11" />
                    </radialGradient>
                  </defs>
                  <path
                    d="M60,6 C72,5 80,11 89,14 C99,18 107,28 111,39 C116,51 114,62 112,73 C109,85 103,97 92,104 C81,111 71,115 59,114 C47,114 35,111 26,103 C17,95 9,85 7,73 C5,60 7,46 12,35 C18,24 26,14 37,10 C47,6 53,7 60,6 Z"
                    fill="url(#crimsonWax)"
                  />
                  <circle cx="60" cy="60" r="39" fill="none" stroke="#360207" strokeWidth="2.5" opacity="0.6" />
                  <circle cx="60" cy="60" r="36" fill="none" stroke="#DFC99B" strokeWidth="0.9" opacity="0.88" />
                </svg>

                <span className="absolute font-script text-xl sm:text-2xl leading-none tracking-tight text-[#F6E8C8] drop-shadow-[0_1px_2px_rgba(0,0,0,0.55)] pointer-events-none pr-0.5">
                  {weddingConfig.couple.monogram.replace(/\s+/g, '')}
                </span>
              </div>

              {/* Clean, Uncluttered Names + Quiet Prompt */}
              <p className="font-cormorant italic text-2xl sm:text-3xl text-ink-900 mt-5 tracking-wide">
                {weddingConfig.couple.groom.firstName} &amp; {weddingConfig.couple.bride.firstName}
              </p>

              <div className="mt-3 flex flex-col items-center gap-1 text-[#635849]">
                <ChevronUp className="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
                <span className="font-sans text-[11px] tracking-[0.26em] uppercase font-medium">
                  {isLanguageHindi ? 'खोलने के लिए स्क्रॉल या टैप करें' : 'Scroll or Tap to Open'}
                </span>
              </div>
            </button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

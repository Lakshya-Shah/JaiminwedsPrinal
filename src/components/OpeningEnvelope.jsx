import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronUp } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

export default function OpeningEnvelope({ onStartMusic, isLanguageHindi }) {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // 1. Wax seal, ribbon & prompt fade out as user begins scrolling
  const sealOpacity = useTransform(scrollYProgress, [0, 0.24], [1, 0]);
  const sealScale = useTransform(scrollYProgress, [0, 0.24], [1, 1.14]);
  const ribbonOpacity = useTransform(scrollYProgress, [0.05, 0.3], [1, 0]);

  // 2. Top flap unfolds upward in 3D (0deg -> 175deg)
  const topFlapRotate = useTransform(scrollYProgress, [0.05, 0.45], [0, 175]);
  const topFlapZIndex = useTransform(scrollYProgress, [0.22, 0.23], [30, 5]);

  // 3. Left, right, and bottom flaps part outward & fade
  const bottomFlapY = useTransform(scrollYProgress, [0.25, 0.75], ['0%', '100%']);
  const leftFlapX = useTransform(scrollYProgress, [0.25, 0.75], ['0%', '-100%']);
  const rightFlapX = useTransform(scrollYProgress, [0.25, 0.75], ['0%', '100%']);
  const envelopeOpacity = useTransform(scrollYProgress, [0.55, 0.9], [1, 0]);

  // 4. Inner Warm Ivory Preview stays hidden until envelope begins opening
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
      {/* Sticky Viewport Container: Dreamy Sunlit Editorial Foyer */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#ECE3D5] flex items-center justify-center sm:p-6 md:p-10">

        {/* Softly Blurred Couple Sunset Backdrop with Warm Champagne Veil */}
        <div
          className="absolute inset-0 bg-cover bg-center scale-110 blur-2xl opacity-35 pointer-events-none"
          style={{ backgroundImage: `url(${weddingConfig.assets.couplePhotos[2].url})` }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(253,249,242,0.55) 0%, rgba(235,224,207,0.82) 70%, rgba(222,208,187,0.92) 100%)',
          }}
          aria-hidden="true"
        />

        {/* Layer 1: Inner Light Ivory Invitation Reveal (Hidden at scroll=0) */}
        <motion.div
          style={{ scale: innerScale, opacity: innerOpacity }}
          className="absolute inset-0 z-0 flex flex-col items-center justify-center bg-ivory-100 text-ink-900 px-6 pointer-events-none"
        >
          <div className="absolute inset-6 sm:inset-10 border border-gold-500/30 pointer-events-none" />
          <div className="relative z-10 text-center max-w-xl">
            <p className="font-cinzel text-gold-700 text-xs sm:text-sm tracking-[0.22em] uppercase mb-4">
              {isLanguageHindi ? weddingConfig.wedding.auspiciousMantraHi : weddingConfig.wedding.auspiciousMantraEn}
            </p>
            <p className="font-cormorant italic text-lg sm:text-2xl text-ink-700 tracking-wide mb-3">
              {isLanguageHindi ? weddingConfig.wedding.invitationHeadlineHi : weddingConfig.wedding.invitationHeadlineEn}
            </p>
            <p className="font-playfair text-4xl sm:text-6xl font-semibold text-ink-900 tracking-tight">
              {weddingConfig.couple.groom.firstName}
            </p>
            <span className="font-script text-3xl sm:text-4xl text-gold-700 block my-1">&amp;</span>
            <p className="font-playfair text-4xl sm:text-6xl font-semibold text-ink-900 tracking-tight">
              {weddingConfig.couple.bride.firstName}
            </p>
            <p className="font-cormorant text-base sm:text-lg text-ink-700 tracking-wider uppercase mt-6">
              {isLanguageHindi ? weddingConfig.wedding.displayDateHi : weddingConfig.wedding.displayDateEn}
            </p>
          </div>
        </motion.div>

        {/* Stationery Suite Wrapper (Desktop Peeking Keepsake Card + Main Envelope) */}
        <motion.div
          style={{ opacity: envelopeOpacity }}
          className="relative z-20 w-full h-full sm:h-auto flex items-center justify-center"
        >
          {/* Peeking Angled Polaroid / Keepsake Card Behind Envelope (Desktop/Tablet) */}
          <div
            className="hidden md:block absolute w-[340px] bg-ivory-50 p-3 pb-8 rounded-xl border border-gold-300/70 shadow-[0_20px_50px_rgba(45,36,24,0.16)] -translate-x-64 -translate-y-8 -rotate-6 pointer-events-none"
            aria-hidden="true"
          >
            <div className="aspect-[4/3] rounded-lg overflow-hidden border border-gold-300/40">
              <img
                src={weddingConfig.assets.couplePhotos[2].url}
                alt=""
                className="w-full h-full object-cover object-left"
              />
            </div>
            <p className="font-script text-2xl text-ink-700 text-left pl-2 mt-3">
              {weddingConfig.couple.groom.firstName} &amp; {weddingConfig.couple.bride.firstName}
            </p>
          </div>

          {/* Peeking Botanical Vellum Card on Right (Desktop/Tablet) */}
          <div
            className="hidden md:flex flex-col justify-between absolute w-[320px] h-[440px] bg-[#FAF6EE]/95 p-6 rounded-xl border border-gold-300/60 shadow-[0_20px_50px_rgba(45,36,24,0.14)] translate-x-64 translate-y-10 rotate-6 pointer-events-none"
            aria-hidden="true"
          >
            <div className="border border-gold-300/45 rounded-lg h-full p-5 flex flex-col justify-between text-right">
              <span className="font-cinzel text-[10px] tracking-[0.25em] uppercase text-gold-700">
                Save the Date
              </span>
              <div>
                <p className="font-playfair text-xl text-ink-900 tracking-wide">06 · 02 · 2028</p>
                <p className="font-cormorant italic text-base text-ink-700 mt-1">
                  {weddingConfig.venue.city}
                </p>
              </div>
            </div>
          </div>

          {/* Main Luxury Cotton-Paper Envelope */}
          <div className="relative w-full h-full sm:h-[88vh] sm:max-h-[750px] max-w-[470px] mx-auto bg-[#F8F3EA] sm:rounded-2xl shadow-[0_32px_90px_rgba(40,30,18,0.28),0_6px_20px_rgba(40,30,18,0.12)] border border-[#DFD2BD] overflow-hidden">
            {/* Subtle Cotton Paper Grain */}
            <div
              className="absolute inset-0 opacity-50 pointer-events-none"
              style={{
                backgroundImage: `radial-gradient(#cbbda6 0.7px, transparent 0.7px)`,
                backgroundSize: '16px 16px',
              }}
            />

            {/* Fine Gold Foil Inner Frame */}
            <div className="absolute inset-3 sm:inset-4 border border-gold-500/35 sm:rounded-xl pointer-events-none z-30" />

            {/* Two-Pass Blind-Embossed Organic Botanical Relief (z-[25]) */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none z-[25]"
              viewBox="0 0 400 700"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {/* Left Organic Olive & Blossom Vine */}
              <g transform="translate(1.3, 1.3)" stroke="#C2B299" strokeOpacity="0.6" strokeWidth="1.4" fill="none" strokeLinecap="round">
                <path d="M36,675 C56,535 28,390 44,235 C54,145 36,72 48,24" />
                {[95, 175, 255, 345, 435, 520, 600].map((y, idx) => (
                  <g key={`ls-${idx}`} transform={`translate(${idx % 2 === 0 ? 40 : 44}, ${y})`}>
                    <path d="M0,0 C-14,-4 -22,-14 -16,-20 C-8,-18 -2,-8 0,0 Z" />
                    <path d="M0,-6 C14,-10 22,-18 16,-24 C8,-22 2,-12 0,-6 Z" />
                    <path d="M0,-14 C-4,-24 4,-24 0,-14" />
                  </g>
                ))}
              </g>
              <g stroke="#FFFFFF" strokeOpacity="0.92" strokeWidth="1.1" fill="none" strokeLinecap="round">
                <path d="M36,675 C56,535 28,390 44,235 C54,145 36,72 48,24" />
                {[95, 175, 255, 345, 435, 520, 600].map((y, idx) => (
                  <g key={`lh-${idx}`} transform={`translate(${idx % 2 === 0 ? 40 : 44}, ${y})`}>
                    <path d="M0,0 C-14,-4 -22,-14 -16,-20 C-8,-18 -2,-8 0,0 Z" />
                    <path d="M0,-6 C14,-10 22,-18 16,-24 C8,-22 2,-12 0,-6 Z" />
                    <path d="M0,-14 C-4,-24 4,-24 0,-14" />
                  </g>
                ))}
              </g>

              {/* Right Organic Olive & Blossom Vine */}
              <g transform="translate(1.3, 1.3)" stroke="#C2B299" strokeOpacity="0.6" strokeWidth="1.4" fill="none" strokeLinecap="round">
                <path d="M364,675 C344,535 372,390 356,235 C346,145 364,72 352,24" />
                {[95, 175, 255, 345, 435, 520, 600].map((y, idx) => (
                  <g key={`rs-${idx}`} transform={`translate(${idx % 2 === 0 ? 360 : 356}, ${y})`}>
                    <path d="M0,0 C14,-4 22,-14 16,-20 C8,-18 2,-8 0,0 Z" />
                    <path d="M0,-6 C-14,-10 -22,-18 -16,-24 C-8,-22 -2,-12 0,-6 Z" />
                    <path d="M0,-14 C4,-24 -4,-24 0,-14" />
                  </g>
                ))}
              </g>
              <g stroke="#FFFFFF" strokeOpacity="0.92" strokeWidth="1.1" fill="none" strokeLinecap="round">
                <path d="M364,675 C344,535 372,390 356,235 C346,145 364,72 352,24" />
                {[95, 175, 255, 345, 435, 520, 600].map((y, idx) => (
                  <g key={`rh-${idx}`} transform={`translate(${idx % 2 === 0 ? 360 : 356}, ${y})`}>
                    <path d="M0,0 C14,-4 22,-14 16,-20 C8,-18 2,-8 0,0 Z" />
                    <path d="M0,-6 C-14,-10 -22,-18 -16,-24 C-8,-22 -2,-12 0,-6 Z" />
                    <path d="M0,-14 C4,-24 -4,-24 0,-14" />
                  </g>
                ))}
              </g>
            </svg>

            {/* Left Flap */}
            <motion.div style={{ x: leftFlapX }} className="absolute inset-0 z-10 pointer-events-none">
              <div
                className="w-full h-full bg-gradient-to-r from-[#ECE2D0] to-[#F7F1E7] shadow-[8px_0_24px_rgba(45,36,24,0.08)]"
                style={{ clipPath: 'polygon(0 0, 50% 50%, 0 100%)' }}
              />
            </motion.div>

            {/* Right Flap */}
            <motion.div style={{ x: rightFlapX }} className="absolute inset-0 z-10 pointer-events-none">
              <div
                className="w-full h-full bg-gradient-to-l from-[#ECE2D0] to-[#F7F1E7] shadow-[-8px_0_24px_rgba(45,36,24,0.08)]"
                style={{ clipPath: 'polygon(100% 0, 50% 50%, 100% 100%)' }}
              />
            </motion.div>

            {/* Bottom Flap */}
            <motion.div style={{ y: bottomFlapY }} className="absolute inset-0 z-20 pointer-events-none">
              <div
                className="w-full h-full bg-gradient-to-t from-[#EAE0CE] via-[#F4ECE0] to-[#FAF5EC] shadow-[0_-10px_30px_rgba(45,36,24,0.09)]"
                style={{ clipPath: 'polygon(0 100%, 50% 50%, 100% 100%)' }}
              />
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <polyline points="0,100 50,50 100,100" fill="none" stroke="#CBB99B" strokeWidth="0.4" />
              </svg>
            </motion.div>

            {/* Top Flap with Couple Editorial Title */}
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
                className="w-full h-full bg-gradient-to-b from-[#EDE3D2] via-[#F6F0E6] to-[#FCF9F3] shadow-[0_14px_35px_rgba(45,36,24,0.14)]"
                style={{ clipPath: 'polygon(0 0, 100% 0, 50% 51%)' }}
              />
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <polyline points="0,0 50,51 100,0" fill="none" stroke="#C5B293" strokeWidth="0.45" />
              </svg>

              {/* Editorial Title Printed on Top Envelope Flap */}
              <div className="absolute inset-x-0 top-10 sm:top-12 text-center px-8">
                <p className="font-cinzel text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-gold-700 mb-2">
                  {isLanguageHindi ? "शुभ विवाह निमंत्रण" : "The Wedding Invitation"}
                </p>
                <p className="font-playfair text-2xl sm:text-3xl font-semibold text-ink-900 tracking-tight">
                  {weddingConfig.couple.groom.firstName}
                  <span className="font-script text-gold-700 mx-2 font-normal">&amp;</span>
                  {weddingConfig.couple.bride.firstName}
                </p>
                <p className="font-cinzel text-[10px] tracking-[0.24em] uppercase text-sage-700 mt-1.5">
                  {isLanguageHindi ? "०६ · फरवरी · २०२८" : "06 · February · 2028"}
                </p>
              </div>
            </motion.div>

            {/* Subtle Sage-Silk Horizontal Ribbon Tucked Behind Wax Seal */}
            <motion.div
              style={{ opacity: ribbonOpacity }}
              className="absolute inset-x-0 top-1/2 -translate-y-1/2 z-30 pointer-events-none"
              aria-hidden="true"
            >
              <div className="h-5 w-full bg-gradient-to-b from-[#D4DFD5] via-[#EBF1EC] to-[#C3D1C5] border-y border-gold-300/65 shadow-[0_3px_12px_rgba(31,36,33,0.1)]" />
            </motion.div>

            {/* Center Crimson Wax Seal & Accessible Button */}
            <motion.div
              style={{ opacity: sealOpacity, scale: sealScale }}
              className="absolute inset-0 z-40 flex flex-col items-center justify-center pointer-events-none"
            >
              <button
                type="button"
                onClick={handleTapToOpen}
                aria-label={isLanguageHindi ? 'निमंत्रण पत्र खोलने के लिए दबाएं' : 'Open wedding invitation envelope'}
                className="pointer-events-auto group flex flex-col items-center justify-center cursor-pointer select-none rounded-2xl p-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-600 focus-visible:ring-offset-4 focus-visible:ring-offset-[#F8F3EA]"
              >
                <div className="relative flex items-center justify-center w-24 h-24 sm:w-28 sm:h-28">
                  {/* Delicate Sage Botanical Sprig Tucked Behind Wax Seal */}
                  <svg
                    viewBox="0 0 120 120"
                    className="absolute -top-6 -right-6 w-20 h-20 text-sage-600/75 pointer-events-none rotate-12"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path d="M25,95 Q55,55 95,20" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    <path d="M46,70 C36,56 44,44 56,50 C58,62 50,68 46,70 Z" fill="currentColor" fillOpacity="0.45" />
                    <path d="M66,52 C78,56 88,46 82,36 C72,38 66,46 66,52 Z" fill="currentColor" fillOpacity="0.45" />
                    <path d="M74,38 C64,26 72,16 84,22 C84,32 78,36 74,38 Z" fill="currentColor" fillOpacity="0.45" />
                  </svg>
                  <div className="absolute inset-1 rounded-full bg-black/25 blur-md translate-y-2" />
                  <svg
                    viewBox="0 0 120 120"
                    className="w-full h-full drop-shadow-[0_8px_16px_rgba(70,5,12,0.45)] transition-transform duration-300 group-hover:scale-105"
                    aria-hidden="true"
                  >
                    <defs>
                      <radialGradient id="crimsonWax" cx="35%" cy="30%" r="70%">
                        <stop offset="0%" stopColor="#A51F2D" />
                        <stop offset="55%" stopColor="#7A1822" />
                        <stop offset="100%" stopColor="#4A0910" />
                      </radialGradient>
                    </defs>
                    <path
                      d="M60,6 C72,5 80,11 89,14 C99,18 107,28 111,39 C116,51 114,62 112,73 C109,85 103,97 92,104 C81,111 71,115 59,114 C47,114 35,111 26,103 C17,95 9,85 7,73 C5,60 7,46 12,35 C18,24 26,14 37,10 C47,6 53,7 60,6 Z"
                      fill="url(#crimsonWax)"
                    />
                    <circle cx="60" cy="60" r="39" fill="none" stroke="#360207" strokeWidth="2.5" opacity="0.65" />
                    <circle cx="60" cy="60" r="36" fill="none" stroke="#DFC99B" strokeWidth="1" opacity="0.9" />
                  </svg>

                  <span className="absolute font-script text-xl sm:text-2xl leading-none tracking-tight text-[#F6E8C8] drop-shadow-[0_1px_2px_rgba(0,0,0,0.55)] pointer-events-none pr-0.5">
                    {weddingConfig.couple.monogram.replace(/\s+/g, '')}
                  </span>
                </div>

                {/* Refined Prompt Pill */}
                <div className="mt-6 flex flex-col items-center gap-1.5">
                  <ChevronUp className="w-4 h-4 text-ink-700 stroke-[1.75]" aria-hidden="true" />
                  <span className="px-4 py-1.5 rounded-full bg-ivory-50/95 border border-gold-300/80 shadow-sm font-cinzel text-[11px] tracking-[0.22em] uppercase font-semibold text-ink-900">
                    {isLanguageHindi ? 'खोलने के लिए स्क्रॉल या टैप करें' : 'Scroll or Tap Seal'}
                  </span>
                </div>
              </button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

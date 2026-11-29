import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

export default function HeroSection({ isLanguageHindi }) {
  return (
    <section className="relative min-h-[94vh] flex flex-col items-center justify-between overflow-hidden bg-ivory-100 pt-24 pb-12 px-5">
      {/* Subtle Warm Sunset Radial Glow */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[680px] rounded-full bg-gradient-radial from-[#F3E5CE]/45 via-[#FAF4EA]/20 to-transparent blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      {/* Fine Double Stationery Frame */}
      <div className="absolute inset-4 sm:inset-8 border border-gold-300/55 pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-6 sm:inset-10 border border-gold-300/25 pointer-events-none hidden sm:block" aria-hidden="true" />

      {/* Delicate Botanical Corner Flourishes (Top-Left & Top-Right) */}
      <svg
        className="absolute top-6 left-6 sm:top-10 sm:left-10 w-16 h-16 sm:w-24 sm:h-24 text-sage-500/35 pointer-events-none"
        viewBox="0 0 100 100"
        fill="none"
        aria-hidden="true"
      >
        <path d="M8,88 C12,52 28,26 88,8" stroke="currentColor" strokeWidth="1.2" />
        <path d="M22,58 C12,48 16,34 28,36 C32,48 26,56 22,58 Z" fill="currentColor" fillOpacity="0.25" />
        <path d="M46,34 C36,24 42,12 54,16 C56,28 50,34 46,34 Z" fill="currentColor" fillOpacity="0.25" />
        <circle cx="14" cy="14" r="2.2" fill="#9A7B3E" fillOpacity="0.5" />
      </svg>
      <svg
        className="absolute top-6 right-6 sm:top-10 sm:right-10 w-16 h-16 sm:w-24 sm:h-24 text-sage-500/35 pointer-events-none -scale-x-100"
        viewBox="0 0 100 100"
        fill="none"
        aria-hidden="true"
      >
        <path d="M8,88 C12,52 28,26 88,8" stroke="currentColor" strokeWidth="1.2" />
        <path d="M22,58 C12,48 16,34 28,36 C32,48 26,56 22,58 Z" fill="currentColor" fillOpacity="0.25" />
        <path d="M46,34 C36,24 42,12 54,16 C56,28 50,34 46,34 Z" fill="currentColor" fillOpacity="0.25" />
        <circle cx="14" cy="14" r="2.2" fill="#9A7B3E" fillOpacity="0.5" />
      </svg>

      {/* Top Auspicious Invocation */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative z-10 text-center"
      >
        <p className="inline-block px-5 py-1.5 rounded-full border border-gold-300/70 bg-ivory-50/95 shadow-sm font-cinzel text-gold-700 text-[11px] sm:text-xs tracking-[0.18em] sm:tracking-[0.28em] uppercase">
          {isLanguageHindi ? weddingConfig.wedding.auspiciousMantraHi : weddingConfig.wedding.auspiciousMantraEn}
        </p>
      </motion.div>

      {/* Central Editorial Showcase */}
      <div className="relative z-10 text-center max-w-2xl mx-auto my-auto py-8">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-cormorant italic text-lg sm:text-2xl text-ink-700 tracking-wide mb-6"
        >
          {isLanguageHindi
            ? weddingConfig.wedding.invitationHeadlineHi
            : weddingConfig.wedding.invitationHeadlineEn
          }
        </motion.p>

        {/* Editorial Double-Matted Arch Couple Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto mb-8 w-60 sm:w-72"
        >
          <div className="aspect-[4/3.6] rounded-t-full rounded-b-2xl p-2 bg-ivory-50 border border-gold-300 shadow-[0_20px_50px_rgba(31,36,33,0.1)]">
            <div className="w-full h-full rounded-t-full rounded-b-xl p-1 border border-gold-300/40 overflow-hidden">
              <img
                src={weddingConfig.assets.heroPortrait}
                alt={`${weddingConfig.couple.groom.firstName} and ${weddingConfig.couple.bride.firstName}`}
                className="w-full h-full object-cover object-center rounded-t-full rounded-b-lg"
              />
            </div>
          </div>
          {/* Subtle Monogram Medallion Anchored at Arch Base */}
          <div className="mx-auto -mt-5 relative z-10 w-11 h-11 rounded-full bg-ivory-50 border border-gold-300 flex items-center justify-center shadow-sm">
            <span className="font-cinzel text-[10px] font-semibold text-gold-700 tracking-wider">
              {weddingConfig.couple.monogram.replace(/\s+/g, '')}
            </span>
          </div>
        </motion.div>

        {/* Single Primary Page Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-6"
        >
          <span className="font-playfair text-5xl sm:text-7xl font-semibold tracking-tight text-ink-900">
            {weddingConfig.couple.groom.firstName}
          </span>
          <span className="font-script text-4xl sm:text-5xl text-gold-700 leading-none" aria-hidden="true">
            &amp;
          </span>
          <span className="sr-only"> and </span>
          <span className="font-playfair text-5xl sm:text-7xl font-semibold tracking-tight text-ink-900">
            {weddingConfig.couple.bride.firstName}
          </span>
        </motion.h1>

        {/* Invitation Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-cormorant text-lg sm:text-xl text-ink-700 max-w-md mx-auto mt-5 leading-relaxed"
        >
          {isLanguageHindi
            ? weddingConfig.wedding.invitationSubheadlineHi
            : weddingConfig.wedding.invitationSubheadlineEn
          }
        </motion.p>

        {/* Editorial Date & Venue Lockup */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-7 pt-5 border-t border-gold-300/60 inline-flex flex-col items-center gap-2"
        >
          <span className="px-4 py-1 rounded-full bg-sage-50 border border-sage-200 font-cinzel font-semibold text-xs sm:text-sm tracking-[0.22em] uppercase text-sage-700">
            {isLanguageHindi ? weddingConfig.wedding.displayDateHi : "06 · February · 2028"}
          </span>
          <span className="font-cormorant text-base sm:text-lg text-ink-700">
            {isLanguageHindi ? weddingConfig.venue.nameHi : weddingConfig.venue.name}, {isLanguageHindi ? weddingConfig.venue.cityHi : weddingConfig.venue.city}
          </span>
        </motion.div>
      </div>

      {/* Bottom Scroll Cue */}
      <div className="relative z-10 flex flex-col items-center gap-1 text-ink-500">
        <a
          href="#invitation-letter"
          className="flex flex-col items-center gap-1 rounded-lg px-3 py-1 hover:text-ink-900 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-600"
        >
          <span className="font-cinzel text-[11px] tracking-[0.22em] uppercase">
            {isLanguageHindi ? "निमंत्रण पढ़ें" : "Scroll to Explore"}
          </span>
          <ChevronDown className="w-4 h-4 text-gold-700" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

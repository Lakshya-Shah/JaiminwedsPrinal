import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { BotanicalCorner, FlutteringButterflies, GaneshCrest } from './BotanicalDecor';

export default function HeroSection({ isLanguageHindi }) {
  return (
    <section className="relative min-h-[94vh] flex flex-col items-center justify-between overflow-hidden bg-ivory-100 pt-24 pb-12 px-5">
      {/* Subtle Warm Sunset Radial Glow */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[680px] rounded-full bg-gradient-radial from-[#F3E5CE]/45 via-[#FAF4EA]/20 to-transparent blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      {/* Rounded-Arch Stationery Border Matching Reference */}
      <div className="absolute inset-4 sm:inset-8 rounded-[32px] sm:rounded-t-[160px] sm:rounded-b-[32px] border border-gold-300/65 pointer-events-none" aria-hidden="true" />

      {/* Lush Botanical Banana Leaves & Peacock in Bottom-Left */}
      <BotanicalCorner className="absolute -bottom-2 -left-2 w-48 sm:w-72 md:w-80 opacity-90 z-10" />

      {/* Fluttering Butterflies */}
      <FlutteringButterflies />

      {/* Top Auspicious Ganesh Crest & Invocation */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative z-10 text-center flex flex-col items-center"
      >
        <GaneshCrest className="w-11 h-11 text-sage-700 mb-1.5" />
        <p className="font-cormorant italic text-base sm:text-lg text-sage-700">
          {isLanguageHindi ? "श्री गणेशाय नमः" : "Shri Ganeshay Namah"}
        </p>
        <div className="flex items-center gap-2 w-28 mt-2.5" aria-hidden="true">
          <span className="flex-1 h-[1px] bg-gold-300" />
          <span className="w-1.5 h-1.5 rotate-45 bg-gold-500" />
          <span className="flex-1 h-[1px] bg-gold-300" />
        </div>
      </motion.div>

      {/* Central Editorial Showcase */}
      <div className="relative z-20 text-center max-w-2xl mx-auto my-auto py-8">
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
          className="relative mx-auto mb-8 w-56 sm:w-68"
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

        {/* Editorial Date & Venue Lockup (Matching Reference Styling) */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 flex flex-col items-center gap-2"
        >
          <p className="font-playfair text-3xl sm:text-4xl text-gold-700 font-medium">
            {isLanguageHindi ? weddingConfig.wedding.displayDateHi : "06 February 2028"}
          </p>
          <p className="font-cinzel text-xs tracking-[0.22em] uppercase text-sage-700 mt-1">
            {isLanguageHindi ? "सायं ७:३० बजे से" : "7:30 PM Onwards"}
          </p>
          <p className="font-playfair text-xl sm:text-2xl text-sage-700">
            {isLanguageHindi ? weddingConfig.venue.nameHi : weddingConfig.venue.name}, {isLanguageHindi ? weddingConfig.venue.cityHi : weddingConfig.venue.city}
          </p>
          <div className="flex items-center gap-2 w-28 my-2" aria-hidden="true">
            <span className="flex-1 h-[1px] bg-gold-300" />
            <span className="w-1.5 h-1.5 rotate-45 bg-gold-500" />
            <span className="flex-1 h-[1px] bg-gold-300" />
          </div>
          <p className="font-cormorant italic text-lg sm:text-xl text-sage-600">
            {isLanguageHindi ? "आपके स्नेह की प्रतीक्षा में।" : "We'd love to celebrate with you."}
          </p>
        </motion.div>
      </div>

      {/* Bottom Scroll Cue */}
      <div className="relative z-20 flex flex-col items-center gap-1 text-ink-500">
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

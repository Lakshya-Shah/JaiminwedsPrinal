import React from 'react';
import { motion } from 'framer-motion';
import { weddingConfig } from '../config/weddingConfig';

export default function FarmanScroll({ isLanguageHindi }) {
  return (
    <section id="invitation-letter" className="relative py-20 sm:py-24 px-5 bg-ivory-200/60">
      <div className="max-w-3xl mx-auto">
        {/* Section Title Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10"
        >
          <span className="font-cinzel text-xs tracking-[0.22em] uppercase text-sage-600 block mb-2">
            {isLanguageHindi ? "॥ शाही निमंत्रण पत्र ॥" : "The Invitation"}
          </span>
          <h2 className="font-playfair text-3xl sm:text-4xl font-semibold text-ink-900 tracking-tight">
            {isLanguageHindi ? "पावन परिणय आमंत्रण" : "With Joy & Blessings"}
          </h2>
          <div className="w-16 h-[1px] bg-gold-500/60 mx-auto mt-4" />
        </motion.div>

        {/* Light Editorial Parchment Card with Fine Hairline Border */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="editorial-card rounded-2xl p-6 sm:p-12 bg-ivory-50"
        >
          <div className="border border-gold-300/60 rounded-xl p-6 sm:p-10 relative">
            {/* Subtle Corner Motifs */}
            <span className="absolute top-2.5 left-3 text-gold-500 text-xs" aria-hidden="true">✦</span>
            <span className="absolute top-2.5 right-3 text-gold-500 text-xs" aria-hidden="true">✦</span>
            <span className="absolute bottom-2.5 left-3 text-gold-500 text-xs" aria-hidden="true">✦</span>
            <span className="absolute bottom-2.5 right-3 text-gold-500 text-xs" aria-hidden="true">✦</span>

            {/* Sanskrit Invocation with Mini Wax Monogram Crest */}
            <div className="text-center mb-8">
              <div className="w-10 h-10 mx-auto mb-4 rounded-full bg-crimson-700/90 border border-gold-300 flex items-center justify-center shadow-sm">
                <span className="font-script text-sm text-[#F6E8C8] pr-0.5">
                  {weddingConfig.couple.monogram.replace(/\s+/g, '')}
                </span>
              </div>
              <p className="font-cinzel text-gold-700 text-xs tracking-[0.2em] mb-1">
                {isLanguageHindi ? "॥ वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ॥" : "|| Vakratunda Mahakaya Suryakoti Samaprabha ||"}
              </p>
              <p className="font-cormorant italic text-base text-ink-500">
                {isLanguageHindi ? "निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा" : "Nirvighnam Kuru Me Deva Sarvakaryeshu Sarvada"}
              </p>
            </div>

            {/* Formal Invitation Prose */}
            <div className="text-center space-y-5 font-cormorant text-lg sm:text-xl leading-relaxed text-ink-700 max-w-xl mx-auto">
              <p>
                {isLanguageHindi ? (
                  <>
                    ईश्वर की असीम कृपा से, हमारे परिवार के लाडले
                    <span className="font-playfair text-2xl sm:text-3xl font-semibold text-ink-900 block my-2">
                      {weddingConfig.couple.groom.fullName}
                    </span>
                    <span className="text-sm font-sans text-ink-500 block">
                      सुपुत्र: {weddingConfig.couple.groom.parentsHi}
                    </span>
                  </>
                ) : (
                  <>
                    By the grace of the Almighty and the loving blessings of our elders,
                    we seek the honor of your presence at the wedding ceremony uniting
                    <span className="font-playfair text-2xl sm:text-3xl font-semibold text-ink-900 block my-2">
                      {weddingConfig.couple.groom.fullName}
                    </span>
                    <span className="text-xs font-sans uppercase tracking-widest text-ink-500 block">
                      Son of {weddingConfig.couple.groom.parents}
                    </span>
                  </>
                )}
              </p>

              <p className="font-script text-3xl text-gold-700 py-1">
                {isLanguageHindi ? "संग" : "with"}
              </p>

              <p>
                {isLanguageHindi ? (
                  <>
                    <span className="font-playfair text-2xl sm:text-3xl font-semibold text-ink-900 block mb-2">
                      {weddingConfig.couple.bride.fullName}
                    </span>
                    <span className="text-sm font-sans text-ink-500 block">
                      सुपुत्री: {weddingConfig.couple.bride.parentsHi}
                    </span>
                  </>
                ) : (
                  <>
                    <span className="font-playfair text-2xl sm:text-3xl font-semibold text-ink-900 block mb-2">
                      {weddingConfig.couple.bride.fullName}
                    </span>
                    <span className="text-xs font-sans uppercase tracking-widest text-ink-500 block">
                      Daughter of {weddingConfig.couple.bride.parents}
                    </span>
                  </>
                )}
              </p>

              <div className="w-12 h-[1px] bg-gold-300 mx-auto my-4" />

              <p className="text-base sm:text-lg text-ink-700 italic">
                {isLanguageHindi
                  ? "आपकी उपस्थिति एवं शुभाशीर्वाद हमारे इस मांगलिक अवसर को नव चेतना और अपार खुशियों से परिपूर्ण करेगा।"
                  : "Your presence, warmth, and heartfelt blessings will grace this auspicious union and make our celebration truly memorable."
                }
              </p>

              {/* Family Signature */}
              <div className="pt-5 border-t border-gold-300/40">
                <p className="text-xs font-cinzel text-sage-600 tracking-[0.2em] uppercase">
                  {isLanguageHindi ? "दर्शनाभिलाषी" : "With Loving Compliments From"}
                </p>
                <p className="font-playfair text-lg text-ink-900 mt-1">
                  {isLanguageHindi ? "दोनों परिवारों की ओर से" : "Both Families & Loved Ones"}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

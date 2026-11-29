import React from 'react';
import { Heart } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

export default function FooterSection({ isLanguageHindi }) {
  return (
    <footer className="relative py-16 px-5 bg-ivory-200/80 border-t border-gold-300/50 text-center">
      <div className="max-w-2xl mx-auto space-y-5">
        {/* Sanskrit Auspicious Shloka */}
        <div className="space-y-1">
          <p className="font-cinzel text-[11px] sm:text-xs text-gold-700 tracking-[0.2em] uppercase">
            ॥ मङ्गलं भगवान विष्णुः मङ्गलं गरुड़ध्वजः ॥
          </p>
          <p className="font-cinzel text-[11px] sm:text-xs text-gold-700 tracking-[0.2em] uppercase">
            ॥ मङ्गलं पुण्डरीकाक्षो मङ्गलाय तनो हरिः ॥
          </p>
        </div>

        {/* Monogram Crest */}
        <div className="w-12 h-12 mx-auto rounded-full border border-gold-300 flex items-center justify-center bg-ivory-50 text-gold-700 font-cinzel font-semibold text-sm">
          {weddingConfig.couple.monogram}
        </div>

        {/* Couple Names */}
        <div>
          <p className="font-playfair text-2xl font-semibold text-ink-900">
            {weddingConfig.couple.groom.firstName} &amp; {weddingConfig.couple.bride.firstName}
          </p>
          <p className="font-cormorant italic text-base text-ink-700 mt-1">
            {isLanguageHindi ? weddingConfig.wedding.displayDateHi : weddingConfig.wedding.displayDateEn} • {isLanguageHindi ? weddingConfig.venue.nameHi : weddingConfig.venue.name}
          </p>
        </div>

        <div className="w-16 h-[1px] bg-gold-300 mx-auto" />

        <p className="font-cormorant italic text-base text-ink-700 max-w-md mx-auto">
          {isLanguageHindi
            ? "आपके स्नेह, आशीर्वाद और उपस्थिति के लिए हम सदैव आभारी रहेंगे।"
            : "With profound joy and gratitude from both families."
          }
        </p>

        <div className="pt-2 text-xs text-ink-500 flex items-center justify-center gap-1.5">
          <span>{weddingConfig.couple.hashtag}</span>
          <Heart className="w-3 h-3 text-crimson-700 fill-crimson-700 inline" aria-hidden="true" />
        </div>
      </div>
    </footer>
  );
}

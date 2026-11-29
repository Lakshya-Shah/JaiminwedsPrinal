import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Plane, Train, Phone, ExternalLink } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

export default function VenueSection({ isLanguageHindi }) {
  // Build consistent map URLs directly from configured venue name & address
  const venueQuery = encodeURIComponent(`${weddingConfig.venue.name}, ${weddingConfig.venue.fullAddress}`);
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${venueQuery}`;
  const embedUrl = `https://maps.google.com/maps?q=${venueQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`;

  return (
    <section id="venue" className="relative py-20 sm:py-24 px-5 bg-ivory-200/60">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="font-cinzel text-xs tracking-[0.22em] uppercase text-sage-600 block mb-2">
            {isLanguageHindi ? "॥ विवाह स्थल ॥" : "The Venue"}
          </span>
          <h2 className="font-playfair text-3xl sm:text-5xl font-semibold text-ink-900 tracking-tight">
            {isLanguageHindi ? "शाही आयोजन स्थल" : "Destination & Directions"}
          </h2>
          <div className="w-16 h-[1px] bg-gold-500/60 mx-auto mt-4" />
          <p className="font-cormorant italic text-ink-700 text-lg sm:text-xl max-w-xl mx-auto mt-3">
            {isLanguageHindi ? weddingConfig.venue.descriptionHi : weddingConfig.venue.description}
          </p>
        </motion.div>

        {/* Venue Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Venue Details Card (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="editorial-card lg:col-span-5 rounded-2xl p-8 bg-ivory-50 flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sage-50 border border-sage-200 text-sage-700 text-xs font-cinzel tracking-wider uppercase mb-4">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isLanguageHindi ? weddingConfig.venue.districtHi : weddingConfig.venue.districtEn}</span>
              </div>

              <h3 className="font-playfair text-3xl font-semibold text-ink-900 mb-2">
                {isLanguageHindi ? weddingConfig.venue.nameHi : weddingConfig.venue.name}
              </h3>
              <p className="font-cormorant text-lg text-ink-700 leading-relaxed">
                {isLanguageHindi ? weddingConfig.venue.fullAddressHi : weddingConfig.venue.fullAddress}
              </p>

              <div className="w-12 h-[1px] bg-gold-300 my-6" />

              {/* Transit Information */}
              <div className="space-y-4 text-xs sm:text-sm text-ink-700">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-sage-50 border border-sage-200 shrink-0">
                    <Plane className="w-4 h-4 text-sage-600" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="font-semibold text-ink-900 block">
                      {isLanguageHindi ? "हवाई मार्ग से" : "By Air"}
                    </span>
                    <span className="font-cormorant text-base">
                      {isLanguageHindi ? weddingConfig.venue.nearestAirportHi : weddingConfig.venue.nearestAirport}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-sage-50 border border-sage-200 shrink-0">
                    <Train className="w-4 h-4 text-sage-600" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="font-semibold text-ink-900 block">
                      {isLanguageHindi ? "रेल मार्ग से" : "By Train"}
                    </span>
                    <span className="font-cormorant text-base">
                      {isLanguageHindi ? weddingConfig.venue.nearestStationHi : weddingConfig.venue.nearestStation}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-sage-50 border border-sage-200 shrink-0">
                    <Phone className="w-4 h-4 text-sage-600" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="font-semibold text-ink-900 block">
                      {isLanguageHindi ? "अतिथि सत्कार संपर्क" : "Hospitality Concierge"}
                    </span>
                    <span className="font-cormorant text-base">{weddingConfig.venue.contactPhone}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Google Maps Action Button */}
            <div className="mt-8 pt-6 border-t border-ivory-300">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full py-3.5 px-6 rounded-full bg-sage-600 hover:bg-sage-700 text-ivory-50 font-cinzel font-semibold text-xs sm:text-sm tracking-[0.18em] uppercase transition-colors flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-600 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory-50"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                <span>{isLanguageHindi ? "गूगल मैप्स पर दिशा देखें" : "Get Directions"}</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Interactive Google Map Container */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="editorial-card lg:col-span-7 rounded-2xl overflow-hidden relative min-h-[340px] lg:min-h-full bg-ivory-50 p-2"
          >
            <iframe
              title={isLanguageHindi ? `${weddingConfig.venue.nameHi} का मानचित्र` : `${weddingConfig.venue.name} Location Map`}
              src={embedUrl}
              className="w-full h-full min-h-[340px] rounded-xl border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

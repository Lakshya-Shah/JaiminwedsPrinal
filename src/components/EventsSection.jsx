import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Shirt, Download } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

// Format ISO +05:30 string to local IST YYYYMMDDTHHMMSS for TZID=Asia/Kolkata & Google Calendar
const formatIstLocal = (isoString) => {
  const match = isoString.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})/);
  if (!match) return '';
  return `${match[1]}${match[2]}${match[3]}T${match[4]}${match[5]}${match[6]}`;
};

const formatUtcStamp = (date) => {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
};

const getGoogleCalendarUrl = (event) => {
  const dtStart = formatIstLocal(event.startDateTime);
  const dtEnd = formatIstLocal(event.endDateTime);
  const title = `${event.nameEn} — ${weddingConfig.couple.groom.firstName} & ${weddingConfig.couple.bride.firstName} Wedding`;
  const details = `${event.taglineEn}\nDress Code: ${event.dressCodeEn}\nVenue: ${event.venueEn}, ${weddingConfig.venue.name}`;
  const location = `${event.venueEn}, ${weddingConfig.venue.name}, ${weddingConfig.venue.fullAddress}`;

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${dtStart}/${dtEnd}`,
    ctz: 'Asia/Kolkata',
    details,
    location,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
};

export default function EventsSection({ isLanguageHindi }) {
  const handleDownloadIcs = (event) => {
    const dtStart = formatIstLocal(event.startDateTime);
    const dtEnd = formatIstLocal(event.endDateTime);
    const dtStamp = formatUtcStamp(new Date());

    const calendarData = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Jaimin & Prinal Wedding//EN',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      `UID:${event.id}@jaiminwedsprinal`,
      `DTSTAMP:${dtStamp}`,
      `DTSTART;TZID=Asia/Kolkata:${dtStart}`,
      `DTEND;TZID=Asia/Kolkata:${dtEnd}`,
      `SUMMARY:${event.nameEn} — ${weddingConfig.couple.groom.firstName} & ${weddingConfig.couple.bride.firstName} Wedding`,
      `DESCRIPTION:${event.taglineEn}\\nDress Code: ${event.dressCodeEn}\\nVenue: ${event.venueEn}, ${weddingConfig.venue.name}`,
      `LOCATION:${event.venueEn}, ${weddingConfig.venue.name}, ${weddingConfig.venue.fullAddress}`,
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([calendarData], { type: 'text/calendar;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${event.id}-wedding-event.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  return (
    <section id="events" className="relative py-20 sm:py-24 px-5 bg-ivory-200/60">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="font-cinzel text-xs tracking-[0.22em] uppercase text-sage-600 block mb-2">
            {isLanguageHindi ? "॥ मांगलिक उत्सव कार्यक्रम ॥" : "The Celebrations"}
          </span>
          <h2 className="font-playfair text-3xl sm:text-5xl font-semibold text-ink-900 tracking-tight">
            {isLanguageHindi ? "मांगलिक प्रसंग" : "Wedding Itinerary"}
          </h2>
          <div className="w-16 h-[1px] bg-gold-500/60 mx-auto mt-4" />
          <p className="font-cormorant italic text-ink-700 text-lg sm:text-xl max-w-xl mx-auto mt-3">
            {isLanguageHindi
              ? "हर रस्म, हर पल आपके सानिध्य से महक उठेगा।"
              : "Each ceremonial ritual weaves tradition, festivity, and sacred heritage."
            }
          </p>
        </motion.div>

        {/* 6 Event Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {weddingConfig.events.map((event, index) => (
            <motion.article
              key={event.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className="editorial-card group flex flex-col rounded-2xl overflow-hidden bg-ivory-50 hover:border-gold-500/60 hover:-translate-y-1 transition-all duration-300"
            >
              {/* Event Artwork inside Clean Mat */}
              <div className="p-3 pb-0">
                <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-ivory-200">
                  <img
                    src={event.image}
                    alt={isLanguageHindi ? event.nameHi : event.nameEn}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-ivory-50/90 border border-gold-300 text-[10px] font-cinzel text-ink-900 tracking-widest uppercase">
                    {isLanguageHindi ? `प्रसंग 0${index + 1}` : `Event 0${index + 1}`}
                  </div>
                </div>
              </div>

              {/* Event Body */}
              <div className="flex-1 p-6 flex flex-col justify-between">
                <div>
                  <h3 className="font-playfair text-2xl font-semibold text-ink-900">
                    {isLanguageHindi ? event.nameHi : event.nameEn}
                  </h3>

                  <p className="font-cormorant italic text-base text-ink-500 mt-1 mb-4 leading-snug">
                    {isLanguageHindi ? event.taglineHi : event.taglineEn}
                  </p>

                  <div className="space-y-2.5 text-xs sm:text-sm text-ink-700 border-t border-ivory-300 pt-4">
                    <div className="flex items-start gap-2.5">
                      <Calendar className="w-4 h-4 text-sage-600 shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="font-medium">
                        {isLanguageHindi ? event.dateHi : event.dateEn}
                      </span>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Clock className="w-4 h-4 text-sage-600 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>
                        {isLanguageHindi ? event.timeHi : event.timeEn}
                      </span>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-sage-600 shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="text-xs leading-relaxed">
                        {isLanguageHindi ? event.venueHi : event.venueEn}
                      </span>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Shirt className="w-4 h-4 text-gold-700 shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="text-xs italic text-ink-700">
                        {isLanguageHindi ? event.dressCodeHi : event.dressCodeEn}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons: Direct Google Calendar + Secondary .ics & Map */}
                <div className="mt-6 pt-4 border-t border-ivory-300 flex items-center gap-2">
                  <a
                    href={getGoogleCalendarUrl(event)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 px-3 rounded-xl border border-sage-200 bg-sage-50 hover:bg-sage-100 text-sage-700 text-xs font-cinzel font-semibold tracking-wider uppercase transition-colors flex items-center justify-center gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-600"
                  >
                    <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isLanguageHindi ? "गूगल कैलेंडर में जोड़ें" : "Add to Calendar"}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleDownloadIcs(event)}
                    aria-label={isLanguageHindi ? `${event.nameHi} की .ics फ़ाइल डाउनलोड करें` : `Download .ics calendar file for ${event.nameEn}`}
                    title={isLanguageHindi ? ".ics फ़ाइल डाउनलोड करें (Apple/Outlook)" : "Download .ics (Apple / Outlook)"}
                    className="p-2.5 rounded-xl border border-ivory-300 hover:border-sage-500 text-ink-700 hover:text-sage-700 transition-colors flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-600"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <a
                    href={weddingConfig.venue.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={isLanguageHindi ? `${event.nameHi} का स्थान मानचित्र पर देखें` : `View ${event.nameEn} venue on Google Maps`}
                    className="p-2.5 rounded-xl border border-ivory-300 hover:border-sage-500 text-ink-700 hover:text-sage-700 transition-colors flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-600"
                    title={isLanguageHindi ? "मानचित्र देखें" : "View Venue Map"}
                  >
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

export default function CountdownSection({ isLanguageHindi }) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const targetDate = new Date(`${weddingConfig.wedding.date}T19:30:00+05:30`).getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  const timeUnits = [
    { labelEn: "Days", labelHi: "दिन", value: timeLeft.days },
    { labelEn: "Hours", labelHi: "घंटे", value: timeLeft.hours },
    { labelEn: "Minutes", labelHi: "मिनट", value: timeLeft.minutes },
    { labelEn: "Seconds", labelHi: "सेकंड", value: timeLeft.seconds },
  ];

  return (
    <section className="relative py-20 px-5 bg-ivory-100">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-10"
        >
          <span className="font-cinzel text-xs tracking-[0.22em] uppercase text-sage-600 block mb-2">
            {isLanguageHindi ? "शुभ मुहूर्त की प्रतीक्षा" : "The Countdown"}
          </span>
          <h2 className="font-playfair text-3xl sm:text-4xl font-semibold text-ink-900">
            {isLanguageHindi ? "उत्सव का शुभारंभ" : "The Celebration Begins In"}
          </h2>
          <p className="font-cormorant italic text-ink-700 text-lg mt-2">
            {isLanguageHindi ? weddingConfig.wedding.muhuratTimeHi : weddingConfig.wedding.muhuratTimeEn}
          </p>
        </motion.div>

        {/* 4 Minimalist Ivory Countdown Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-3xl mx-auto">
          {timeUnits.map((unit, index) => (
            <motion.div
              key={unit.labelEn}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="editorial-card rounded-2xl p-1.5 bg-ivory-50 hover:border-gold-500/60 transition-colors"
            >
              <div className="rounded-xl border border-gold-300/35 py-6 px-3 flex flex-col items-center justify-center bg-gradient-to-b from-ivory-50 to-ivory-100/70">
                <span className="font-playfair text-4xl sm:text-5xl font-semibold text-ink-900 tabular-nums">
                  {String(unit.value).padStart(2, '0')}
                </span>
                <span className="w-6 h-[1px] bg-gold-300 my-2.5" aria-hidden="true" />
                <span className="font-cinzel text-[11px] sm:text-xs text-sage-600 tracking-[0.2em] uppercase">
                  {isLanguageHindi ? unit.labelHi : unit.labelEn}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-sage-50 border border-sage-200 text-sage-700 text-xs sm:text-sm font-cinzel tracking-widest uppercase">
          <Calendar className="w-4 h-4 text-gold-700" aria-hidden="true" />
          <span>{isLanguageHindi ? weddingConfig.wedding.displayDateHi : weddingConfig.wedding.displayDateEn}</span>
        </div>
      </div>
    </section>
  );
}

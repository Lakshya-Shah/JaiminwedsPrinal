import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, X, ChevronLeft, ChevronRight, Camera } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

export default function CoupleStory({ isLanguageHindi }) {
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(null);
  const closeButtonRef = useRef(null);
  const lastFocusedTriggerRef = useRef(null);

  const openLightbox = (index, triggerEl) => {
    lastFocusedTriggerRef.current = triggerEl || document.activeElement;
    setSelectedPhotoIndex(index);
  };

  const closeLightbox = () => {
    setSelectedPhotoIndex(null);
    if (lastFocusedTriggerRef.current && typeof lastFocusedTriggerRef.current.focus === 'function') {
      requestAnimationFrame(() => lastFocusedTriggerRef.current.focus());
    }
  };

  const prevPhoto = (e) => {
    if (e) e.stopPropagation();
    setSelectedPhotoIndex((prev) =>
      prev === 0 ? weddingConfig.assets.couplePhotos.length - 1 : prev - 1
    );
  };

  const nextPhoto = (e) => {
    if (e) e.stopPropagation();
    setSelectedPhotoIndex((prev) =>
      (prev + 1) % weddingConfig.assets.couplePhotos.length
    );
  };

  // Focus close button on open & support Escape / Arrow keys
  useEffect(() => {
    if (selectedPhotoIndex === null) return;
    requestAnimationFrame(() => closeButtonRef.current?.focus());

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevPhoto();
      if (e.key === 'ArrowRight') nextPhoto();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPhotoIndex]);

  return (
    <section id="story" className="relative py-20 sm:py-24 px-5 bg-ivory-100">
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
            {isLanguageHindi ? "॥ हमारी प्रेम गाथा ॥" : "Our Story"}
          </span>
          <h2 className="font-playfair text-3xl sm:text-5xl font-semibold text-ink-900 tracking-tight">
            {isLanguageHindi ? "हमसफ़र की कहानी" : "Two Hearts, One Journey"}
          </h2>
          <div className="w-16 h-[1px] bg-gold-500/60 mx-auto mt-4" />
        </motion.div>

        {/* Bride & Groom Profiles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {/* Groom Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="editorial-card rounded-2xl p-8 bg-ivory-50 flex flex-col items-center text-center"
          >
            <div className="w-14 h-14 rounded-full border border-gold-300 flex items-center justify-center bg-ivory-100 mb-4">
              <span className="font-cinzel font-semibold text-gold-700 text-lg">
                {weddingConfig.couple.groom.firstName.charAt(0)}
              </span>
            </div>
            <span className="font-cinzel text-xs text-sage-600 tracking-[0.22em] uppercase mb-1">
              {isLanguageHindi ? weddingConfig.couple.groom.roleHi : weddingConfig.couple.groom.roleEn}
            </span>
            <h3 className="font-playfair text-3xl font-semibold text-ink-900">
              {weddingConfig.couple.groom.fullName}
            </h3>
            <p className="font-cormorant text-base text-ink-500 mt-1">
              {isLanguageHindi ? weddingConfig.couple.groom.parentsHi : weddingConfig.couple.groom.parents}
            </p>
            <div className="w-10 h-[1px] bg-gold-300 my-4" />
            <p className="font-cormorant italic text-lg text-ink-700 leading-relaxed max-w-sm">
              "{isLanguageHindi ? weddingConfig.couple.groom.bioHi : weddingConfig.couple.groom.bio}"
            </p>
          </motion.div>

          {/* Bride Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="editorial-card rounded-2xl p-8 bg-ivory-50 flex flex-col items-center text-center"
          >
            <div className="w-14 h-14 rounded-full border border-gold-300 flex items-center justify-center bg-ivory-100 mb-4">
              <span className="font-cinzel font-semibold text-gold-700 text-lg">
                {weddingConfig.couple.bride.firstName.charAt(0)}
              </span>
            </div>
            <span className="font-cinzel text-xs text-sage-600 tracking-[0.22em] uppercase mb-1">
              {isLanguageHindi ? weddingConfig.couple.bride.roleHi : weddingConfig.couple.bride.roleEn}
            </span>
            <h3 className="font-playfair text-3xl font-semibold text-ink-900">
              {weddingConfig.couple.bride.fullName}
            </h3>
            <p className="font-cormorant text-base text-ink-500 mt-1">
              {isLanguageHindi ? weddingConfig.couple.bride.parentsHi : weddingConfig.couple.bride.parents}
            </p>
            <div className="w-10 h-[1px] bg-gold-300 my-4" />
            <p className="font-cormorant italic text-lg text-ink-700 leading-relaxed max-w-sm">
              "{isLanguageHindi ? weddingConfig.couple.bride.bioHi : weddingConfig.couple.bride.bio}"
            </p>
          </motion.div>
        </div>

        {/* Story Milestones Timeline */}
        <div className="relative max-w-3xl mx-auto mb-20">
          <div className="absolute top-0 bottom-0 left-1/2 -ml-[1px] w-[1px] bg-gold-300 hidden md:block" aria-hidden="true" />

          <div className="space-y-10">
            {weddingConfig.loveStory.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row items-center ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                } gap-6 md:gap-12`}
              >
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-ivory-50 border border-gold-500 items-center justify-center z-10">
                  <Heart className="w-3.5 h-3.5 text-crimson-700 fill-crimson-700" aria-hidden="true" />
                </div>

                <div className="editorial-card w-full md:w-1/2 p-6 rounded-2xl bg-ivory-50">
                  <span className="font-cinzel text-xs font-semibold text-sage-600 tracking-[0.18em] uppercase block mb-1">
                    {isLanguageHindi ? milestone.yearHi : milestone.year}
                  </span>
                  <h4 className="font-playfair text-xl font-semibold text-ink-900 mb-2">
                    {isLanguageHindi ? milestone.titleHi : milestone.titleEn}
                  </h4>
                  <p className="font-cormorant text-lg text-ink-700 leading-relaxed">
                    {isLanguageHindi ? milestone.descriptionHi : milestone.descriptionEn}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Portrait Gallery */}
        <div>
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 text-sage-600 text-xs font-cinzel tracking-[0.22em] uppercase mb-1">
              <Camera className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isLanguageHindi ? "यादों के सुनहरे पल" : "Treasured Moments"}</span>
            </div>
            <h3 className="font-playfair text-2xl sm:text-3xl text-ink-900 font-semibold">
              {isLanguageHindi ? "चित्र दीर्घा" : "Portrait Gallery"}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {weddingConfig.assets.couplePhotos.map((photo, index) => (
              <motion.button
                key={photo.url}
                type="button"
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                onClick={(e) => openLightbox(index, e.currentTarget)}
                aria-label={isLanguageHindi ? `${photo.captionHi} — बड़ा चित्र देखें` : `View ${photo.captionEn} in lightbox`}
                className="editorial-card group rounded-2xl bg-ivory-50 p-2.5 pb-4 cursor-pointer hover:border-gold-500 hover:-translate-y-1 transition-all duration-300 text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-600 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory-100"
              >
                <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden border border-gold-300/35">
                  <img
                    src={photo.url}
                    alt={isLanguageHindi ? photo.captionHi : photo.captionEn}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <p className="font-cormorant text-sm sm:text-base text-ink-700 italic mt-3 px-1">
                  {isLanguageHindi ? photo.captionHi : photo.captionEn}
                </p>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      <AnimatePresence>
        {selectedPhotoIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={isLanguageHindi ? "चित्र दर्शक" : "Wedding photo viewer"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-ink-900/85 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeLightbox}
              aria-label={isLanguageHindi ? "चित्र बंद करें" : "Close photo viewer"}
              className="absolute top-5 right-5 p-2.5 rounded-full bg-ivory-50/90 hover:bg-ivory-50 text-ink-900 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={prevPhoto}
              aria-label={isLanguageHindi ? "पिछला चित्र" : "Previous photo"}
              className="absolute left-3 sm:left-8 p-2.5 rounded-full bg-ivory-50/90 hover:bg-ivory-50 text-ink-900 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full max-h-[85vh] rounded-2xl overflow-hidden border border-gold-300 shadow-2xl bg-ivory-50"
            >
              <img
                src={weddingConfig.assets.couplePhotos[selectedPhotoIndex].url}
                alt={
                  isLanguageHindi
                    ? weddingConfig.assets.couplePhotos[selectedPhotoIndex].captionHi
                    : weddingConfig.assets.couplePhotos[selectedPhotoIndex].captionEn
                }
                className="max-h-[72vh] w-full object-contain mx-auto bg-ivory-100"
              />
              <div className="p-4 bg-ivory-50 text-center border-t border-ivory-300">
                <p className="font-cormorant text-lg text-ink-900 italic">
                  {isLanguageHindi
                    ? weddingConfig.assets.couplePhotos[selectedPhotoIndex].captionHi
                    : weddingConfig.assets.couplePhotos[selectedPhotoIndex].captionEn
                  }
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={nextPhoto}
              aria-label={isLanguageHindi ? "अगला चित्र" : "Next photo"}
              className="absolute right-3 sm:right-8 p-2.5 rounded-full bg-ivory-50/90 hover:bg-ivory-50 text-ink-900 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

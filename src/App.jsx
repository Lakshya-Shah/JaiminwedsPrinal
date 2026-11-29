import React, { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import OpeningEnvelope from './components/OpeningEnvelope';
import HeroSection from './components/HeroSection';
import FarmanScroll from './components/FarmanScroll';
import CountdownSection from './components/CountdownSection';
import EventsSection from './components/EventsSection';
import CoupleStory from './components/CoupleStory';
import VenueSection from './components/VenueSection';
import RSVPSection from './components/RSVPSection';
import FooterSection from './components/FooterSection';
import AudioPlayer from './components/AudioPlayer';
import ShareBar from './components/ShareBar';

export default function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLanguageHindi, setIsLanguageHindi] = useState(false);
  const [showHeader, setShowHeader] = useState(false);

  // Sync <html lang> attribute with active language
  useEffect(() => {
    document.documentElement.lang = isLanguageHindi ? 'hi' : 'en';
  }, [isLanguageHindi]);

  // Show top navigation header after scrolling past the opening envelope
  useEffect(() => {
    const handleScroll = () => {
      const threshold = window.innerHeight * 0.85;
      setShowHeader(window.scrollY > threshold);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleStartMusic = () => {
    setIsPlaying(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-ivory-100 text-ink-900 selection:bg-sage-200 selection:text-ink-900 relative">
        {/* 1. Scroll-Driven & Tap-to-Open Embossed Ivory Envelope */}
        <OpeningEnvelope
          onStartMusic={handleStartMusic}
          isLanguageHindi={isLanguageHindi}
        />

        {/* Top Navigation & Share Bar (fades in after envelope opens) */}
        <div
          className={`transition-opacity duration-500 ${
            showHeader ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
          aria-hidden={!showHeader}
        >
          <ShareBar
            isLanguageHindi={isLanguageHindi}
            setIsLanguageHindi={setIsLanguageHindi}
          />
        </div>

        {/* 2. Main Editorial Wedding Invitation */}
        <main className="relative z-10 bg-ivory-100">
          <HeroSection isLanguageHindi={isLanguageHindi} />
          <FarmanScroll isLanguageHindi={isLanguageHindi} />
          <CountdownSection isLanguageHindi={isLanguageHindi} />
          <EventsSection isLanguageHindi={isLanguageHindi} />
          <CoupleStory isLanguageHindi={isLanguageHindi} />
          <VenueSection isLanguageHindi={isLanguageHindi} />
          <RSVPSection isLanguageHindi={isLanguageHindi} />
        </main>

        <FooterSection isLanguageHindi={isLanguageHindi} />

        {/* Guest-Controlled Background Music Toggle */}
        <AudioPlayer
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
          isLanguageHindi={isLanguageHindi}
        />
      </div>
    </MotionConfig>
  );
}

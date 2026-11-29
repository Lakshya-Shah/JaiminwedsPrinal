import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, SkipForward } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

export default function AudioPlayer({ isPlaying, setIsPlaying, isLanguageHindi }) {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const audioRef = useRef(null);

  const tracks = [
    { title: "Royal Shehnai & Sitar", titleHi: "शाही शहनाई एवं सितार", src: weddingConfig.audio.defaultTrack },
    { title: "Romantic Palace Instrumental", titleHi: "राजमहल संगीत", src: weddingConfig.audio.secondaryTrack },
  ];

  const currentTrack = tracks[currentTrackIndex];

  useEffect(() => {
    if (!audioRef.current) return;

    if (isPlaying) {
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          setIsPlaying(false);
        });
      }
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying, currentTrackIndex, setIsPlaying]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % tracks.length);
    setIsPlaying(true);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 flex items-center gap-2">
      {/* Deferred audio loading: preload="none" until user initiates playback */}
      <audio
        ref={audioRef}
        src={currentTrack.src}
        loop
        preload="none"
      />

      {isPlaying && (
        <div className="flex items-center gap-2 bg-ivory-50/95 border border-gold-300 px-3 py-1.5 rounded-full backdrop-blur-md shadow-md text-xs text-ink-700">
          <span className="hidden sm:inline font-cormorant text-sm tracking-wide text-ink-900">
            {isLanguageHindi ? currentTrack.titleHi : currentTrack.title}
          </span>
          <button
            type="button"
            onClick={nextTrack}
            aria-label={isLanguageHindi ? "अगला संगीत चलाएं" : "Switch to next music track"}
            title={isLanguageHindi ? "अगला संगीत" : "Next Track"}
            className="hover:text-sage-700 transition-colors p-1 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-600"
          >
            <SkipForward className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={togglePlay}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? (isLanguageHindi ? "संगीत बंद करें" : "Pause background music") : (isLanguageHindi ? "संगीत चलाएं" : "Play background music")}
        className="flex items-center justify-center w-11 h-11 rounded-full bg-ivory-50/95 border border-gold-500/70 text-ink-900 shadow-md hover:border-sage-600 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-600 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory-100"
      >
        {isPlaying ? (
          <Volume2 className="w-4 h-4 text-sage-700" aria-hidden="true" />
        ) : (
          <VolumeX className="w-4 h-4 text-ink-500" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { Copy, Check, MessageCircle, Globe, Menu, X } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

function getInvitationUrl() {
  const url = new URL(window.location.href);
  url.hash = '';
  return url.href;
}

export default function ShareBar({ isLanguageHindi, setIsLanguageHindi }) {
  const [copyStatus, setCopyStatus] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: '#events', labelEn: 'Events', labelHi: 'प्रसंग' },
    { href: '#story', labelEn: 'Our Story', labelHi: 'हमारी कहानी' },
    { href: '#venue', labelEn: 'Venue', labelHi: 'आयोजन स्थल' },
    { href: '#rsvp', labelEn: 'RSVP', labelHi: 'आरएसवीपी' },
  ];

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleEsc = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [mobileMenuOpen]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(getInvitationUrl());
      setCopyStatus('copied');
    } catch {
      setCopyStatus('failed');
    }
    setTimeout(() => setCopyStatus(''), 2500);
  };

  const handleShareWhatsApp = () => {
    const text = isLanguageHindi
      ? `${weddingConfig.sharing.messageHi} ${getInvitationUrl()}`
      : `${weddingConfig.sharing.messageEn} ${getInvitationUrl()}`;
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40 px-4 py-3 bg-ivory-100/92 backdrop-blur-md border-b border-gold-300/45">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-2">
          {/* Left Monogram Crest */}
          <a
            href="#"
            aria-label={isLanguageHindi ? "शीर्ष पर जाएं" : "Back to top"}
            className="flex items-center gap-2.5 group rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-600"
          >
            <div className="w-8 h-8 rounded-full border border-gold-500/60 flex items-center justify-center bg-ivory-50 text-gold-700 font-cinzel font-semibold text-xs">
              {weddingConfig.couple.monogram}
            </div>
            <span className="font-script text-xl sm:text-2xl text-ink-900 hidden sm:inline">
              {weddingConfig.couple.groom.firstName} &amp; {weddingConfig.couple.bride.firstName}
            </span>
          </a>

          {/* Center Quick Nav (Desktop) */}
          <nav aria-label={isLanguageHindi ? "मुख्य नेविगेशन" : "Primary navigation"} className="hidden md:flex items-center gap-6 font-cinzel text-xs text-ink-700 tracking-widest uppercase">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-sage-700 transition-colors rounded px-1.5 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-600"
              >
                {isLanguageHindi ? item.labelHi : item.labelEn}
              </a>
            ))}
          </nav>

          {/* Right Actions: Language Switcher, Share & Mobile Menu Button */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setIsLanguageHindi(!isLanguageHindi)}
              aria-pressed={isLanguageHindi}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full border border-ivory-300 bg-ivory-50 text-ink-700 hover:border-sage-500 text-xs font-cinzel tracking-wider uppercase transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-600"
              aria-label={isLanguageHindi ? "Switch language to English" : "भाषा हिन्दी में बदलें"}
            >
              <Globe className="w-3.5 h-3.5 text-sage-600" aria-hidden="true" />
              <span>{isLanguageHindi ? "English" : "हिन्दी"}</span>
            </button>

            <button
              type="button"
              onClick={handleCopyLink}
              className="p-2 rounded-full border border-ivory-300 bg-ivory-50 text-ink-700 hover:border-sage-500 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-600"
              aria-label={isLanguageHindi ? "निमंत्रण लिंक कॉपी करें" : "Copy invitation link"}
              title={isLanguageHindi ? "लिंक कॉपी करें" : "Copy Invitation Link"}
            >
              {copyStatus === 'copied' ? <Check className="w-4 h-4 text-sage-600" aria-hidden="true" /> : <Copy className="w-4 h-4" aria-hidden="true" />}
            </button>

            <button
              type="button"
              onClick={handleShareWhatsApp}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full bg-sage-600 hover:bg-sage-700 text-ivory-50 text-xs font-cinzel tracking-wider uppercase transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-600"
              aria-label={isLanguageHindi ? "व्हाट्सएप पर साझा करें" : "Share invitation on WhatsApp"}
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{isLanguageHindi ? "साझा करें" : "Share"}</span>
            </button>

            {/* Mobile Hamburger Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? (isLanguageHindi ? "मेनू बंद करें" : "Close navigation menu") : (isLanguageHindi ? "मेनू खोलें" : "Open navigation menu")}
              className="md:hidden p-2 rounded-full border border-ivory-300 bg-ivory-50 text-ink-900 hover:border-sage-500 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-600"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" aria-hidden="true" /> : <Menu className="w-4 h-4" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Compact Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label={isLanguageHindi ? "मोबाइल नेविगेशन" : "Mobile navigation"}
            className="md:hidden mt-3 pt-3 pb-2 border-t border-ivory-300 flex flex-col gap-1 font-cinzel text-xs text-ink-900 tracking-widest uppercase"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-xl hover:bg-sage-50 hover:text-sage-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-600"
              >
                {isLanguageHindi ? item.labelHi : item.labelEn}
              </a>
            ))}
          </nav>
        )}
      </header>

      {/* Copy Link Toast Notification */}
      {copyStatus && (
        <div role="status" aria-live="polite" className="fixed top-16 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-sage-700 text-ivory-50 text-xs font-sans tracking-wide shadow-lg">
          {copyStatus === 'copied'
            ? (isLanguageHindi ? "लिंक कॉपी हो गया!" : "Invitation link copied to clipboard!")
            : (isLanguageHindi ? "लिंक कॉपी नहीं हो सका।" : "Couldn’t copy the invitation link.")}
        </div>
      )}
    </>
  );
}

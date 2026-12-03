import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { MotionConfig, useInView } from 'framer-motion';
import { ArrowDown, ArrowLeft, ArrowRight, Flower2, Heart, MailOpen, X } from 'lucide-react';
import AudioPlayer from './components/AudioPlayer';
import CountdownSection from './components/CountdownSection';
import EventsSection from './components/EventsSection';
import RSVPSection from './components/RSVPSection';
import ShareBar from './components/ShareBar';
import VenueSection from './components/VenueSection';
import { weddingConfig as config } from './config/weddingConfig';
import './styles/invitation.css';

const { couple, wedding, assets, loveStory } = config;

function FloralMark({ className = '' }) {
  return <Flower2 className={className} strokeWidth={1.1} aria-hidden="true" />;
}

function Cover({ opened, onOpen }) {
  return (
    <div className={`invite-cover ${opened ? 'invite-cover--open' : ''}`} inert={opened} aria-hidden={opened}>
      <div className="cover-door cover-door--left" aria-hidden="true" />
      <div className="cover-door cover-door--right" aria-hidden="true" />
      <div className="cover-copy">
        <p className="invite-kicker" lang="hi">{wedding.auspiciousMantraHi}</p>
        <div className="cover-seal" aria-hidden="true">{couple.monogram}</div>
        <p className="invite-kicker">The Wedding Invitation</p>
        <p className="cover-names">{couple.groom.firstName} <em>&amp;</em> {couple.bride.firstName}</p>
        <div className="invite-flourish" aria-hidden="true"><FloralMark /></div>
        <p className="cover-message">Together with our families, we invite you to celebrate our wedding.</p>
        <button className="invite-button" onClick={onOpen}>
          <MailOpen size={17} aria-hidden="true" /> Open Invitation
        </button>
      </div>
    </div>
  );
}

function FamilySection({ hi }) {
  const scroll = useRef(null);
  const unfurled = useInView(scroll, { once: true, amount: 0.35 });

  return (
    <section id="invitation-letter" className="invite-section family-section">
      <div className="family-scroll" ref={scroll} data-unfurled={unfurled}>
        <div className="family-paper">
          <FloralMark className="section-flower" />
          <h2>{hi ? 'परिवार के आशीर्वाद से' : 'With our families’ blessings'}</h2>
          <div className="family-pair">
            {[couple.groom, couple.bride].map((person) => (
              <div key={person.fullName}>
                <p className="invite-kicker">{hi ? person.roleHi : person.roleEn}</p>
                <h3>{person.fullName}</h3>
                <p>{hi ? person.parentsHi : person.parents}</p>
              </div>
            ))}
          </div>
        </div>
        <span className="family-roller family-roller--top" aria-hidden="true" />
        <span className="family-roller family-roller--bottom" aria-hidden="true" />
      </div>
    </section>
  );
}

function StorySection({ hi }) {
  const photos = assets.couplePhotos;
  const dialog = useRef(null);
  const rail = useRef(null);
  const drag = useRef(null);
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const selected = photos[index];
  const caption = (photo) => hi ? photo.captionHi : photo.captionEn;

  function stepPhoto(direction) {
    setIndex((current) => (current + direction + photos.length) % photos.length);
  }

  function updateProgress() {
    const { scrollLeft, scrollWidth, clientWidth } = rail.current;
    const distance = scrollWidth - clientWidth;
    setProgress(distance > 0 ? Math.min(1, Math.max(0, scrollLeft / distance)) : 0);
  }

  function scrollPhotos(direction) {
    const track = rail.current.firstElementChild;
    const gap = parseFloat(getComputedStyle(track).columnGap);
    const cardWidth = track.firstElementChild.offsetWidth;
    rail.current.scrollBy({
      left: direction * (cardWidth + gap),
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  }

  function startDrag(event) {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    drag.current = { pointerId: event.pointerId, x: event.clientX, scrollLeft: rail.current.scrollLeft };
  }

  function moveDrag(event) {
    const start = drag.current;
    if (!start || start.pointerId !== event.pointerId || !(event.buttons & 1)) return;
    const distance = event.clientX - start.x;
    const scroller = rail.current;
    if (!scroller.hasPointerCapture(event.pointerId)) {
      if (Math.abs(distance) < 7) return;
      scroller.setPointerCapture(event.pointerId);
      scroller.dataset.dragging = 'true';
    }
    scroller.scrollLeft = start.scrollLeft - distance;
  }

  function finishDrag() {
    drag.current = null;
    delete rail.current.dataset.dragging;
  }

  function leaveRail(event) {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) finishDrag();
  }

  return (
    <section id="story" className="invite-section story-section">
      <div className="invite-heading">
        <FloralMark className="section-flower" />
        <h2>{hi ? 'हमारी कहानी' : 'Our story in pictures'}</h2>
      </div>
      <div
        className="story-rail"
        id="story-gallery"
        ref={rail}
        onScroll={updateProgress}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={finishDrag}
        onPointerLeave={leaveRail}
        onPointerCancel={finishDrag}
        onLostPointerCapture={finishDrag}
      >
        <ul className="story-line">
          {photos.map((photo, position) => (
            <li key={photo.url} className="story-hanging-photo">
              <span className="story-clasp" aria-hidden="true" />
              <button className="story-photo" onClick={() => { setIndex(position); dialog.current.showModal(); }}>
                <img src={photo.url} alt="" loading="lazy" width="440" height="330" draggable={false} />
                <span>{caption(photo)}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="story-controls">
        <button className="invite-icon" aria-controls="story-gallery" aria-label={hi ? 'पिछली तस्वीरें' : 'Scroll to previous photos'} onClick={() => scrollPhotos(-1)}><ArrowLeft size={18} /></button>
        <div className="story-navigation">
          <div className="story-progress" aria-hidden="true" style={{ '--gallery-progress': progress }}>
            <span />
          </div>
          <p>{hi ? 'और तस्वीरों के लिए स्वाइप करें' : 'Slide to see more photos'}</p>
        </div>
        <button className="invite-icon" aria-controls="story-gallery" aria-label={hi ? 'अगली तस्वीरें' : 'Scroll to next photos'} onClick={() => scrollPhotos(1)}><ArrowRight size={18} /></button>
      </div>
      <div className="story-notes">
        {loveStory.map((item) => (
          <details key={item.year}>
            <summary>{hi ? item.titleHi : item.titleEn}</summary>
            <p>{hi ? item.descriptionHi : item.descriptionEn}</p>
          </details>
        ))}
      </div>
      <dialog className="photo-dialog" ref={dialog} aria-label={hi ? 'शादी की तस्वीरें' : 'Wedding photos'} onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') stepPhoto(-1);
        if (event.key === 'ArrowRight') stepPhoto(1);
      }}>
        <div className="photo-dialog-bar">
          <button className="invite-icon" aria-label={hi ? 'बंद करें' : 'Close photo'} onClick={() => dialog.current.close()}><X size={20} /></button>
        </div>
        <img src={selected.url} alt={caption(selected)} />
        <div className="photo-dialog-bar photo-dialog-controls">
          <button className="invite-icon" aria-label={hi ? 'पिछली तस्वीर' : 'Previous photo'} onClick={() => stepPhoto(-1)}><ArrowLeft size={18} /></button>
          <p aria-live="polite">{caption(selected)} <span>{index + 1} / {photos.length}</span></p>
          <button className="invite-icon" aria-label={hi ? 'अगली तस्वीर' : 'Next photo'} onClick={() => stepPhoto(1)}><ArrowRight size={18} /></button>
        </div>
      </dialog>
    </section>
  );
}

function DateSection({ hi }) {
  const [revealed, setRevealed] = useState(false);
  const dateHeading = useRef(null);
  const parts = new Intl.DateTimeFormat(hi ? 'hi-IN' : 'en-IN', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata',
  }).formatToParts(new Date(wedding.date));

  useEffect(() => {
    if (revealed) dateHeading.current?.focus({ preventScroll: true });
  }, [revealed]);

  return (
    <section className="invite-section date-section">
      <div className="date-paper">
        <FloralMark className="section-flower" />
        <h2 tabIndex={revealed ? -1 : undefined} ref={dateHeading}>{hi ? 'शादी की तारीख' : 'Save the date'}</h2>
        <div className="date-parts" role="group" aria-label={revealed ? (hi ? wedding.displayDateHi : wedding.displayDateEn) : undefined}>
          {Object.entries(hi ? { day: 'दिन', month: 'महीना', year: 'वर्ष' } : { day: 'Day', month: 'Month', year: 'Year' }).map(([type, label], position) => (
            <div className="date-tile" key={type} style={{ '--reveal-delay': `${position * 130}ms` }}>
              <span>{label}</span>
              <strong key={String(revealed)} className={revealed ? 'date-tile-value' : undefined} aria-hidden="true">
                {revealed ? parts.find((part) => part.type === type)?.value : '—'}
              </strong>
            </div>
          ))}
        </div>
        {revealed ? (
          <div className="date-actions">
            <p>{hi ? wedding.muhuratTimeHi : wedding.muhuratTimeEn}</p>
            <a className="invite-button" href="#events">{hi ? 'समारोह देखें' : 'See the ceremonies'} <ArrowDown size={16} aria-hidden="true" /></a>
          </div>
        ) : (
          <div className="date-actions">
            <button className="invite-button" onClick={() => setRevealed(true)}>{hi ? 'तारीख देखें' : 'Reveal the date'}</button>
          </div>
        )}
      </div>
      {revealed && <CountdownSection isLanguageHindi={hi} />}
    </section>
  );
}

export default function App() {
  const [opened, setOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hi, setHi] = useState(false);
  const [showHeader, setShowHeader] = useState(false);
  const heroTitle = useRef(null);

  useEffect(() => {
    document.documentElement.lang = hi ? 'hi' : 'en';
  }, [hi]);

  useLayoutEffect(() => {
    const url = new URL(window.location.href);
    if (url.hash) {
      url.hash = '';
      window.history.replaceState(window.history.state, '', url);
    }
    const previousRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    window.scrollTo({ top: 0, behavior: 'instant' });
    return () => { window.history.scrollRestoration = previousRestoration; };
  }, []);

  useLayoutEffect(() => {
    if (!opened) {
      document.body.classList.add('invite-closed');
      return () => document.body.classList.remove('invite-closed');
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    heroTitle.current?.focus({ preventScroll: true });
    const trackScroll = () => setShowHeader(window.scrollY > window.innerHeight * 0.75);
    trackScroll();
    window.addEventListener('scroll', trackScroll, { passive: true });
    return () => window.removeEventListener('scroll', trackScroll);
  }, [opened]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="wedding-site">
        <Cover opened={opened} onOpen={() => { setOpened(true); setIsPlaying(true); }} />
        <div inert={!opened} aria-hidden={!opened}>
          {showHeader && <ShareBar isLanguageHindi={hi} setIsLanguageHindi={setHi} />}
          <main>
            <section className={`invite-hero ${opened ? 'invite-hero--open' : ''}`}>
              <div className="hero-garden" aria-hidden="true" />
              <div className="hero-light" aria-hidden="true" />
              <div className="hero-copy">
                <p className="invite-kicker">{hi ? 'विवाह का आमंत्रण' : 'The wedding of'}</p>
                <h1 ref={heroTitle} tabIndex={-1}>{couple.groom.firstName} <em>&amp;</em> {couple.bride.firstName}</h1>
                <div className="invite-flourish" aria-hidden="true"><FloralMark /></div>
                <p className="hero-location">{hi ? config.venue.cityHi : config.venue.city}</p>
              </div>
              <a className="hero-scroll" href="#invitation-letter">{hi ? 'आमंत्रण पढ़ें' : 'Read the invitation'} <ArrowDown size={18} aria-hidden="true" /></a>
            </section>
            <FamilySection hi={hi} />
            <StorySection hi={hi} />
            <DateSection hi={hi} />
            <EventsSection isLanguageHindi={hi} />
            <VenueSection isLanguageHindi={hi} />
            <RSVPSection isLanguageHindi={hi} />
          </main>
          <footer className="invite-footer">
            <Heart size={24} strokeWidth={1.1} aria-hidden="true" />
            <h2>{hi ? 'प्यार सहित' : 'With love'}</h2>
            <p>{couple.groom.firstName} &amp; {couple.bride.firstName}</p>
            <div className="invite-flourish" aria-hidden="true"><FloralMark /></div>
            <p>{couple.hashtag}</p>
            <a href="#">{hi ? 'ऊपर जाएँ' : 'Back to top'}</a>
          </footer>
          <AudioPlayer isPlaying={isPlaying} setIsPlaying={setIsPlaying} isLanguageHindi={hi} />
        </div>
      </div>
    </MotionConfig>
  );
}

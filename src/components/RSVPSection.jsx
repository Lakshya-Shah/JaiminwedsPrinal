import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Send, MessageSquare, User, Phone, ExternalLink } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

export default function RSVPSection({ isLanguageHindi }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    guestCount: '2',
    attending: 'yes',
    selectedEvents: weddingConfig.events.map((e) => e.id),
    dietary: 'veg',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [whatsappUrl, setWhatsappUrl] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleEventToggle = (eventId) => {
    setFormData((prev) => {
      const exists = prev.selectedEvents.includes(eventId);
      return {
        ...prev,
        selectedEvents: exists
          ? prev.selectedEvents.filter((id) => id !== eventId)
          : [...prev.selectedEvents, eventId],
      };
    });
  };

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) {
      errs.name = isLanguageHindi ? "कृपया अपना नाम दर्ज करें" : "Please enter your name";
    }
    if (!formData.phone.trim()) {
      errs.phone = isLanguageHindi ? "कृपया अपना फ़ोन नंबर दर्ज करें" : "Please enter your contact number";
    } else if (!/^[0-9+\s-]{8,15}$/.test(formData.phone.trim())) {
      errs.phone = isLanguageHindi ? "कृपया वैध फ़ोन नंबर दर्ज करें" : "Please enter a valid phone number";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    // Do not persist guest PII in browser storage; prepare prefilled WhatsApp message directly
    const attendingText = formData.attending === 'yes' ? 'Joyfully Attending' : 'Regretfully Unable to Attend';
    const eventsAttending = formData.selectedEvents
      .map((id) => weddingConfig.events.find((ev) => ev.id === id)?.nameEn)
      .filter(Boolean)
      .join(', ');

    const waText = encodeURIComponent(
      `*WEDDING RSVP - ${weddingConfig.couple.groom.firstName} & ${weddingConfig.couple.bride.firstName}*\n\n` +
      `*Guest Name:* ${formData.name}\n` +
      `*Contact:* ${formData.phone}\n` +
      `*Status:* ${attendingText}\n` +
      `*Number of Guests:* ${formData.attending === 'yes' ? formData.guestCount : '0'}\n` +
      `*Events Attending:* ${formData.attending === 'yes' ? (eventsAttending || 'None selected') : 'N/A'}\n` +
      `*Dietary Preference:* ${formData.attending === 'yes' ? formData.dietary : 'N/A'}\n` +
      `*Message:* ${formData.message || 'Warmest wishes!'}\n\n` +
      `Sent via Wedding Invitation Website`
    );

    const waUrl = `https://wa.me/${weddingConfig.rsvp.whatsappNumber}?text=${waText}`;
    setWhatsappUrl(waUrl);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="rsvp" className="relative py-20 sm:py-24 px-5 bg-ivory-100">
      <div className="max-w-3xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="font-cinzel text-xs tracking-[0.22em] uppercase text-sage-600 block mb-2">
            {isLanguageHindi ? "॥ सादर आमंत्रण स्वीकारें ॥" : "Répondez S'il Vous Plaît"}
          </span>
          <h2 className="font-playfair text-3xl sm:text-5xl font-semibold text-ink-900 tracking-tight">
            {isLanguageHindi ? "उपस्थिति की पुष्टि (RSVP)" : "RSVP"}
          </h2>
          <div className="w-16 h-[1px] bg-gold-500/60 mx-auto mt-4" />
          <p className="font-cormorant italic text-ink-700 text-lg mt-3">
            {isLanguageHindi ? weddingConfig.rsvp.deadlineHi : weddingConfig.rsvp.deadlineEn}
          </p>
        </motion.div>

        {/* RSVP Card Container */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="editorial-card rounded-2xl p-6 sm:p-10 bg-ivory-50"
        >
          {whatsappUrl ? (
            /* Clear WhatsApp Handoff Step (Never implies reply was received before sending) */
            <div className="text-center py-8 space-y-5">
              <div className="w-14 h-14 mx-auto rounded-full bg-sage-50 border border-sage-200 flex items-center justify-center text-sage-700">
                <Send className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-playfair text-2xl sm:text-3xl font-semibold text-ink-900">
                {isLanguageHindi ? "व्हाट्सएप संदेश तैयार है" : "Complete Your RSVP in WhatsApp"}
              </h3>
              <p className="font-cormorant text-lg text-ink-700 max-w-md mx-auto leading-relaxed">
                {isLanguageHindi
                  ? "आपका RSVP विवरण व्हाट्सएप संदेश में तैयार है। कृपया अपनी उपस्थिति दर्ज करने के लिए व्हाट्सएप में 'Send' दबाएं। यह वेबसाइट आपका व्यक्तिगत विवरण सहेजती नहीं है।"
                  : "Your RSVP details have been prepared as a WhatsApp message. Please tap Send in WhatsApp to complete your RSVP — no personal details are stored on this page."
                }
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-sage-600 hover:bg-sage-700 text-ivory-50 font-cinzel text-xs font-semibold tracking-widest uppercase transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-600"
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isLanguageHindi ? "व्हाट्सएप खोलें और भेजें" : "Open WhatsApp to Send"}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => setWhatsappUrl('')}
                  className="px-6 py-3 rounded-full border border-ivory-300 hover:border-sage-500 text-ink-700 font-cinzel text-xs tracking-wider uppercase transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-600"
                >
                  {isLanguageHindi ? "विवरण संपादित करें" : "Edit Details"}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              {/* Attendance Toggle */}
              <div>
                <span id="attendance-label" className="block font-cinzel text-xs text-sage-700 tracking-widest uppercase mb-2">
                  {isLanguageHindi ? "आपकी उपस्थिति" : "Will You Be Attending?"}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup" aria-labelledby="attendance-label">
                  <button
                    type="button"
                    role="radio"
                    aria-checked={formData.attending === 'yes'}
                    onClick={() => setFormData((p) => ({ ...p, attending: 'yes' }))}
                    className={`py-3 px-4 rounded-xl border text-xs sm:text-sm font-cinzel tracking-wider uppercase transition-colors flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-600 ${
                      formData.attending === 'yes'
                        ? 'bg-sage-600 border-sage-600 text-ivory-50'
                        : 'bg-ivory-100 border-ivory-300 text-ink-700 hover:border-sage-500'
                    }`}
                  >
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>{isLanguageHindi ? "सहर्ष स्वीकार" : "Joyfully Accept"}</span>
                  </button>

                  <button
                    type="button"
                    role="radio"
                    aria-checked={formData.attending === 'no'}
                    onClick={() => setFormData((p) => ({ ...p, attending: 'no' }))}
                    className={`py-3 px-4 rounded-xl border text-xs sm:text-sm font-cinzel tracking-wider uppercase transition-colors flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-600 ${
                      formData.attending === 'no'
                        ? 'bg-crimson-700 border-crimson-700 text-ivory-50'
                        : 'bg-ivory-100 border-ivory-300 text-ink-700 hover:border-sage-500'
                    }`}
                  >
                    <span>{isLanguageHindi ? "असमर्थता खेद सहित" : "Regretfully Decline"}</span>
                  </button>
                </div>
              </div>

              {/* Guest Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="rsvp-name" className="block font-cinzel text-xs text-sage-700 tracking-widest uppercase mb-1.5">
                    {isLanguageHindi ? "अतिथि का नाम *" : "Your Full Name *"}
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-500" aria-hidden="true" />
                    <input
                      id="rsvp-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'rsvp-name-error' : undefined}
                      placeholder={isLanguageHindi ? "उदा. राजेश कुमार" : "e.g. Rahul Verma"}
                      className={`w-full pl-10 pr-4 py-3 rounded-xl bg-ivory-100 border ${
                        errors.name ? 'border-crimson-700' : 'border-ivory-300'
                      } text-ink-900 placeholder-ink-500/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-600 focus:border-sage-600 text-sm transition-colors`}
                    />
                  </div>
                  {errors.name && <p id="rsvp-name-error" role="alert" className="text-crimson-700 text-xs mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="rsvp-phone" className="block font-cinzel text-xs text-sage-700 tracking-widest uppercase mb-1.5">
                    {isLanguageHindi ? "व्हाट्सएप / फ़ोन नंबर *" : "WhatsApp / Phone *"}
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-500" aria-hidden="true" />
                    <input
                      id="rsvp-phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'rsvp-phone-error' : undefined}
                      placeholder="+91 98765 43210"
                      className={`w-full pl-10 pr-4 py-3 rounded-xl bg-ivory-100 border ${
                        errors.phone ? 'border-crimson-700' : 'border-ivory-300'
                      } text-ink-900 placeholder-ink-500/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-600 focus:border-sage-600 text-sm transition-colors`}
                    />
                  </div>
                  {errors.phone && <p id="rsvp-phone-error" role="alert" className="text-crimson-700 text-xs mt-1">{errors.phone}</p>}
                </div>
              </div>

              {formData.attending === 'yes' && (
                <>
                  {/* Number of Guests */}
                  <div>
                    <span className="block font-cinzel text-xs text-sage-700 tracking-widest uppercase mb-1.5">
                      {isLanguageHindi ? "उपस्थित सदस्यों की संख्या" : "Total Number of Guests Attending"}
                    </span>
                    <div className="flex gap-2.5">
                      {['1', '2', '3', '4', '5+'].map((count) => (
                        <button
                          key={count}
                          type="button"
                          aria-pressed={formData.guestCount === count}
                          onClick={() => setFormData((p) => ({ ...p, guestCount: count }))}
                          className={`flex-1 py-2.5 rounded-xl border text-sm font-cinzel font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-600 ${
                            formData.guestCount === count
                              ? 'bg-sage-600 text-ivory-50 border-sage-600'
                              : 'bg-ivory-100 border-ivory-300 text-ink-700 hover:border-sage-500'
                          }`}
                        >
                          {count}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Events Multi-Select (Semantic Native Checkboxes) */}
                  <fieldset>
                    <legend className="block font-cinzel text-xs text-sage-700 tracking-widest uppercase mb-2">
                      {isLanguageHindi ? "किन प्रसंगों में पधारेंगे?" : "Which Celebrations Will You Attend?"}
                    </legend>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {weddingConfig.events.map((ev) => {
                        const isChecked = formData.selectedEvents.includes(ev.id);
                        return (
                          <label
                            key={ev.id}
                            className={`p-3 rounded-xl border cursor-pointer flex items-center justify-between text-xs sm:text-sm transition-colors focus-within:ring-2 focus-within:ring-sage-600 ${
                              isChecked
                                ? 'bg-sage-50 border-sage-500 text-ink-900'
                                : 'bg-ivory-100 border-ivory-300 text-ink-700 hover:border-sage-400'
                            }`}
                          >
                            <span className="font-medium pr-2">
                              {isLanguageHindi ? ev.nameHi : ev.nameEn}
                            </span>
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => handleEventToggle(ev.id)}
                              className="w-4 h-4 accent-sage-600 rounded shrink-0"
                            />
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  {/* Dietary Preferences */}
                  <div>
                    <span className="block font-cinzel text-xs text-sage-700 tracking-widest uppercase mb-1.5">
                      {isLanguageHindi ? "भोजन प्राथमिकता" : "Dietary Preference"}
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {weddingConfig.rsvp.dietaryOptions.map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          aria-pressed={formData.dietary === opt.id}
                          onClick={() => setFormData((p) => ({ ...p, dietary: opt.id }))}
                          className={`py-2.5 px-3 rounded-xl border text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-600 ${
                            formData.dietary === opt.id
                              ? 'bg-sage-600 border-sage-600 text-ivory-50'
                              : 'bg-ivory-100 border-ivory-300 text-ink-700 hover:border-sage-500'
                          }`}
                        >
                          {isLanguageHindi ? opt.labelHi : opt.labelEn}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* Message / Blessings */}
              <div>
                <label htmlFor="rsvp-message" className="block font-cinzel text-xs text-sage-700 tracking-widest uppercase mb-1.5">
                  {isLanguageHindi ? "वर-वधु हेतु शुभकामना संदेश (वैकल्पिक)" : "Blessings & Wishes for the Couple (Optional)"}
                </label>
                <div className="relative">
                  <MessageSquare className="absolute left-3.5 top-3.5 w-4 h-4 text-ink-500" aria-hidden="true" />
                  <textarea
                    id="rsvp-message"
                    name="message"
                    rows="3"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder={isLanguageHindi ? "अपना मंगलमय संदेश यहाँ लिखें..." : "Share your blessings and heartfelt wishes..."}
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-ivory-100 border border-ivory-300 text-ink-900 placeholder-ink-500/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-600 focus:border-sage-600 text-sm transition-colors resize-none"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-full bg-sage-600 hover:bg-sage-700 text-ivory-50 font-cinzel font-semibold text-xs sm:text-sm tracking-[0.2em] uppercase transition-colors flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-600 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory-50"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {isLanguageHindi ? "व्हाट्सएप पर RSVP तैयार करें" : "Continue to WhatsApp RSVP"}
                  </span>
                </button>
                <p className="text-center font-cormorant text-sm text-ink-500 italic mt-2.5">
                  {isLanguageHindi
                    ? "पुष्टि पूर्ण करने के लिए कृपया व्हाट्सएप में संदेश भेजें।"
                    : "Opens a pre-filled WhatsApp message — tap Send in WhatsApp to complete your RSVP."
                  }
                </p>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}

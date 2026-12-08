import React from 'react';
import { Calendar, Sparkles } from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';

/**
 * Header component displaying the Bismillah inscription, main theme heading,
 * celebrant's full name, event title, and the Holy Qur'an centerpiece.
 */
function Header() {
  return (
    <header className="hafla-header animate-fade-up">
      {/* Arabic Bismillah Inscription */}
      <div className="bismillah-wrap">
        <p
          className="bismillah-text"
          lang="ar"
          dir="rtl"
          aria-label="Bismillah ir-Rahman ir-Rahim"
        >
          {EVENT_CONFIG.arabicBismillah}
        </p>
        <div className="gold-ornament-divider" aria-hidden="true">
          <span className="divider-line" />
          <span className="divider-diamond" />
          <span className="divider-line" />
        </div>
      </div>

      {/* Main Heading */}
      <p className="main-heading">
        <Sparkles className="heading-icon" size={16} aria-hidden="true" />
        <span>{EVENT_CONFIG.mainHeading}</span>
        <Sparkles className="heading-icon" size={16} aria-hidden="true" />
      </p>

      {/* Celebrant Name */}
      <h1 className="celebrant-name">{EVENT_CONFIG.celebrantName}</h1>

      {/* Event Title & Date Pill */}
      <div className="event-title-group">
        <h2 className="event-title">{EVENT_CONFIG.eventTitle}</h2>
        <div className="event-date-pill">
          <Calendar size={15} className="pill-icon" aria-hidden="true" />
          <span>{EVENT_CONFIG.eventDateDisplay}</span>
        </div>
      </div>

      {/* Open Holy Qur'an on Wooden Stand */}
      <div className="quran-showcase">
        <div className="quran-arch-frame">
          <img
            src="/images/quran.png"
            alt="An open Holy Qur'an resting on a decorative wooden stand"
            className="quran-image"
            loading="eager"
          />
        </div>
      </div>
    </header>
  );
}

export default Header;

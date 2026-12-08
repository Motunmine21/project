import React from 'react';
import { EVENT_CONFIG } from '../config/eventConfig';

/**
 * Footer component featuring the serene mosque architectural illustration
 * and an elegant closing blessing.
 */
function Footer() {
  return (
    <footer className="hafla-footer animate-fade-up delay-2">
      <div className="mosque-banner">
        <img
          src="/images/mosque.png"
          alt="Serene white and champagne-gold mosque illustration under a soft sky"
          className="mosque-image"
          loading="lazy"
        />
      </div>

      <div className="gold-ornament-divider footer-divider" aria-hidden="true">
        <span className="divider-line" />
        <span className="divider-diamond" />
        <span className="divider-line" />
      </div>

      <p className="footer-blessing">
        May the light of the Holy Qur&apos;an forever illuminate his path.
      </p>
      <p className="footer-meta">
        {EVENT_CONFIG.eventTitle} &bull; {EVENT_CONFIG.celebrantName} &bull;{' '}
        {EVENT_CONFIG.eventDateDisplay}
      </p>
    </footer>
  );
}

export default Footer;

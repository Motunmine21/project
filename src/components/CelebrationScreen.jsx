import React from 'react';
import { Heart, Sparkles, Star } from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';

const CELEBRATION_SPARKLES = [
  { id: 1, left: '8%', top: '14%', delay: '0s', size: 12 },
  { id: 2, left: '20%', top: '8%', delay: '0.6s', size: 9 },
  { id: 3, left: '82%', top: '10%', delay: '0.3s', size: 12 },
  { id: 4, left: '91%', top: '20%', delay: '1.1s', size: 10 },
  { id: 5, left: '12%', top: '76%', delay: '0.9s', size: 10 },
  { id: 6, left: '88%', top: '78%', delay: '0.4s', size: 12 },
];

/**
 * CelebrationScreen replaces the countdown timer completely once the target
 * date and time in Africa/Lagos arrives.
 */
function CelebrationScreen() {
  return (
    <section
      className="celebration-section animate-celebration-in"
      aria-label="Hafla Mubarak Celebration"
      role="region"
    >
      {/* Subtle Festive Gold Sparkles */}
      <div className="celebration-sparkles" aria-hidden="true">
        {CELEBRATION_SPARKLES.map((sparkle) => (
          <Star
            key={sparkle.id}
            size={sparkle.size}
            className="celebration-star-particle"
            style={{
              left: sparkle.left,
              top: sparkle.top,
              animationDelay: sparkle.delay,
            }}
          />
        ))}
      </div>

      <div className="celebration-card">
        <div className="celebration-crest" aria-hidden="true">
          <Sparkles size={22} className="crest-icon" />
        </div>

        <p className="celebration-alhamdulillah">ALHAMDULILLAH!</p>
        <p className="celebration-day-here">THE DAY IS HERE!</p>
        <h2 className="celebration-mubarak">HAFLA MUBARAK!</h2>

        <div className="gold-ornament-divider" aria-hidden="true">
          <span className="divider-line" />
          <span className="divider-diamond" />
          <span className="divider-line" />
        </div>

        <p className="celebration-tribute">
          Today, we celebrate{' '}
          <strong className="celebration-name-highlight">
            {EVENT_CONFIG.celebrantName}
          </strong>{' '}
          and this beautiful milestone.
        </p>

        <blockquote className="celebration-prayer-box">
          <Heart size={16} className="prayer-heart-icon" aria-hidden="true" />
          <p className="celebration-prayer-text">
            &ldquo;{EVENT_CONFIG.celebrationPrayer}&rdquo;
          </p>
        </blockquote>
      </div>
    </section>
  );
}

export default CelebrationScreen;

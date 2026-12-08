import React from 'react';
import { Clock, Moon } from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';
import { padTwoDigits } from '../utils/countdown';

/**
 * Countdown component rendering the live Days, Hours, Minutes, and Seconds
 * cards alongside the dynamic milestone message.
 */
function Countdown({ countdown }) {
  const units = [
    { label: 'DAYS', value: padTwoDigits(countdown.days) },
    { label: 'HOURS', value: padTwoDigits(countdown.hours) },
    { label: 'MINUTES', value: padTwoDigits(countdown.minutes) },
    { label: 'SECONDS', value: padTwoDigits(countdown.seconds) },
  ];

  const daysToGoLabel =
    countdown.calendarDaysRemaining > 1
      ? `${countdown.calendarDaysRemaining} days to go`
      : countdown.calendarDaysRemaining === 1
        ? '1 day to go'
        : 'Today';

  return (
    <section
      className="countdown-section animate-fade-up delay-1"
      aria-label="Live Hafla Countdown"
    >
      {/* Dynamic Countdown Status Banner */}
      <div className="status-banner-group" role="status" aria-live="polite">
        <span className="days-to-go-badge">{daysToGoLabel}</span>
        <div className="dynamic-message-card">
          <Moon size={16} className="message-icon" aria-hidden="true" />
          <p className="dynamic-message-text">{countdown.message}</p>
          <Moon size={16} className="message-icon flipped" aria-hidden="true" />
        </div>
      </div>

      {/* Four Live Countdown Cards */}
      <div className="countdown-grid">
        {units.map((unit) => (
          <div key={unit.label} className="countdown-card">
            <span className="card-corner card-corner-tl" aria-hidden="true" />
            <span className="card-corner card-corner-tr" aria-hidden="true" />
            <span className="card-corner card-corner-bl" aria-hidden="true" />
            <span className="card-corner card-corner-br" aria-hidden="true" />

            <div className="countdown-number-box">
              <span className="countdown-number">{unit.value}</span>
            </div>
            <span className="countdown-label">{unit.label}</span>
          </div>
        ))}
      </div>

      {/* Timezone Verification Note */}
      <p className="timezone-note">
        <Clock size={14} className="timezone-icon" aria-hidden="true" />
        <span>
          Counting down to {EVENT_CONFIG.eventDateDisplay} &bull;{' '}
          {EVENT_CONFIG.timezoneLabel}
        </span>
      </p>
    </section>
  );
}

export default Countdown;

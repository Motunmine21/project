import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Countdown from './components/Countdown';
import CelebrationScreen from './components/CelebrationScreen';
import Footer from './components/Footer';
import { getCountdownState } from './utils/countdown';
import './App.css';

/**
 * Decorative hanging Islamic lantern SVG rendered subtly in the upper corners.
 */
function HangingLantern({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <line x1="32" y1="0" x2="32" y2="34" stroke="#C8A258" strokeWidth="1.5" />
      <circle cx="32" cy="37" r="3.5" stroke="#C8A258" strokeWidth="1.5" fill="#F8EED8" />
      <path
        d="M23 48C23 43 27 40 32 40C37 40 41 43 41 48H23Z"
        fill="url(#lanternGold)"
        stroke="#B5893D"
        strokeWidth="1.2"
      />
      <path
        d="M20 48H44L47 68L41 102H23L17 68L20 48Z"
        fill="#FAFCFF"
        fillOpacity="0.88"
        stroke="#C8A258"
        strokeWidth="1.5"
      />
      <path
        d="M26 53L32 49L38 53V95L32 99L26 95V53Z"
        fill="#F4E2B8"
        fillOpacity="0.65"
        stroke="#D4B06A"
        strokeWidth="1"
      />
      <circle cx="32" cy="74" r="9" fill="#F7DC9C" fillOpacity="0.55" />
      <path
        d="M23 102H41L36 112H28L23 102Z"
        fill="url(#lanternGold)"
        stroke="#B5893D"
        strokeWidth="1.2"
      />
      <line x1="32" y1="112" x2="32" y2="128" stroke="#C8A258" strokeWidth="1.4" />
      <circle cx="32" cy="131" r="2.5" fill="#C8A258" />
      <defs>
        <linearGradient id="lanternGold" x1="20" y1="40" x2="44" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EAD098" />
          <stop offset="100%" stopColor="#BA8F43" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/**
 * Main application layout coordinating the royal Islamic backdrop,
 * header, live countdown, celebration transition, and footer.
 */
function App() {
  const [countdown, setCountdown] = useState(() => getCountdownState(Date.now()));

  useEffect(() => {
    const updateTimer = () => {
      setCountdown(getCountdownState(Date.now()));
    };

    updateTimer();
    const intervalId = window.setInterval(updateTimer, 1000);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <div className={`hafla-page ${countdown.isCelebration ? 'is-celebration' : ''}`}>
      {/* Layered Royal Islamic Backdrop */}
      <div className="backdrop-layer" aria-hidden="true">
        <img
          src="/images/hafla-background.png"
          alt=""
          className="backdrop-image"
        />
        <div className="backdrop-veil" />
        <div className="geometric-lattice" />
        <div className="soft-cloud-glow" />
      </div>

      {/* Main Centered Royal Arch Sanctuary */}
      <main className="royal-container">
        <div className="royal-arch-shell">
          {/* Subtle Hanging Lanterns & Crescent Ornament */}
          <HangingLantern className="hanging-lantern lantern-left" />
          <HangingLantern className="hanging-lantern lantern-right" />

          <div className="top-crescent-crest" aria-hidden="true">
            <svg viewBox="0 0 80 42" width="68" height="36" fill="none">
              <path
                d="M42 5C31.5 5 23 13.5 23 24C23 31.8 27.7 38.5 34.4 41.4C29.4 38.1 26.8 32 28.1 25.5C29.6 18 36.2 12.7 43.8 13C46.3 13.1 48.6 13.8 50.6 15C48.3 9 45.4 5 42 5Z"
                fill="#C89F52"
              />
              <path
                d="M52 14L53.4 17.4L57 17.7L54.2 20L55.1 23.6L52 21.7L48.9 23.6L49.8 20L47 17.7L50.6 17.4L52 14Z"
                fill="#D4B06A"
              />
              <circle cx="15" cy="21" r="1.5" fill="#C7D6E4" />
              <circle cx="65" cy="21" r="1.5" fill="#C7D6E4" />
            </svg>
          </div>

          <div className="royal-inner-border">
            <Header />

            {countdown.isCelebration ? (
              <CelebrationScreen />
            ) : (
              <Countdown countdown={countdown} />
            )}

            <Footer />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;

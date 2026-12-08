/**
 * Central Event & Countdown Configuration
 *
 * Update `targetTime` (24-hour format in Africa/Lagos) once the exact ceremony
 * time is finalized, e.g., { hour: 10, minute: 0, second: 0 } for 10:00 AM WAT.
 */
export const EVENT_CONFIG = {
  celebrantName: 'ABDURRAHMAAN AMINU OLABAMIDELE',
  arabicBismillah: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
  mainHeading: 'A JOURNEY OF LIGHT & KNOWLEDGE',
  eventTitle: 'Hafla Celebration',
  eventDateDisplay: 'Saturday, 19th December 2026',

  // Target date & time in the configured IANA timezone.
  // Temporary target: midnight at the beginning of 19 December 2026 (Africa/Lagos).
  targetDate: {
    year: 2026,
    month: 12, // 1-12
    day: 19,
  },
  targetTime: {
    hour: 0,
    minute: 0,
    second: 0,
  },

  // West Africa Time (WAT, UTC+1)
  timezone: 'Africa/Lagos',
  timezoneLabel: 'West Africa Time (Africa/Lagos, UTC+1)',

  // Prayer displayed on the Celebration Screen when the target arrives
  celebrationPrayer:
    'May Allah bless him, increase him in beneficial knowledge, make the Holy Qur\'an a light in his heart and guide him throughout his life.',
};

export const COUNTDOWN_MESSAGES = {
  moreThanSevenDays: 'The journey to a beautiful celebration begins!',
  sevenDays: 'One week until our special day!',
  threeDays: 'The celebration is almost here!',
  twoDays: 'Just two days to go!',
  oneDay: 'Tomorrow, we celebrate!',
  eventDay: 'ALHAMDULILLAH, THE DAY IS HERE!',
};

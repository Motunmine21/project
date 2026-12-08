import { COUNTDOWN_MESSAGES, EVENT_CONFIG } from '../config/eventConfig.js';

/**
 * Extracts numeric date/time parts of a UTC Date in a specified IANA timezone.
 * @param {Date} date
 * @param {string} timeZone
 */
export function getZonedDateParts(date, timeZone = EVENT_CONFIG.timezone) {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  const parts = {};
  for (const part of formatter.formatToParts(date)) {
    if (part.type !== 'literal') {
      parts[part.type] = Number(part.value);
    }
  }

  // Some ICU builds emit hour "24" for midnight
  if (parts.hour === 24) {
    parts.hour = 0;
  }

  return {
    year: parts.year,
    month: parts.month,
    day: parts.day,
    hour: parts.hour,
    minute: parts.minute,
    second: parts.second,
  };
}

/**
 * Converts a wall-clock date & time in a given IANA timezone to a UTC epoch timestamp (ms).
 * Handles timezone offsets accurately regardless of the viewer's local device timezone.
 */
export function zonedDateTimeToUtcMs(
  { year, month, day, hour = 0, minute = 0, second = 0 },
  timeZone = EVENT_CONFIG.timezone,
) {
  const utcGuess = Date.UTC(year, month - 1, day, hour, minute, second);

  const firstParts = getZonedDateParts(new Date(utcGuess), timeZone);
  const firstObservedUtc = Date.UTC(
    firstParts.year,
    firstParts.month - 1,
    firstParts.day,
    firstParts.hour,
    firstParts.minute,
    firstParts.second,
  );
  const firstOffsetMs = firstObservedUtc - utcGuess;
  let adjustedUtc = utcGuess - firstOffsetMs;

  // Second pass handles any DST boundary edge cases cleanly
  const secondParts = getZonedDateParts(new Date(adjustedUtc), timeZone);
  const secondObservedUtc = Date.UTC(
    secondParts.year,
    secondParts.month - 1,
    secondParts.day,
    secondParts.hour,
    secondParts.minute,
    secondParts.second,
  );
  const secondOffsetMs = secondObservedUtc - adjustedUtc;
  if (secondObservedUtc !== utcGuess) {
    adjustedUtc = utcGuess - secondOffsetMs;
  }

  return adjustedUtc;
}

/**
 * Returns the configured event target timestamp in UTC milliseconds.
 */
export function getEventTargetUtcMs(config = EVENT_CONFIG) {
  return zonedDateTimeToUtcMs(
    {
      ...config.targetDate,
      ...config.targetTime,
    },
    config.timezone,
  );
}

/**
 * Computes the number of whole calendar days between `nowDate` and the target date
 * within the event's IANA timezone (e.g., Africa/Lagos).
 */
export function getCalendarDaysRemaining(
  nowDate = new Date(),
  config = EVENT_CONFIG,
) {
  const nowParts = getZonedDateParts(nowDate, config.timezone);
  const nowDayUtc = Date.UTC(nowParts.year, nowParts.month - 1, nowParts.day);
  const targetDayUtc = Date.UTC(
    config.targetDate.year,
    config.targetDate.month - 1,
    config.targetDate.day,
  );

  return Math.round((targetDayUtc - nowDayUtc) / 86_400_000);
}

/**
 * Returns the dynamic countdown banner message based on remaining calendar days
 * in the event's timezone.
 */
export function getDynamicCountdownMessage(calendarDaysRemaining) {
  if (calendarDaysRemaining <= 0) {
    return COUNTDOWN_MESSAGES.eventDay;
  }
  if (calendarDaysRemaining === 1) {
    return COUNTDOWN_MESSAGES.oneDay;
  }
  if (calendarDaysRemaining === 2) {
    return COUNTDOWN_MESSAGES.twoDays;
  }
  if (calendarDaysRemaining === 3) {
    return COUNTDOWN_MESSAGES.threeDays;
  }
  if (calendarDaysRemaining <= 7) {
    return COUNTDOWN_MESSAGES.sevenDays;
  }
  return COUNTDOWN_MESSAGES.moreThanSevenDays;
}

/**
 * Computes the complete countdown state for a given current timestamp (`nowMs`).
 */
export function getCountdownState(nowMs = Date.now(), config = EVENT_CONFIG) {
  const targetUtcMs = getEventTargetUtcMs(config);
  const remainingMs = targetUtcMs - nowMs;

  if (remainingMs <= 0) {
    return {
      isCelebration: true,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      calendarDaysRemaining: 0,
      message: COUNTDOWN_MESSAGES.eventDay,
      targetUtcMs,
    };
  }

  const totalSeconds = Math.floor(remainingMs / 1000);
  const days = Math.floor(totalSeconds / 86_400);
  const hours = Math.floor((totalSeconds % 86_400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const calendarDaysRemaining = getCalendarDaysRemaining(new Date(nowMs), config);
  const message = getDynamicCountdownMessage(calendarDaysRemaining);

  return {
    isCelebration: false,
    days,
    hours,
    minutes,
    seconds,
    calendarDaysRemaining,
    message,
    targetUtcMs,
  };
}

/**
 * Pads a number to at least 2 digits (e.g., 5 -> "05").
 */
export function padTwoDigits(value) {
  return String(Math.max(0, value)).padStart(2, '0');
}

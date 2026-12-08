import test from 'node:test';
import assert from 'node:assert/strict';
import { COUNTDOWN_MESSAGES, EVENT_CONFIG } from '../src/config/eventConfig.js';
import {
  getCalendarDaysRemaining,
  getCountdownState,
  getDynamicCountdownMessage,
  getEventTargetUtcMs,
  padTwoDigits,
} from '../src/utils/countdown.js';

test('getEventTargetUtcMs resolves 2026-12-19 00:00 Africa/Lagos to 2026-12-18T23:00:00Z', () => {
  const targetMs = getEventTargetUtcMs(EVENT_CONFIG);
  assert.equal(new Date(targetMs).toISOString(), '2026-12-18T23:00:00.000Z');
});

test('getEventTargetUtcMs supports updating targetTime to ceremony hour in Africa/Lagos', () => {
  const customConfig = {
    ...EVENT_CONFIG,
    targetTime: { hour: 10, minute: 30, second: 0 },
  };
  const targetMs = getEventTargetUtcMs(customConfig);
  assert.equal(new Date(targetMs).toISOString(), '2026-12-19T09:30:00.000Z');
});

test('getCountdownState computes exact remaining days, hours, minutes, seconds', () => {
  // 2026-12-08T09:59:16Z = 2026-12-08T10:59:16+01:00 in Lagos
  // Remaining until 2026-12-18T23:00:00Z is 10 days, 13 hours, 0 minutes, 44 seconds
  const nowMs = Date.parse('2026-12-08T09:59:16.000Z');
  const state = getCountdownState(nowMs, EVENT_CONFIG);

  assert.equal(state.isCelebration, false);
  assert.equal(state.days, 10);
  assert.equal(state.hours, 13);
  assert.equal(state.minutes, 0);
  assert.equal(state.seconds, 44);
  assert.equal(state.calendarDaysRemaining, 11);
  assert.equal(state.message, COUNTDOWN_MESSAGES.moreThanSevenDays);
});

test('dynamic countdown messages reflect Africa/Lagos calendar days remaining', () => {
  // 7 days before Dec 19 in Lagos -> Dec 12 in Lagos
  assert.equal(
    getCountdownState(Date.parse('2026-12-12T12:00:00+01:00')).message,
    COUNTDOWN_MESSAGES.sevenDays,
  );

  // 3 days before Dec 19 in Lagos -> Dec 16 in Lagos
  assert.equal(
    getCountdownState(Date.parse('2026-12-16T12:00:00+01:00')).message,
    COUNTDOWN_MESSAGES.threeDays,
  );

  // 2 days before Dec 19 in Lagos -> Dec 17 in Lagos
  assert.equal(
    getCountdownState(Date.parse('2026-12-17T12:00:00+01:00')).message,
    COUNTDOWN_MESSAGES.twoDays,
  );

  // 1 day before Dec 19 in Lagos -> Dec 18 in Lagos
  assert.equal(
    getCountdownState(Date.parse('2026-12-18T12:00:00+01:00')).message,
    COUNTDOWN_MESSAGES.oneDay,
  );

  // Event day before a 10:00 AM ceremony time
  const daytimeConfig = {
    ...EVENT_CONFIG,
    targetTime: { hour: 10, minute: 0, second: 0 },
  };
  const morningState = getCountdownState(
    Date.parse('2026-12-19T08:00:00+01:00'),
    daytimeConfig,
  );
  assert.equal(morningState.isCelebration, false);
  assert.equal(morningState.hours, 2);
  assert.equal(morningState.message, COUNTDOWN_MESSAGES.eventDay);
});

test('getCalendarDaysRemaining handles Lagos midnight boundary accurately', () => {
  // 2026-12-17T23:30:00Z is already 2026-12-18T00:30:00+01:00 in Lagos (1 day before Dec 19)
  const lagosNextDay = new Date('2026-12-17T23:30:00.000Z');
  assert.equal(getCalendarDaysRemaining(lagosNextDay, EVENT_CONFIG), 1);
  assert.equal(getDynamicCountdownMessage(1), COUNTDOWN_MESSAGES.oneDay);
});

test('getCountdownState switches to CelebrationScreen at and after target with zeroed non-negative values', () => {
  const exactTarget = getCountdownState(
    Date.parse('2026-12-19T00:00:00+01:00'),
    EVENT_CONFIG,
  );
  assert.equal(exactTarget.isCelebration, true);
  assert.equal(exactTarget.days, 0);
  assert.equal(exactTarget.hours, 0);
  assert.equal(exactTarget.minutes, 0);
  assert.equal(exactTarget.seconds, 0);
  assert.equal(exactTarget.message, COUNTDOWN_MESSAGES.eventDay);

  const afterTarget = getCountdownState(
    Date.parse('2026-12-20T15:00:00+01:00'),
    EVENT_CONFIG,
  );
  assert.equal(afterTarget.isCelebration, true);
  assert.ok(afterTarget.days >= 0 && afterTarget.hours >= 0);
});

test('padTwoDigits formats numbers cleanly', () => {
  assert.equal(padTwoDigits(0), '00');
  assert.equal(padTwoDigits(7), '07');
  assert.equal(padTwoDigits(19), '19');
});

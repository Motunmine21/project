import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';
import { COUNTDOWN_MESSAGES, EVENT_CONFIG } from '../src/config/eventConfig.js';
import { getCountdownState } from '../src/utils/countdown.js';

let viteServer;

test.before(async () => {
  viteServer = await createServer({
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'silent',
  });
});

test.after(async () => {
  if (viteServer) {
    await viteServer.close();
  }
});

test('App renders Header, live Countdown, and Footer before event target', async () => {
  const { default: App } = await viteServer.ssrLoadModule('/src/App.jsx');

  const originalNow = Date.now;
  Date.now = () => Date.parse('2026-12-08T10:00:00+01:00');
  try {
    const html = renderToStaticMarkup(React.createElement(App));

    assert.match(html, /بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ/);
    assert.match(html, /dir="rtl"/);
    assert.match(html, /A JOURNEY OF LIGHT &amp; KNOWLEDGE/);
    assert.match(html, /ABDURRAHMAAN AMINU OLABAMIDELE/);
    assert.doesNotMatch(html, /abayomi/i);
    assert.doesNotMatch(html, /abdulrahman/i);
    assert.match(html, /Hafla Celebration/);
    assert.match(html, /Saturday, 19th December 2026/);
    assert.match(html, /DAYS/);
    assert.match(html, /HOURS/);
    assert.match(html, /MINUTES/);
    assert.match(html, /SECONDS/);
    assert.match(html, /11 days to go/);
    assert.match(html, /The journey to a beautiful celebration begins!/);
    assert.match(html, /\/images\/hafla-background\.png/);
    assert.match(html, /\/images\/quran\.png/);
    assert.match(html, /\/images\/mosque\.png/);
    assert.doesNotMatch(html, /HAFLA MUBARAK!/);
  } finally {
    Date.now = originalNow;
  }
});

test('App completely replaces Countdown with CelebrationScreen when target arrives in Africa/Lagos', async () => {
  const { default: App } = await viteServer.ssrLoadModule('/src/App.jsx');

  const originalNow = Date.now;
  Date.now = () => Date.parse('2026-12-19T00:00:00+01:00');
  try {
    const html = renderToStaticMarkup(React.createElement(App));

    assert.match(html, /ALHAMDULILLAH!/);
    assert.match(html, /THE DAY IS HERE!/);
    assert.match(html, /HAFLA MUBARAK!/);
    assert.match(
      html,
      /Today, we celebrate .*ABDURRAHMAAN AMINU OLABAMIDELE.* and this beautiful milestone\./,
    );
    assert.match(
      html,
      /May Allah bless him, increase him in beneficial knowledge, make the Holy Qur&#x27;an a light in his heart and guide him throughout his life\./,
    );
    // Ensure countdown grid is completely replaced
    assert.doesNotMatch(html, /countdown-grid/);
    assert.doesNotMatch(html, /SECONDS/);
  } finally {
    Date.now = originalNow;
  }
});

test('Countdown component displays each dynamic milestone message', async () => {
  const { default: Countdown } = await viteServer.ssrLoadModule(
    '/src/components/Countdown.jsx',
  );

  const datesToCheck = [
    ['2026-12-08T12:00:00+01:00', COUNTDOWN_MESSAGES.moreThanSevenDays],
    ['2026-12-12T12:00:00+01:00', COUNTDOWN_MESSAGES.sevenDays],
    ['2026-12-16T12:00:00+01:00', COUNTDOWN_MESSAGES.threeDays],
    ['2026-12-17T12:00:00+01:00', COUNTDOWN_MESSAGES.twoDays],
    ['2026-12-18T12:00:00+01:00', COUNTDOWN_MESSAGES.oneDay],
  ];

  for (const [iso, expectedMessage] of datesToCheck) {
    const state = getCountdownState(Date.parse(iso), EVENT_CONFIG);
    const html = renderToStaticMarkup(
      React.createElement(Countdown, { countdown: state }),
    );
    assert.ok(
      html.includes(expectedMessage),
      `Expected "${expectedMessage}" for ${iso}`,
    );
  }
});

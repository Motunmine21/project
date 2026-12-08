# AbdurRahmaan's Live Hafla Countdown Website

A responsive, functional Islamic Hafla countdown website celebrating **ABDURRAHMAAN AMINU OLABAMIDELE** on completing the Holy Qur'an — built with React, Vite, CSS3, and Lucide React.

## Event Details

- **Celebrant:** ABDURRAHMAAN AMINU OLABAMIDELE
- **Event:** Hafla Celebration
- **Date:** Saturday, 19th December 2026
- **Timezone:** `Africa/Lagos` (West Africa Time, UTC+1)

## Project Structure

```text
public/
  images/
    hafla-background.png
    quran.png
    mosque.png
  favicon.svg

src/
  assets/
  components/
    Header.jsx
    Countdown.jsx
    CelebrationScreen.jsx
    Footer.jsx
  config/
    eventConfig.js
  utils/
    countdown.js
  App.jsx
  App.css
  index.css
  main.jsx

index.html
package.json
vite.config.js
.gitignore
README.md
```

## Updating the Event Date or Ceremony Time

Open `src/config/eventConfig.js` and update `targetDate` or `targetTime` (24-hour format in `Africa/Lagos`):

```js
targetDate: {
  year: 2026,
  month: 12,
  day: 19,
},
targetTime: {
  hour: 0, // e.g. 10 for 10:00 AM WAT
  minute: 0,
  second: 0,
},
```

## Scripts

```bash
npm install
npm run dev      # Start local development server
npm run test     # Run countdown and Africa/Lagos timezone unit tests
npm run build    # Production build for Vercel deployment
npm run preview  # Preview production build locally
```

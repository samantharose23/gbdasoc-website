# GBDA Society site

The GBDA Society website, exported from the Claude Design file
"GBDA Society Design System" and turned into a normal Vite + React project.

## Run it

```
npm install
npm run dev      # local preview at http://localhost:5173
npm run build    # static site in dist/, ready for Vercel or Netlify
```

## Where things live

| To change | Edit |
|---|---|
| Events, calendar, team, coordinators, gallery projects, resources | `src/data.js` |
| Photos (headshots, event photos, tour, sponsor logos, gallery) | put the file in `public/images/`, then add a line to `src/images.js` using the slot id |
| Campus tour video | `TOUR_VIDEO` at the top of `src/pages/tour.jsx` |
| Podcast episodes | `eps` in `Podcast()` in `src/pages/sponsors-podcast-resources-contact.jsx` |
| Colours, type, spacing | `src/styles.css`. Colours are named tokens at the top (`--ink`, `--surface`, `--muted`…), with a light set and a dark set. Use `var(--ink)` and friends instead of typing hex codes, so new parts work in dark mode too. `--night` is for sections that stay dark in both themes (footer, podcast). |

Every photo spot is an `<image-slot id="...">`. Any slot without an entry in
`src/images.js` shows a labelled grey placeholder, so the site never shows a broken image.
To find a slot's id, search the code for `image-slot`. Examples: `about-1`, `team-0`,
`gallery-p1`, `tour-0`.

## Forms

Contact, sponsorship request and gallery submission all post to one endpoint.
Create a free form (Formspree works as-is) under the society's email, then add
a `.env` file:

```
VITE_FORM_ENDPOINT=https://formspree.io/f/xxxxxxx
```

Also set the same variable in the hosting dashboard. Until it is set, submitting a form
shows "That didn't send. DM us on Instagram @gbdasoc instead." It never fakes a success.

## Live cursors

Visitors see each other's cursors, like Figma multiplayer. Each visitor gets a random design-themed name (like "Pixel Otter") and a
colour. Nothing personal is shared.

To turn it on for real visitors, create a free account at liveblocks.io under the society email,
copy the **public** key (it starts with `pk_`), and add it to `.env` and to the hosting dashboard:

```
VITE_LIVEBLOCKS_KEY=pk_live_xxxxxxxx
```

Without the key, cursors only show between tabs of the same browser, which is handy for testing.

## Little extras

- Click the Home logo 10 times quickly.
- Open the browser console.

## Deploy

It's a static site. On Vercel or Netlify, import the folder or repo. The build command
is `npm run build` and the output folder is `dist`. Pages use `#/` links, so no
redirect rules are needed.

Link previews (the card that shows when the site is posted on Instagram or LinkedIn) use
`public/assets/share.png`. They need the site's full address: Vercel and Netlify fill it in
on their own, but if you add a custom domain, set `SITE_URL=https://your-domain` in the
hosting dashboard too.

## Events

**Luma is the main place to post events.** Every `npm run dev` and `npm run build` pulls the
society's Luma calendar into `src/luma-events.json` (`npm run sync-luma` does it on its own).
Luma events show on the calendar and the Events page with an "RSVP on Luma" button. If an event
is also written up in `src/data.js` (same term, similar title), the site keeps that wording and
adds Luma's RSVP link and date. Visitors can subscribe to the calendar from the Events page.

The live site only picks up new Luma events when it is rebuilt. Once it is hosted, set a
scheduled rebuild (a Vercel or Netlify deploy hook, run every few hours) so it stays current.

The calendar is the Luma account "GBDA Society". Its id is in `luma` in `src/data.js`.

Whether an event shows as upcoming or past is worked out from its dates in `calendar` in
`src/data.js`, so add a calendar line for every new event. An event with no date yet can
set `status: 'upcoming'` until it has one.

## How the site updates itself (since 2026-12-09)

- The code lives on GitHub at gbdasoc/gbdasoc-website (public, owned by the society GitHub account gbdasoc, signed up with gbdasoc@gmail.com). Netlify builds and publishes every push to `main`, so there is no more dragging `dist` onto Netlify.
- Every build, and a GitHub Action every morning at 6am (`.github/workflows/refresh-events.yml`), runs `scripts/sync-luma.mjs`, which pulls:
  - GBDA Society events from the Luma calendar (`src/luma-events.json`)
  - Stratford School events from the school's iCal feed (`src/school-events.json`)
  - Waterloo's key academic dates from the Registrar's Important Dates page (`src/key-dates.json`). Co-op dates are left out on purpose.
- Run the refresh by hand: GitHub > Actions > Refresh events > Run workflow.
- `archive/` and `public/docs/` stay on this computer only and are not in the repo.

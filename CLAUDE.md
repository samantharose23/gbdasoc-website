# GBDA Society website (gbdasoc.com)

Instructions for Claude Code. The full handoff SOP is "SOP 2: GBDA Society website handoff" in the society OneDrive (Directors > website).

## How it works
- Vite + React static site. `npm run dev` to preview, `npm run build` to build.
- Pushing to `main` publishes to gbdasoc.com through Netlify in about a minute.
- A daily GitHub Action (`.github/workflows/refresh-events.yml`) runs `scripts/sync-luma.mjs`, which writes `src/luma-events.json`, `src/school-events.json` and `src/key-dates.json`. Never edit those three files by hand.

## Where things live
- Team, coordinators, past teams, Spotlight projects, podcast episodes, resources, links: `src/data.js`
- Headshots: `public/images/team/`. Spotlight images: `public/images/spotlight/` (JPG, about 2000 px wide)
- Colours and fonts: `src/styles.css`. Use the named tokens, never raw hex, so dark mode works
- Calendar: `src/components/calendar.jsx` (`EARLIEST` sets how far back it goes)

## Rules
- No text may be cut off. Check every changed page at phone, tablet and laptop widths, in light and dark mode.
- Never publish phone numbers, personal emails, or anyone's photo or LinkedIn without their OK.
- Only publish Spotlight submissions with the permission box ticked. Use the student's own description.
- Do not invent people, photos, partners, quotes or events.
- Font is Inter Tight. Do not use the old 2021 brand.
- Commit as the person making the change. Never put passwords or keys in the repo.
- Keep the repo public (Netlify's free plan needs it).
- Show the change in the local preview and get the owner's OK before pushing.

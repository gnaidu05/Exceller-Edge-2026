# Capgemini Exceller Edge 2026 · Next is Now

Event check-in and guest movement site for 9 and 10 December 2026.

**Live site:** https://gnaidu05.github.io/Exceller-Edge-2026/

Works on phones and laptops. Updates are shared between all devices through Supabase. Enter the event passcode to open the lists, and your name where asked so ticks are recorded against you.

## Pages

| Day | Page | Used for |
|---|---|---|
| Both | [Home](https://gnaidu05.github.io/Exceller-Edge-2026/) | Dashboard with live counts |
| 9 Dec | [Breakfast](https://gnaidu05.github.io/Exceller-Edge-2026/breakfast.html) | Guest check-in |
| 9 Dec | [ASE guests](https://gnaidu05.github.io/Exceller-Edge-2026/ase.html) | Guest check-in |
| 9 Dec | [Cabs](https://gnaidu05.github.io/Exceller-Edge-2026/cab.html) | 11 AM Guest House pickup, to Sheraton and return |
| 9 Dec | [Dinner at Hinjewadi](https://gnaidu05.github.io/Exceller-Edge-2026/dinner.html) | Guest check-in |
| 10 Dec | [Bus pickup](https://gnaidu05.github.io/Exceller-Edge-2026/bus.html) | Boarding across six 17-seater buses |
| Before | `pass.html?g=r<Sr.No>` | Personal QR entry pass, linked in each guest's email |
| 10 Dec | [Gate](https://gnaidu05.github.io/Exceller-Edge-2026/event.html?view=gate) | Event check-in by QR scan or name search |
| 10 Dec | [Reception](https://gnaidu05.github.io/Exceller-Edge-2026/event.html?view=reception) | Arrival alerts and goodie bag handover |
| 10 Dec | [Breakout sessions](https://gnaidu05.github.io/Exceller-Edge-2026/breakout.html) | Groups A1 to C2, with No Show and checked-in status |
| 10 Dec | [Dinner bus](https://gnaidu05.github.io/Exceller-Edge-2026/dbus.html) | Talwade to Baner boarding |
| 10 Dec | [Guest list](https://gnaidu05.github.io/Exceller-Edge-2026/event.html?view=manage) | Search, add guests, export CSV |

## At the desks

- **QR check-in:** at Gate, tap **Scan QR pass** and allow camera access. Check that the face matches, then tap **Scan next**. Guests without a pass are checked in by name.
- **Arrival alert:** when Gate checks a guest in, Reception shows a large photo for 5 seconds with a soft chime. Tap **Turn on sound** once on the Reception device.
- **Hold to talk:** Gate and Reception can send each other short voice messages (up to 20 seconds). Allow microphone access when asked.
- Keep the Reception page open, the screen awake and the volume on. Phones may pause pages in the background, and there are no notifications when the page is closed.
- Mistakes can be undone. To undo a check-in after the bag is handed over, undo the bag first.

## Before the event

1. Open the home page with the passcode. A tile showing "Numbers not available yet" usually means its list has not been loaded in Supabase.
2. Check in one guest at Gate with Reception open on a second device, then undo it.
3. Test on the venue network and keep a printed copy of the transport lists.

## Setup

The site is static HTML on GitHub Pages (`main` branch, root folder). Changes appear a few minutes after a push; press Ctrl+F5 if a browser shows an old version.

1. Create a Supabase project.
2. In **SQL Editor**, run `supabase-setup.sql` after replacing `CHANGE-ME` with your own passcode (12+ characters).
3. Set the project URL and publishable key as `SUPABASE_URL` and `SUPABASE_KEY` in each page.
4. Run the event list files (breakfast, ASE, cabs, dinner, buses, breakout groups, guest photos, Gate and Reception talk). These are held privately and are not in this repository.

## Updating guests

- `Guest list.xlsx` is the main guest list (`Sr.No`, `Full Name`, `College Name`). Keep each `Sr.No` unchanged, as check-ins are linked to it.
- Other lists (transport, meals, breakout groups, photos) live in Supabase. Update them by running a new SQL file.
- Photos and breakout status are matched by name, so spell names the same way in every list.

## Privacy

This repository and site are public.

- `Guest list.xlsx` (names and colleges) is visible to anyone.
- **Never commit** mobile numbers, pickup details, guest photos or passcodes. Keep those in Supabase, behind the passcode.
- The key in the pages is Supabase's publishable key, which is meant to be public. Never add the secret or service-role key.

## Files

| File | Purpose |
|---|---|
| `*.html` | The pages |
| `theme.css`, `ui.js` | Shared look and laptop navigation |
| `photos.js` | Guest photos beside names |
| `scan.js` | QR scanner at Gate |
| `lib/` | Bundled QR and spreadsheet libraries |
| `banner.jpg`, `header-bg.jpg` | Artwork |
| `supabase-setup.sql` | Base database setup |
| `Code.gs`, `appsscript.json` | Earlier Google Apps Script version, not used by the live site |

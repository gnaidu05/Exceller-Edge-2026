EVENT CHECK-IN — GATE + RECEPTION (NO FIREBASE)
Uses Google Apps Script + Google Sheets. Mobile-first; designed for 300–500 guests.
Gate: search guest and check in. Reception: live pending-goodie-bag queue, mark handed over.
Imports .xlsx/.xls/.csv; supports Guest Name/Name, Phone/Mobile, Group/Company columns.
Exports CSV; records staff name and timestamps.

ONE-TIME PUBLISHING (Google account required):
1. Create a blank spreadsheet at https://sheets.google.com.
2. Extensions > Apps Script. Replace Code.gs with supplied Code.gs.
3. Add an HTML file named Index and paste index.html.
4. Save. Select setupEventSystem in function dropdown and Run; approve permissions.
5. Deploy > New deployment > Web app. Execute as Me.
6. Choose access suitable for staff. If selecting Anyone, keep the link private.
7. Deploy and copy URL.

Share the same URL with ?view=gate for gate staff and ?view=reception for reception.
On Android Chrome: open link > menu ⋮ > Add to Home screen.

IMPORTANT: The reception page polls every 3.5 seconds and gives an in-page toast,
sound and vibration while open. Mobile browsers may throttle background tabs.
This is not guaranteed push notification when the app/browser is closed or phone asleep.
Keep reception page open, screen awake, volume on, and test with multiple phones before event.
Apps Script/Sheets quotas apply. Test your expected usage and network at venue.

GITHUB PAGES VERSION (no Google account):
https://gnaidu05.github.io/Exceller-Edge-2026/ loads 'Guest list.xlsx' automatically.
Check-ins are saved only in the browser that makes them; phones do NOT sync.
Use one device for both Gate and Reception, and use Guest list > Export CSV to keep a copy.

SYNC ACROSS LOCATIONS (Supabase):
1. Sign in at https://supabase.com (GitHub sign-in works) and create a project.
2. SQL Editor: paste supabase-setup.sql, change CHANGE-ME to your passcode, Run.
3. Put the Project URL and publishable (anon) key into SUPABASE_URL / SUPABASE_KEY in index.html.
4. Give staff the passcode privately. Without the two values, check-ins stay on one device.

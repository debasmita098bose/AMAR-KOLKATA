# JanSetu
(previously amar kolkata)

**Connecting People, Communities and Local Governance.**

JanSetu is a civic engagement platform that connects residents with their local authority and community. Residents report everyday civic problems and track them to resolution, check waste collection schedules, and find ways to help their neighbours. Authorities get a dashboard to manage complaints and publish schedules and notices.

Initial focus: **Uttar Dinajpur, West Bengal**, designed to extend to other districts and states, and to both municipalities and gram panchayats.

Built for the Seva First Innovation Challenge, Eastern Region. This project grew out of an earlier prototype called *Amar Kolkata*, and keeps its visual identity.

> **This is a prototype.** All listings, schedules, organisers and complaints marked as sample are invented. The authority dashboard is a simulation with no real login. Nothing is connected to any government system, and data you enter is stored only in your own browser.

## Features (current status)

| Module | Status |
|---|---|
| Homepage with actions, demo statistics, how it works, featured initiatives and announcements | Working |
| **JanSetu Civic**: complaint form (category, description, photo, municipality, ward, locality), unique complaint ID, tracking with status timeline | Working (demo storage) |
| **Authority dashboard**: summary cards, filters, photos, department assignment, status updates with remarks, resolution photos, publish schedules and notices | Working (demo access, demo storage) |
| **Waste collection**: municipality, ward and locality schedule, next pickup, schedule changes, holiday notice, "Missed collection?" report | Working with clearly labelled demo data |
| **JanSetu Seva**: donate, volunteer, food rescue, education support, animal welfare listings | Working with sample listings |
| **JanSetu Community**: notices, events and programmes, filtered by category, location and date | Working with sample listings |
| Privacy and terms page | Working (draft, needs legal review) |
| User accounts, real authentication, database, server image uploads, notifications, maps | Not built yet (see roadmap) |

## Technology stack

Plain HTML, CSS and vanilla JavaScript, with no build step. This keeps the original Amar Kolkata stack, and it can be hosted free on GitHub Pages.

- `data.js`: the single data layer (complaints, notices, schedules, validation, demo access). Replace this file's functions with real backend calls to go live. Pages do not need to change.
- `common.js`: shared header, footer, icons, card renderers and image resizing.
- `style.css`: the design system (green and lime palette, Manrope and DM Sans).
- Pages: `index`, `report`, `track`, `authority`, `waste`, `seva`, `community`, `privacy` (`.html`).

## Run it

1. Open the folder in VS Code.
2. Open `index.html` in a browser, or right-click it and choose **Open with Live Server**.
3. Use **Authority dashboard**, then **Reset demo data**, to return to a clean demo at any time.

To publish: in the GitHub repository, go to Settings, Pages, and deploy from the main branch root.

## Demo walkthrough

1. Homepage, then **Report a problem**. Submit a complaint with a photo and note the complaint ID.
2. **Track**: enter the ID and see the status.
3. **Authority dashboard**, open the demo dashboard for Raiganj Municipality, select the new complaint, assign a department, set a status with a remark, and add a resolution photo.
4. Back to **Track**: the update appears in the timeline.
5. **Waste collection**: pick a ward, then report a missed collection. It appears in the dashboard.
6. Publish a schedule in the dashboard and see it on the waste page.

## Security and privacy in the prototype

- All user text is escaped before it is displayed, and inputs are validated (length, allowed categories, photo type and size).
- Spam basics: a hidden honeypot field, a rate limit of 5 reports per hour with a short cooldown, and duplicate detection.
- No phone numbers or addresses are collected or shown. Users are asked to use public landmarks.
- Demo access to the dashboard is **not security**. It only lets the prototype be demonstrated. Real protection needs server-side accounts.

## Roadmap to a real platform

Recommended next step: **Supabase** (Postgres database, authentication, image storage and row-level security), which needs no custom server.

1. Citizen accounts (phone or email sign-in) and officer accounts issued and verified by each municipality or panchayat, with role-based access.
2. Move complaints, updates and photos from browser storage to the database. Keep the function names in `data.js`.
3. Server-side rate limiting and moderation, and notifications by SMS or WhatsApp.
4. Real ward and locality data for Uttar Dinajpur, verified with the municipalities.
5. Map pin selection, Bengali and Hindi language support, and panchayat onboarding.
6. Pilot with one municipality and real, attributed information.

## Licence and credits

Originally Amar Kolkata. Evolved into JanSetu for the Seva First Innovation Challenge.

features to be updated

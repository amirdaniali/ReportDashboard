# Contractor Report Review Dashboard: Specification
Updated 2026-12-21. Status markers: [done] in the front end, [planned] not built.

## 1. Goal
Replace emailed PDF reports with a dashboard where contractors read reports for their assigned projects.

## 2. Users and rules
- One account is one unique user. Accounts are not shared
- A contractor has many projects. A project has many reports
- Everything is view only. Contractors cannot close or comment on non-compliances (NCs)
- No notifications

## 3. Functional requirements
| ID | Requirement | Status |
|----|-------------|--------|
| F1 | Dashboard lists the newest reports (5 by default, configurable), or an empty message | done |
| F2 | Dashboard lists all NCs, each linked to `#/reports/{id}#report-text` | done |
| F3 | Total NC count (all statuses), cached in the browser per contractor | done |
| F4 | Photos, plans, sketches and engineer files appear only when present | done |
| F5 | Any PDF can be previewed with pdf.js (page navigation, zoom) | done |
| F6 | Report PDF and attachments have download links | done |
| F7 | NC section always shows, with defaults for empty values | done |
| F8 | Contractors see only assigned projects | display filter only; server enforcement planned |
| F9 | Visit details: client, project ID, location, date, duration, weather, observer, engineer, principal. Empty values are hidden | done |
| F10 | Central settings file for name, limits, data source, theme and custom CSS | done |
| F11 | Sign-in | planned |

## 4. Data model
- Project: id, name, number? (project ID), clientName?, location?
- Report: id, projectId, title, visitDate (yyyy-mm-dd), text, pdfUrl?, observer?, engineer?, principal?, durationMinutes?, weather?, photos[], plans[], sketches[], engineerFiles[], nonCompliances[]
- Attachment: name, url
- NonCompliance: id, description, severity, status (`Open` or `Closed`), dueDate

NC defaults: "No description provided", "Unrated", "Open", "Not set". Placeholders are not counted.

Report text outline: `A.` headings, `1.` items, `a.` sub-items, one per line.

## 5. Non-functional requirements
Blue and orange cloud console style, responsive, keyboard accessible, clear loading and error states, swappable data source.

## 6. Architecture
React 18, TypeScript, Vite 6, React Router 7 (hash routing), pdfjs-dist 4.10.38. The UI reads data only through `ReportRepository`, backed by mock data, a local JSON file or an HTTP API.

## 7. Backend [planned]
ASP.NET Core 8 (or a newer long-term support release), a database and file storage. No .NET code exists yet.

- `GET /api/me/projects` returns Project[]
- `GET /api/me/reports` returns Report[] for assigned projects only
- `GET /api/reports/{id}` returns a Report, or 404 (not used by the front end yet)

Rules:
- Identify the contractor from the sign-in token or cookie, never from a parameter
- Return absolute, short-lived file URLs
- Allow the app's origin with CORS, including credentials for API calls
- Send `Content-Disposition: attachment` for cross-origin downloads

## 8. Hosting
The demo is static, on GitHub Pages. It has no sign-in: never publish real contractor or client data there.

## 9. Open decisions
Sign-in provider, database, file storage, how reports enter the system (engineer upload or email import), and where the API is hosted.

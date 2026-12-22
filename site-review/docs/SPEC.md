# Contractor Report Review Dashboard: Specification

## 1. Goal
Replace "PDF by email" with a dashboard. Contractors browse reports for their assigned projects and can still open the PDF.

## 2. Data model
- Contractor *—* Project (a contractor has many projects)
- Project 1—* Report
- Report: id, projectId, title, visitDate, text?, pdfUrl?, photos[], plans[], sketches[], engineerFiles[], nonCompliances[]
- Attachment: name, url
- NonCompliance: id, description, severity, status, dueDate

## 3. Functional requirements
| ID | Requirement |
|----|-------------|
| F1 | Home shows the 5 newest reports at most, or an empty message |
| F2 | Home lists every non-compliance (NC), linked to `/reports/{id}#report-text` |
| F3 | Home shows the total NC count, cached in the browser per contractor |
| F4 | Report page shows photos, plans, sketches, engineer files and text only when present |
| F5 | PDF is shown on request, only if one exists |
| F6 | Non-compliances section always shows; empty lists and missing fields get defaults |
| F8 | Any PDF (report or attachment) can be previewed in the browser with pdf.js: page navigation and zoom |
| F9 | The report PDF and every attachment have a download link |
| F7 | A contractor sees only their assigned projects |

Defaults: description "No description provided", severity "Unrated", status "Open", due date "Not set". An empty list reads "No non-compliances recorded". Placeholders are never counted in the total. The total includes all statuses.

Cloud file URLs must allow the app's origin (CORS) for preview, and send `Content-Disposition: attachment` for cross-origin downloads.

## 4. Non-functional requirements
Blue and orange cloud console style: top bar, side navigation, tables and status chips.
Responsive, keyboard accessible, clear loading and error states, data source swappable by configuration.

## 5. Architecture
React 18 + TypeScript (Vite) → `ReportRepository` → mock, local JSON, or ASP.NET Core 8 API → database and file storage (Azure Blob, S3 or disk).

## 6. API contract (backend, next phase)
- `GET /api/me/projects` → Project[]
- `GET /api/me/reports` → Report[] (only assigned projects)
- `GET /api/reports/{id}` → Report, or 404 if not found or not assigned

The contractor identity comes from the auth token, never from a query parameter. File URLs are short-lived signed URLs.

## 7. Preparations
- Install Node 20+ and the .NET 8 SDK
- Choose sign-in (e.g. Entra ID or ASP.NET Identity)
- Choose a database (SQL Server or PostgreSQL) and file storage
- Collect sample PDFs and define how reports enter the system (engineer upload or email import)
- Confirm how PDF contents map to the report fields

## 8. Decisions
- NCs are view only: contractors cannot close or comment on them
- No notifications
- One contractor account is one unique user; accounts are not shared

## 9. Phases
1. Front end with dummy data (this delivery)
2. .NET API, database, authentication
3. File storage, report ingestion, notifications

## 10. Visit details
Project: number (project ID), client name, location. Report: observer, engineer, principal, duration, weather. All optional; empty fields are hidden.

## 11. Demo hosting
GitHub Pages serves the static demo with dummy data. It has no sign-in, so real contractor data must not be published there.

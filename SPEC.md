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
| F7 | A contractor sees only their assigned projects |

Defaults: description "No description provided", severity "Unrated", status "Open", due date "Not set". An empty list reads "No non-compliances recorded". Placeholders are never counted in the total. The total includes all statuses.

## 4. Non-functional requirements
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

## 8. Open questions
Can contractors respond to or close NCs? Should they be notified of new reports? Can several people share one contractor account?

## 9. Phases
1. Front end with dummy data (this delivery)
2. .NET API, database, authentication
3. File storage, report ingestion, notifications

# Handoff notes (2026-12-21)

## Where things stand
- Front end works with five sample reports across two projects
- `npm run build` passes
- .NET backend not started

## Check first
- Both grading photos (`web/public/images/r2-1.jpg`, `r2-2.jpg`) exist and suit the report
- The GitHub Actions run is green and the live site loads

## Known limits
- No automated tests
- No sign-in; project filtering happens in the browser only
- `api` mode has never run against a server
- Build warns about `config.js` (intentional) and a chunk over 500 kB (could lazy-load the PDF viewer)
- Photo credits are shown as a raw JSON file
- `web/.env.example` is obsolete; `config.js` replaced it. Delete it

## Suggested next steps
1. Settle the open decisions in SPEC section 9
2. Create the ASP.NET Core API with the SPEC section 7 endpoints, serving the sample data first
3. Add sign-in and server-side access checks
4. Add database, file storage and report upload
5. Add tests for `lib/helpers.ts` and API access rules

## Resuming with an AI assistant
Attach this file, `SPEC.md`, `README.md` and a zip of the project (without `node_modules` and `dist`). Say which next step you want, and paste any terminal errors in full.

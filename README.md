# Contractor report review dashboard
Front-end demo with dummy data. See `docs/SPEC.md` (requirements) and `docs/HANDOFF.md` (status and next steps).

## Run (Node 20 or newer)
    cd web
    npm install
    npm run dev        # development
    npm run build      # type check and build into web/dist
    npx vite preview   # view the build

## Settings
Edit `web/public/config.js`: site name, subtitle, recent report limit, PDF zoom, photo credits, data source, API URL, contractor ID, colors, font, custom CSS. Everything in it is public.

## Data sources (`dataSource`)
- `mock`: `web/src/data/mockData.ts`
- `local`: `web/public/data/db.json`
- `api`: `apiUrl` (see SPEC section 7; untested, no server yet)

For another source, implement `ReportRepository` in `web/src/data/repository.ts` and add it to `sources`.

## Add a report
Add it to `mockData.ts` (and `db.json` for `local`), put its PDF in `web/public/reports/` and pictures in `web/public/images/`. Use paths starting with `/`.

## Layout (`web/src`)
- `main.tsx`, `App.tsx`: startup, layout, routes, data loading
- `config.ts`: reads `config.js`
- `types.ts`: data shapes
- `data/`: sources and dummy data
- `lib/`: defaults and formatting, NC cache, loading hook
- `pages/`: dashboard and report
- `components/`: PDF viewer, report text formatter
- `styles.css`: all styling

## Deploy
Push to `main`. `.github/workflows/deploy.yml` builds `web` and publishes it. In the repository, set Settings > Pages > Source to GitHub Actions. Commit `web/package-lock.json`.

## Sample assets
- Pictures: `node web/scripts/get-images.mjs` downloads missing ones from Wikimedia Commons and records credits. Check each license before publishing.
- Data and PDFs: `tools/generate_sample_data.py`

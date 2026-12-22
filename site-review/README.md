# Site report review

## Run
    cd web
    npm install
    npm run dev

## Switch data source
Copy `.env.example` to `.env`, then set `VITE_DATA_SOURCE`:
- `mock` (default): `src/data/mockData.ts`
- `local`: `public/data/db.json`
- `api`: `VITE_API_URL` (the .NET API or a cloud gateway; see docs/SPEC.md section 6)

To add another source (Firebase, SharePoint...), implement `ReportRepository` in `src/data/repository.ts`.

## Layout
- `types.ts`: data shapes
- `data/`: sources and dummy data
- `lib/helpers.ts`: defaults, sorting, formatting
- `lib/ncCache.ts`: cached NC total
- `lib/useAsync.ts`: loading and error state
- `pages/`: Home and Report

The NC cache is for fast display only. Fresh data always replaces it.

## Settings
Edit `web/public/config.js` for the site name, limits, data source, colors, font and custom CSS. It replaces the `.env` settings described above.

## Missing pictures
Run `node web/scripts/get-images.mjs`. It downloads only the files that are missing.

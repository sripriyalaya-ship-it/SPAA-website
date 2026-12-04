# Sri Priyalaya Arts Academy – Website

## 1. Run locally
Install Node.js (nodejs.org, LTS). In this folder: `npm install` then `npm run dev` and open the address shown.

## 2–5. Update content
Open **src/data/academyContent.ts** in any text editor. Everything is there: intro, About, Activities, Journey, Gallery, Events, Contact, Social links. Replace every `[PLACEHOLDER]`. Keep the quotes and commas.
- **Photos:** put the file in `public/images/<folder>/` (e.g. `gallery/cultural-performance-01.webp`), then use `'/images/gallery/cultural-performance-01.webp'` in the content file.
- **Events:** copy one `{ ... }` block in `events`, paste after it, edit.
- **Contact:** fill address, phone (e.g. `+91...`), email, whatsapp (digits only, e.g. `919876543210`), mapsUrl, social.
- **Videos:** add YouTube IDs to `videos`.
- **Logo:** replace `public/images/logo/spaa-logo.svg` (a temporary placeholder) and `public/favicon/favicon.svg`. Colours: top of `src/styles/main.css`.

## Converting photos to WebP
Free: squoosh.app (set WebP, quality ~75, resize to 1600px wide hero / 1200px gallery / 600px thumbnail). Targets: hero 150–300 KB, gallery 80–180 KB, thumbnails 30–80 KB.

## 6. Build
`npm run build` → output in `dist/`.

## 7. Publish on Netlify
Push this folder to GitHub → Netlify → Add new site → Import from Git. Build command `npm run build`, publish directory `dist` (already in netlify.toml). Contact form uses Netlify Forms automatically (view submissions in the Netlify dashboard under Forms).

## 8. Connect sripriyalaya.in
Netlify → Domain management → Add custom domain → follow the DNS instructions at your domain registrar. HTTPS is enabled automatically.

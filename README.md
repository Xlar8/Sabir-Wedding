# Sabir Khan & Tayyaba – Wedding Invitation

One site, two invitations:

- Nikah (selected guests): `https://YOURDOMAIN/?invite=nikah`
- Walima (general list):   `https://YOURDOMAIN/?invite=walima`
- No/unknown parameter: a neutral landing page (no event details).

## Edit content
Everything is in `src/config.js`: events, dates, venues, map links, family names, phone numbers, music file, gallery.
- Music: `public/audio/WI audio.mp3` (loops; starts when the guest taps "Open Invitation"; a mute button appears top-right).
- Real photos for the gallery: put files in `public/images/` and add `image: 'images/name.jpg'` to a gallery item.

## Run / deploy
    npm install
    npm run dev        # local preview
    npm run build      # outputs ./dist  → upload dist/ to Netlify, Vercel, Cloudflare Pages, GitHub Pages or any static host

## Privacy note
The two links separate the experiences but are NOT secure access control. Both invitations' text is inside the same JavaScript bundle, and anyone can edit the URL parameter or forward a link.

## GitHub Pages
Pushing to `main` builds and deploys automatically (Settings → Pages → Source: GitHub Actions).
Links: `https://<user>.github.io/<repo>/?invite=nikah` and `?invite=walima`.

# Rama Nama V2.0 preview

The preview uses Next.js 16.3.0 and React 19.2.8. The public route remains `/ramanama`. The BSFIK typography remains in use. The preview applies the V2.0 ivory, terracotta, and earth tones to Rama Nama.

## Implementation map

| Area | Files |
|---|---|
| Home, navigation, practice, media | `app/ramanama/practice-app.js`, `media.js`, `rama.css` |
| Persistent audio and local reading progress | `app/ramanama/layout.js`, `recording-player.js`, `storage.js` |
| Masters, journeys, daily offering, and study | `app/ramanama/enhancements.js`, `enhancement-view.js`, `chalisa.js` |
| Library selection, source details, and bookmarks | `app/ramanama/library-view.js`, `content/library/catalogue.mjs`, `content/library/research.json` |
| SEO, installation, and offline shell | `app/ramanama/[[...screen]]/page.js`, `app/sitemap.js`, `public/ramanama/sw.js`, `public/ramanama/manifest.webmanifest` |
| Artwork and provenance | `public/ramanama/artwork/`, `content/rama-artwork-register.json` |
| Validation | `scripts/check-rama-release.mjs`, `.github/workflows/rama-release-checks.yml`, existing scheduled library audit |

## Artwork

The built-in ImageGen tool produced original miniature-inspired artwork with warm ivory, restrained terracotta and muted gold. The briefs covered Sri Rama holding his bow in a forest, Hanuman alone in prayer, Hanuman before Rama, Rama with Sita and Lakshmana and Hanuman, Tulsi beads, a palm-leaf manuscript, Rama meeting Bharata, and seven scenes for the Kanda pages. Prompts asked for clear faces and hands, dignified compositions, and no lettering or watermarks. The social preview combines the Rama illustration with the existing BSFIK diya. Responsive 720px and 1200px AVIF and WebP files are registered with alt text, sizes, and BSFIK's approval for website use on 28 November 2026. Historical portraits and covers remain dependent on exact-edition and image permissions.

## Content and rights

The library preserves record IDs and detail URLs. Exact HTML and identified archive documents appear as readings. General directories have their own source-listings page. Print references have a separate bibliography, and entries without sources retain an unavailable page at their prior address. At this build, the 108-entry inventory has 43 item-level reading links, 33 source listings, 24 print references, and eight unresolved records. No external PDF is copied or marked as a verified download.

The on-site player uses the two local catalogue tracks with recorded Creative Commons credits. External catalogue audio streams through the shared site player after a user presses Play, with a publisher link available. Watch retains the consent-based YouTube interaction with an external fallback. Review the existing local recordings, YouTube embeddability and archive attributions before public release.

The daily offering starts with seven original reflections and uses 28 November 2026 as its epoch. It rotates using the reader’s local calendar date and the inventory order. Update the inventory through editorial review. The five journeys show their available reading modules. The 43-part Chalisa reader carries the source and an editorial-review label. Production builds show the source guide unless built with `RAMA_EDITORIAL_PREVIEW=1`. Masters use text-led profiles while portrait rights are pending.

## Storage and rollback

Existing sessions remain in the same IndexedDB object store. New optional reading fields are read with defaults. Backup version 2 adds favourites, bookmarks, reading status, and journey progress. The importer accepts version 1 and version 2. Export before switching to an older deployment. Keep the previous Vercel build available for rollback. It can still read original practice fields from IndexedDB. Because the older app accepts version 1 backups, retain an earlier export if restoring to that app is required.

The site’s canonical start URL remains `/ramanama`. The service worker checks exact root or subtree boundaries and ignores other navigation. Before public release, confirm app installation and storage behaviour on Android Chrome and iOS Safari, including lock screen, incoming calls, offline audio and eviction.

## Preview and release checks

Run `node scripts/check-rama-release.mjs`, set `RAMA_EDITORIAL_PREVIEW=1` for a local editorial preview, run `npm run build`, then `npm run start -- --port 3000`. The preview is at [localhost](http://localhost:3000/ramanama).

The live BSFIK Rama Nama baseline returned HTTP 200 and the title Rama Nama | BSFIK. The production build and ESLint passed. HTTP checks verified 38 unique titles and canonicals, noindex rules, sitemap exclusions, and the main BSFIK navigation. Local Chrome confirmed home reflow at 320, 375, 430, 768, and 1440 CSS pixels, with the portrait selected at 430 × 932. Browser checks covered 108-tap completion, quiet and pause state after refresh, undo, concurrent finalisation across tabs, persistent audio, click-to-load video, bookmarks, verse selection, dark mode, and larger text. Offline Chrome checks covered the chant shell, daily offering, opt-in recording playback, a 206 byte-range response, and eviction detection. The home HTML referenced 11 script chunks, estimated at 221 KiB in gzip. Representative light and dark text pairs measured 4.82:1 to 12.64:1. Representative screenshots are saved under `out/ramanama-v2-review/`. WCAG evaluation, real-device tests, a comparable field performance baseline, and a Vercel preview remain release checks.

Public release also requires expert text review, exact sources for remaining library listings, any additional Guru recording and portrait permissions, and approval for further translated or quoted material. Institutional outreach and recurring editorial ownership require BSFIK participation. The existing monthly source-link check remains scheduled in the repository.

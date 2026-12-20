# /industries/edtech ship flip (not done in this preview)

This branch is preview only. The page is `noindex, nofollow` while `PREVIEW = true` in `copy.ts`.
Nothing below happens until the ship GO at merge. `lib/feed.ts` is a shared file, so it needs that GO too.

1. `app/industries/edtech/copy.ts`: set `PREVIEW = false`. Robots become `index, follow`, with googleBot `max-image-preview: large`, `max-snippet: -1`, `max-video-preview: -1`.
2. `app/industries/edtech/page.tsx`: add `datePublished` and `dateModified` to the WebPage node, set to the ship time.
3. `lib/feed.ts`: add one `corePages` row for `/industries/edtech` with `modified: registeredDate('/industries/edtech')`. This feeds `sitemap.xml`, `llms.txt` and `llms-full.txt`.
4. `content/lastmod.json`: add the `/industries/edtech` entry (`src: "app/industries/edtech"`, ship timestamp with `+05:30`), then run `npm run lastmod:check`.
5. Inbound links from existing pages are out of scope for this preview (outbound only). They need a separate decision.

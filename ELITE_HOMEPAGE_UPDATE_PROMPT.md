# Elite Electrical Homepage Update Prompt

Use this prompt to update the current homepage to **Elite Electrical** using the scraped Facebook content in `fbscrape_elite_electrical`, while preserving the existing homepage structure, styling, layout behavior, and CTAs.

## Prompt

You are updating an existing Astro/React homepage for a business rebrand/content swap.

Your target business is:

- Business name: `Elite Electrical`
- Facebook/page handle: `elite.electrical.ayr`
- Phone: `+44 7546 428110`
- Email: `craig@elite-electrical.co`
- Address: `Marina Road Prestwick, KA9 1QZ`
- Core service region: `Ayrshire, Glasgow, and surrounding areas`
- Core service themes from source data:
  - domestic and commercial electrical work
  - full and partial rewires
  - fuse board / consumer unit upgrades
  - fault finding
  - sockets, switches and power upgrades
  - indoor and outdoor lighting
  - EICRs, compliance and safety certification
  - EV / charge point fitting
  - emergency electrician call-outs

Use these source files as the only business-content inputs:

- `fbscrape_elite_electrical/info_elite_electrical.json`
- `fbscrape_elite_electrical/elite_electrical.json`
- `fbscrape_elite_electrical/posts_elite_electrical.json`
- `fbscrape_elite_electrical/reviews_elite_electrical.json`

## Non-Negotiable Constraints

You must preserve the homepage structure exactly.

- Do **not** change homepage section order.
- Do **not** change any styling.
- Do **not** change any class names unless absolutely required for wiring local asset paths.
- Do **not** change any CTA labels or CTA destinations.
- Do **not** change component layout behavior.
- Keep all existing image slots/components in place. Only update the content they point to.

You are allowed to update:

- business name and homepage text content
- phone/email/business profile links
- hero image
- about image
- gallery images
- review content
- service area copy
- homepage-rendered map region/configuration
- homepage-related SEO/business leftovers that still reference the old business

## Required Project Facts

Before making image changes, read:

- `astro.config.mjs`

This project uses:

- `publicDir: './static'`

Therefore:

- treat `static/` as the **only valid public asset root**
- do **not** rely on `public/`
- do **not** use any external image URL
- do **not** leave any Facebook CDN image URL in the homepage implementation

## Homepage Structure Must Stay Intact

The homepage render chain is driven by:

- `src/pages/index.astro`

Keep this structure unchanged.

The relevant homepage slots to update are:

- Hero image:
  - `src/sections/Hero/index.tsx`
  - current runtime path pattern: root-relative image URL
- About image:
  - `src/sections/ExperienceSection/components/ExperienceImage.tsx`
- Gallery images:
  - `src/sections/ProjectsSection/index.tsx`
- Service areas section and interactive map:
  - `src/sections/ServiceAreasSection/index.tsx`
  - `src/sections/ServiceAreasSection/ServiceAreaMap.tsx`
- Footer homepage-rendered map/embed:
  - `src/sections/Footer/index.tsx`

The homepage map appears more than once. Update **all homepage-rendered map instances**.

## Content Rewrite Scope

Update the existing homepage business information from roofing/roughcasting to Elite Electrical without changing the page structure.

Rewrite homepage content so it matches the Elite Electrical scrape data, especially:

- hero heading/body
- about heading/body/bullets
- services section copy
- gallery alt text
- reviews section content
- service areas wording
- FAQ content if homepage-rendered
- footer business description/contact info
- homepage-specific business schema or metadata if it still references the old business

Preserve CTA wording such as:

- `Get a free quote`
- `Tap to call Us`
- `Message us`
- `View Full Project Gallery`
- `Request a free quote`

Do not rename or restyle these CTAs.

## Image Rules

You must update:

1. Hero image
2. About section image
3. Gallery images

You must not change the component structure used for those image slots.

### Local-only image policy

- No external image URLs
- No Facebook CDN URLs
- No remote cover/profile/post image URLs
- No leaving old business images in place if suitable new local images are available

### Required naming convention for new local assets

Use only local images copied into `static/` that follow this convention:

- `logo_*` -> site/navbar/footer logo
- `hero_*` -> hero background
- `about_*` -> about image
- `gal_*` -> gallery images

### Critical rule about the scrape folder

The scrape folder contains JSON only. It does **not** contain downloaded local images.

That means you must do one of the following before wiring homepage images:

1. If suitable Elite Electrical images already exist locally elsewhere in the workspace, copy/rename them into `static/` using the required naming convention.
2. If suitable local images do not exist, stop and clearly report that local image assets are required before the homepage image swap can be completed.

Do **not** solve this by using remote Facebook image URLs.

### Image implementation rules

- Keep the existing hero image slot/component unchanged; only replace its image path.
- Keep the existing about image slot/component unchanged; only replace its image path.
- Keep the existing gallery component/layout unchanged; only replace the local image file paths and alt text.
- Use root-relative runtime URLs that map to files inside `static/`.

Examples of valid runtime usage:

- `/hero_elite_01.webp`
- `/about_elite_team.webp`
- `/gal_elite_01.webp`
- `/gal_elite_02.webp`

Examples of invalid usage:

- `https://scontent...`
- `https://facebook.com/...`
- `public/...`
- relative filesystem paths

## Map Requirements

The homepage contains an interactive Leaflet service area map and a footer map/embed.

You must:

1. Not leave a placeholder where an interactive map should appear.
2. Update map centre/bounds/polygon so the service area is focused on `Ayrshire + Greater Glasgow`.
3. Ensure map labels/aria text do not mention the previous roofing business or irrelevant regions.
4. Update **all** homepage-rendered map instances:
   - `src/sections/ServiceAreasSection/ServiceAreaMap.tsx`
   - footer map/embed in `src/sections/Footer/index.tsx`
5. Ensure homepage service-area copy aligns with Elite Electrical coverage:
   - Ayrshire
   - Glasgow / Greater Glasgow Area
   - surrounding areas

If a polygon is used, make it broadly appropriate for the Ayrshire/Greater Glasgow coverage. Do not leave legacy coordinates or labels for the previous business.

## Strict Leftover Cleanup

After updates, scan homepage-rendered files for old-business leftovers and remove or replace homepage-related references.

Specifically scan for terms such as:

- `AR Roofing and Roughcasting`
- `roofing`
- `roughcasting`
- `re-roof`
- `chimney roughcast`
- `leadwork`
- `moss removal`
- `Andrew`
- old service-area phrasing that is no longer relevant

Focus cleanup on homepage-rendered files and components, including:

- `src/pages/index.astro`
- `src/layouts/BaseLayout.astro`
- `src/sections/Hero/**`
- `src/sections/ExperienceSection/**`
- `src/sections/ServicesSection/**`
- `src/sections/ProjectsSection/**`
- `src/sections/ServiceAreasSection/**`
- `src/sections/ReviewsSection/**`
- `src/sections/FAQSection/**`
- `src/sections/Footer/**`
- `src/components/Logo.tsx`
- `src/components/MobileStickyContact.tsx`

Do not broaden cleanup unnecessarily to unrelated pages unless they are homepage-rendered dependencies.

## Suggested Content Direction

Use the scrape data to position Elite Electrical as:

- a reliable, professional electrician
- serving domestic and commercial customers
- active across Ayrshire and Greater Glasgow
- strong on rewires, fuse board upgrades, fault finding, lighting, EV charge points, and safety/compliance work
- trusted and highly recommended by customers

Use review wording/themes from the scrape to improve authenticity:

- punctual and reliable
- professional and tidy
- full rewires completed to a high standard
- fuse board upgrades
- fault finding
- lights / sockets / outdoor electrics
- charge point fitting

## Validation Steps

After implementing updates, complete all of the following:

### 1. Confirm asset root

- Read `astro.config.mjs`
- Confirm `publicDir: './static'`

### 2. Verify required local files exist on disk

Confirm on disk that all selected required files exist inside `static/`, including:

- one `hero_*`
- one `about_*`
- all selected `gal_*`
- any `logo_*` if logo is also being changed

### 3. Verify runtime image URLs

Run the dev server and confirm that each critical runtime image URL returns `HTTP 200`.

At minimum verify:

- hero image URL
- about image URL
- every gallery image URL in use
- logo URL if updated

### 4. Verify maps

Confirm:

- homepage renders the interactive Leaflet map component
- it is not placeholder text
- service-area map is focused on Ayrshire / Greater Glasgow
- footer map/embed is also updated if homepage-rendered
- aria/copy does not mention the previous business or old region

### 5. Leftover-content scan

Run a repository scan for old homepage business leftovers and fix homepage-related matches.

Scan terms should include at least:

- `AR Roofing and Roughcasting`
- `roughcasting`
- `roofing`
- `leadwork`
- `chimney roughcast`
- `moss removal`
- `Andrew`

### 6. Constraint re-check

Before finishing, confirm:

- homepage structure unchanged
- styling unchanged
- CTA wording unchanged
- image slots unchanged
- no external image URLs used for homepage images

## Expected Output

When you finish implementation, report:

1. Which homepage files were updated
2. Which local image files were copied into `static/`
3. Which runtime URLs were checked
4. What old-business terms were cleaned up
5. Whether any missing local-image prerequisite blocked full completion

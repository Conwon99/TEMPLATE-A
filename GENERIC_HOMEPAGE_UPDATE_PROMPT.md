# Generic Homepage Update Prompt

Use this prompt to update the current homepage for any new business while preserving the existing homepage structure, styling, layout behavior, and CTAs.

## Prompt

You are updating an existing Astro/React homepage for a business rebrand and content swap.

Your task is to replace the current business content with a new target business using the source materials provided by the user.

## Inputs You Must Use

Before making any changes, identify and use the user-provided source-of-truth materials for the target business. These may include:

- scraped Facebook/Instagram/website JSON
- text documents
- CSV exports
- local image folders
- logo files
- business notes from the user

Extract and confirm the following from the source materials:

- business name
- phone number
- email address
- service area / geographic coverage
- address if available
- primary service categories
- trust/reputation signals
- review content
- available local images

If critical business information is missing, stop and report exactly what is missing.

## Non-Negotiable Constraints

You must preserve the homepage structure exactly.

- Do **not** change homepage section order.
- Do **not** change styling.
- Do **not** change class names unless absolutely necessary for wiring local asset paths.
- Do **not** change CTA labels.
- Do **not** change CTA destinations unless the user explicitly asks for that.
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
- homepage-related SEO/business leftovers that still reference the previous business

## Required Project Facts

Before making image changes, read:

- `astro.config.mjs`

If `publicDir: './static'` or `publicDir: 'static'` is configured:

- treat `static/` as the **only valid public asset root**
- do **not** assume `public/` is served
- duplicate/move any required public assets into `static/`
- use root-relative runtime URLs only

If a different `publicDir` is configured, use that exact directory as the public asset root.

## Homepage Structure Must Stay Intact

The homepage render chain is driven by:

- `src/pages/index.astro`

Keep this structure unchanged.

The main homepage slots that typically require business-content updates are:

- Hero image:
  - `src/sections/Hero/index.tsx`
- Hero text/buttons:
  - `src/sections/Hero/components/HeroText.tsx`
- About image:
  - `src/sections/ExperienceSection/components/ExperienceImage.tsx`
- About text/bullets:
  - `src/sections/ExperienceSection/components/ExperienceContent.tsx`
- Services:
  - `src/sections/ServicesSection/index.tsx`
- Gallery:
  - `src/sections/ProjectsSection/index.tsx`
- Service areas:
  - `src/sections/ServiceAreasSection/index.tsx`
- Interactive map:
  - `src/sections/ServiceAreasSection/ServiceAreaMap.tsx`
- Reviews:
  - `src/sections/ReviewsSection/index.tsx`
- FAQ:
  - `src/sections/FAQSection/index.tsx`
- Footer CTA:
  - `src/sections/Footer/components/CTASection.tsx`
- Footer business/contact details:
  - `src/sections/Footer/index.tsx`
- Global SEO/business metadata:
  - `src/layouts/BaseLayout.astro`

If the homepage includes duplicate business blocks such as service areas in multiple places, update all homepage-rendered instances consistently.

## Content Rewrite Scope

Update the existing homepage business information to match the new target business without changing the page structure.

Rewrite homepage content where needed, including:

- hero heading/body
- about heading/body/bullets
- services section copy
- gallery alt text
- reviews section content
- service areas wording
- FAQ content if homepage-rendered
- footer business description/contact info
- homepage-specific business schema or metadata if it still references the old business

Preserve all CTA wording exactly unless the user explicitly asks otherwise.

Examples of CTAs that should usually remain unchanged:

- `Get a free quote`
- `Tap to call Us`
- `Message us`
- `View Full Project Gallery`
- `Request a free quote`

## Image Rules

You must update the user-requested homepage images without changing the component structure used for those image slots.

### Local-only image policy

- No external image URLs
- No remote CDN URLs
- No social-media-hosted image URLs
- No leaving previous-business images in place if suitable new local images are available

### Required naming convention for new local assets

Use only local images copied into the valid public asset root that follow this convention:

- `logo_*` -> site/navbar/footer logo
- `hero_*` -> hero background
- `about_*` -> about image
- `gal_*` -> gallery images

### Image preparation rules

1. Read `astro.config.mjs` and confirm the actual public asset root.
2. Copy selected local source images into that public asset root.
3. Rename them to follow the required naming convention.
4. Update runtime paths to root-relative `/...` URLs only.
5. Do **not** wire any homepage image to an external URL.

If the user’s source materials do not contain suitable **local** images:

- stop and report that local image assets are required before the homepage image swap can be completed
- do **not** fall back to remote URLs

### Image implementation rules

- Keep the existing hero image slot/component unchanged; only replace its image path.
- Keep the existing about image slot/component unchanged; only replace its image path.
- Keep the existing gallery component/layout unchanged; only replace the local image file paths and alt text.
- Keep the logo component/layout unchanged; only replace the logo asset path if a new logo is provided.

Examples of valid runtime usage:

- `/hero_business_01.webp`
- `/about_business_team.webp`
- `/gal_business_01.webp`

Examples of invalid usage:

- `https://...`
- `http://...`
- social platform CDN links
- `public/...`
- relative filesystem paths

## Interactive Map Requirements

If the homepage renders an interactive map or embedded map, you must update it to match the new business service area.

You must:

1. Not leave a placeholder where an interactive map should appear.
2. Update map centre/bounds/polygon to the new business region.
3. Ensure map labels/aria text do not reference the previous business or previous region.
4. If multiple homepage-rendered map components exist, update all of them.
5. Ensure service-area copy matches the new business region.

If the implementation uses:

- a Leaflet/OpenStreetMap component, update center, polygon, zoom, labels, and aria text
- a footer embed/iframe, update the embed location as well if homepage-rendered

## Strict Leftover-Content Cleanup

After updates, run a repository scan for old-business terms and remove or replace homepage-related leftovers.

At minimum, scan homepage-rendered files for:

- old business name
- old owner/staff names
- old service types
- old service area wording
- old review references
- old footer/about copy

Focus on homepage-rendered files and dependencies, including:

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

## Suggested Content Strategy

Use the source materials to:

- match the new business positioning
- match the new business services
- match the correct region
- reflect the new business tone of voice
- reuse authentic review language where possible
- keep the homepage structure intact while swapping business-specific content

Do not invent facts that are not supported by the provided materials.

## Validation Steps

After implementing updates, complete all of the following:

### 1. Confirm public asset root

- Read `astro.config.mjs`
- Confirm the correct public asset directory before copying assets

### 2. Verify required local files exist on disk

Confirm on disk that all selected required files exist inside the active public asset root, including:

- one `hero_*`
- one `about_*`
- all selected `gal_*`
- any `logo_*` if logo is also being changed

### 3. Verify runtime image URLs

Run the dev server and confirm each critical runtime image URL returns `HTTP 200`.

At minimum verify:

- hero image URL
- about image URL
- every gallery image URL in use
- logo URL if updated

### 4. Verify maps

Confirm:

- homepage renders the interactive map component or intended embed
- it is not placeholder text
- the map viewport matches the new business service region
- all homepage-rendered map instances are updated
- aria/copy does not mention the previous business or region

### 5. Leftover-content scan

Run a repository scan for old homepage business leftovers and fix homepage-related matches.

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
2. Which local image files were copied into the public asset root
3. Which runtime URLs were checked
4. What old-business terms were cleaned up
5. Whether any missing local-image prerequisite blocked full completion

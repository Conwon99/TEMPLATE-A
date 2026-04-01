# Homepage Structure and Edit Map

This document maps the full homepage (`/`) architecture so you can modify any visible part quickly.

## Image Serving (Confirmed)

- This project is configured to serve public assets from the `static` folder.
- Confirmation source: `astro.config.mjs` sets `publicDir: './static'`.
- That means root-relative image paths like `/hero-bg.webp`, `/logo.webp`, `/projects/fb-project-1.webp`, `/aboutRoof.webp` are served from:
  - `static/hero-bg.webp`
  - `static/logo.webp`
  - `static/projects/fb-project-1.webp`
  - `static/aboutRoof.webp`

## Route and Layout Chain

- Homepage route entry: [`src/pages/index.astro`](src/pages/index.astro)
- Global layout wrapper: [`src/layouts/BaseLayout.astro`](src/layouts/BaseLayout.astro)
  - Injects SEO/meta/schema.
  - Loads global CSS from `src/styles/global.css`.
  - Renders `<slot />` for page content.
  - Also renders floating mobile contact buttons via `MobileStickyContact`.

## Homepage Section Order (Top to Bottom)

Defined in [`src/pages/index.astro`](src/pages/index.astro):

1. `Header`
2. `Hero`
3. `ExperienceSection`
4. `ServicesSection`
5. `ProjectsSection` (Gallery)
6. `ServiceAreasSection`
7. `ReviewsSection`
8. `VideoSection` (currently returns `null`)
9. `FAQSection`
10. `CTASection`
11. `Footer`

## Component Tree by Section

### 1) Header/Nav

- [`src/sections/Header/index.tsx`](src/sections/Header/index.tsx)
  - Renders `Navbar`.
- [`src/sections/Navbar/index.tsx`](src/sections/Navbar/index.tsx)
  - Fixed top navbar wrapper.
- [`src/sections/Navbar/components/NavbarContainer.tsx`](src/sections/Navbar/components/NavbarContainer.tsx)
  - Structural container.
- [`src/sections/Navbar/components/NavbarContent.tsx`](src/sections/Navbar/components/NavbarContent.tsx)
  - Top row: logo, phone, quote CTA, mobile menu button.
  - Bottom row: desktop/mobile nav links.
- [`src/sections/Navbar/components/DesktopNav.tsx`](src/sections/Navbar/components/DesktopNav.tsx)
  - Links: Home, About, Services (dropdown), Projects, Contact.
- [`src/sections/Navbar/components/ServicesDropdown.tsx`](src/sections/Navbar/components/ServicesDropdown.tsx)
  - Dropdown links under Services.

### 2) Hero

- [`src/sections/Hero/index.tsx`](src/sections/Hero/index.tsx)
  - Hero background image + dark gradient overlay.
- [`src/sections/Hero/components/HeroContent.tsx`](src/sections/Hero/components/HeroContent.tsx)
  - Composes title text, CTA button row, rating row.
- [`src/sections/Hero/components/HeroText.tsx`](src/sections/Hero/components/HeroText.tsx)
  - Main hero heading/body text.
  - Buttons: `Tap to call Us`, `Message us`.

### 3) Experience Section

- [`src/sections/ExperienceSection/index.tsx`](src/sections/ExperienceSection/index.tsx)
  - Two-column layout.
- Left:
  - [`src/sections/ExperienceSection/components/ExperienceImage.tsx`](src/sections/ExperienceSection/components/ExperienceImage.tsx)
  - [`src/components/Badge.tsx`](src/components/Badge.tsx) for the `30+` overlay.
- Right:
  - [`src/sections/ExperienceSection/components/ExperienceContent.tsx`](src/sections/ExperienceSection/components/ExperienceContent.tsx)
  - [`src/sections/ExperienceSection/components/RatingDisplay.tsx`](src/sections/ExperienceSection/components/RatingDisplay.tsx)

### 4) Services Section

- [`src/sections/ServicesSection/index.tsx`](src/sections/ServicesSection/index.tsx)
  - Heading and six cards.
- [`src/sections/ServicesSection/components/ServiceCard.tsx`](src/sections/ServicesSection/components/ServiceCard.tsx)
  - Reusable card layout with icon, title, text, arrow.

### 5) Projects/Gallery Section

- [`src/sections/ProjectsSection/index.tsx`](src/sections/ProjectsSection/index.tsx)
  - Label: `Gallery`
  - Heading: `See Our Roofing and Roughcasting Work`
  - 6 image tiles linking to full image
  - CTA: `View Full Project Gallery`

### 6) Service Areas Section

- [`src/sections/ServiceAreasSection/index.tsx`](src/sections/ServiceAreasSection/index.tsx)
  - Heading/content + toggleable locations list.
  - Left: locations list.
  - Right: map container.
- [`src/sections/ServiceAreasSection/ServiceAreaMap.tsx`](src/sections/ServiceAreasSection/ServiceAreaMap.tsx)
  - Leaflet + OpenStreetMap tiles + service polygon overlay.

### 7) Reviews Section

- [`src/sections/ReviewsSection/index.tsx`](src/sections/ReviewsSection/index.tsx)
  - Section title and horizontal carousel cards.
  - Contains review data array inline.

### 8) Video Section

- [`src/sections/VideoSection/index.tsx`](src/sections/VideoSection/index.tsx)
  - Returns `null` (no visual output on homepage currently).

### 9) FAQ Section

- [`src/sections/FAQSection/index.tsx`](src/sections/FAQSection/index.tsx)
  - FAQ heading + list + FAQ schema.
- [`src/sections/FAQSection/components/FAQItem.tsx`](src/sections/FAQSection/components/FAQItem.tsx)
  - Expand/collapse item UI.

### 10) CTA Section

- [`src/sections/Footer/components/CTASection.tsx`](src/sections/Footer/components/CTASection.tsx)
  - Heading, descriptive copy.
  - Buttons for quote request and phone.

### 11) Footer

- [`src/sections/Footer/index.tsx`](src/sections/Footer/index.tsx)
  - Four-column footer (about, quick links, contact, Google Business).
  - Includes embedded Google Maps iframe.
  - Includes extra expandable homepage content and service areas below:
    - [`src/sections/HomepageContentSection/index.tsx`](src/sections/HomepageContentSection/index.tsx)
    - [`src/sections/ServiceAreasSection/index.tsx`](src/sections/ServiceAreasSection/index.tsx) (rendered again)
  - Copyright row.

## Content-to-File Map (What to Edit)

### Navbar / Header content

- Logo alt/name and logo image source:
  - [`src/components/Logo.tsx`](src/components/Logo.tsx)
- Phone and quote CTA labels in top bar:
  - [`src/sections/Navbar/components/NavbarContent.tsx`](src/sections/Navbar/components/NavbarContent.tsx)
- Main nav items (`Home`, `About`, `Services`, `Projects`, `Contact`):
  - [`src/sections/Navbar/components/DesktopNav.tsx`](src/sections/Navbar/components/DesktopNav.tsx)
- Services dropdown entries:
  - [`src/sections/Navbar/components/ServicesDropdown.tsx`](src/sections/Navbar/components/ServicesDropdown.tsx)

### Hero content

- Headline and paragraph:
  - [`src/sections/Hero/components/HeroText.tsx`](src/sections/Hero/components/HeroText.tsx)
- Hero button labels (`Tap to call Us`, `Message us`):
  - [`src/sections/Hero/components/HeroText.tsx`](src/sections/Hero/components/HeroText.tsx)
- Hero rating text (`5/5 ratings`):
  - [`src/sections/ExperienceSection/components/RatingDisplay.tsx`](src/sections/ExperienceSection/components/RatingDisplay.tsx)

### Experience content

- Heading `Looking For Expert Roofing & Roughcasting?`, paragraph, service bullets, `More about us`:
  - [`src/sections/ExperienceSection/components/ExperienceContent.tsx`](src/sections/ExperienceSection/components/ExperienceContent.tsx)
- `30+` badge:
  - [`src/components/Badge.tsx`](src/components/Badge.tsx)

### Services cards content

- Section heading `Our Services`:
  - [`src/sections/ServicesSection/index.tsx`](src/sections/ServicesSection/index.tsx)
- Each service card title/description/icon/URL:
  - [`src/sections/ServicesSection/index.tsx`](src/sections/ServicesSection/index.tsx)
- Shared card layout and arrow icon alt text:
  - [`src/sections/ServicesSection/components/ServiceCard.tsx`](src/sections/ServicesSection/components/ServiceCard.tsx)

### Gallery content

- Section label, heading, gallery image list (alt text + sources), CTA:
  - [`src/sections/ProjectsSection/index.tsx`](src/sections/ProjectsSection/index.tsx)

### Service areas content

- Heading, intro text, location names:
  - [`src/sections/ServiceAreasSection/index.tsx`](src/sections/ServiceAreasSection/index.tsx)
- Map behavior (polygon coordinates, zoom, tiles):
  - [`src/sections/ServiceAreasSection/ServiceAreaMap.tsx`](src/sections/ServiceAreasSection/ServiceAreaMap.tsx)

### Reviews content

- Section title and all review cards text:
  - [`src/sections/ReviewsSection/index.tsx`](src/sections/ReviewsSection/index.tsx)

### FAQ content

- All questions and answers:
  - [`src/sections/FAQSection/index.tsx`](src/sections/FAQSection/index.tsx)
- Expand/collapse behavior and item layout:
  - [`src/sections/FAQSection/components/FAQItem.tsx`](src/sections/FAQSection/components/FAQItem.tsx)

### Quote CTA content

- `Get a free quote today` block heading/body/button labels:
  - [`src/sections/Footer/components/CTASection.tsx`](src/sections/Footer/components/CTASection.tsx)

### Footer content

- Company paragraph, social links, quick links, contact email/phone labels:
  - [`src/sections/Footer/index.tsx`](src/sections/Footer/index.tsx)
- Expanded SEO text (`View All Services & Information`):
  - [`src/sections/HomepageContentSection/index.tsx`](src/sections/HomepageContentSection/index.tsx)
- Footer service areas block:
  - [`src/sections/ServiceAreasSection/index.tsx`](src/sections/ServiceAreasSection/index.tsx)

### Global floating mobile call/message buttons

- Floating bottom-right mobile buttons:
  - [`src/components/MobileStickyContact.tsx`](src/components/MobileStickyContact.tsx)

## Homepage Image Inventory

`source_type` meanings:
- `static` = served from `static` folder
- `external` = loaded from remote URL
- `inline-svg` = drawn in JSX, no image file
- `embed` = iframe source

### Static images used on homepage

- `src/components/Logo.tsx`
  - `/logo.webp` -> `static/logo.webp` (`static`)
- `src/sections/Hero/index.tsx`
  - `/hero-bg.webp` -> `static/hero-bg.webp` (`static`)
- `src/sections/ExperienceSection/components/ExperienceImage.tsx`
  - `/aboutRoof.webp` -> `static/aboutRoof.webp` (`static`)
- `src/sections/ProjectsSection/index.tsx`
  - `/projects/fb-project-1.webp` -> `static/projects/fb-project-1.webp` (`static`)
  - `/projects/fb-project-2.webp` -> `static/projects/fb-project-2.webp` (`static`)
  - `/projects/fb-project-3.webp` -> `static/projects/fb-project-3.webp` (`static`)
  - `/projects/fb-project-4.webp` -> `static/projects/fb-project-4.webp` (`static`)
  - `/projects/fb-project-5.webp` -> `static/projects/fb-project-5.webp` (`static`)
  - `/projects/fb-project-6.webp` -> `static/projects/fb-project-6.webp` (`static`)

### External image files used on homepage

- `src/sections/Navbar/components/NavbarContent.tsx`
  - `https://c.animaapp.com/.../phone.svg` (`external`)
  - `https://c.animaapp.com/.../icon-2.svg` (`external`)
- `src/sections/Hero/components/HeroText.tsx`
  - `https://c.animaapp.com/.../phone.svg` (`external`)
- `src/components/Badge.tsx`
  - `https://c.animaapp.com/.../shape-01.svg` (`external`) x2
- `src/sections/ServicesSection/index.tsx`
  - Service icons passed as external URLs (`external`)
- `src/sections/ServicesSection/components/ServiceCard.tsx`
  - `...shape-02.svg` (`external`) x2
  - `...arrow-01.svg` (`external`)
- `src/sections/Footer/components/CTASection.tsx`
  - `https://c.animaapp.com/.../phone.svg` (`external`)
- `src/sections/Footer/index.tsx`
  - `...facebook.svg` (`external`)
  - `...instagram.svg` (`external`)

### Non-file visuals (homepage)

- Multiple components use inline SVG icons:
  - `HeroText` message icon
  - `RatingDisplay` Google/Facebook icons + stars
  - `FAQItem` expand icon
  - `ServiceAreasSection` toggle chevron
  - `ReviewsSection` arrows + stars
  - Footer Google icon
- `src/sections/Footer/index.tsx` includes Google Maps iframe (`embed`), not a local image.
- `src/sections/ServiceAreasSection/ServiceAreaMap.tsx` uses Leaflet/OpenStreetMap tiles (`embed/remote tiles`) plus polygon drawing.

## Duplicate/Repeated Homepage Blocks

- `ServiceAreasSection` appears twice on the homepage:
  1. Main page flow after gallery (`src/pages/index.astro`)
  2. Again inside footer (`src/sections/Footer/index.tsx`)
- This is why `Service Areas` + map appears twice.

## Quick Edit Checklist (Fastest way to change homepage)

- Change section order: [`src/pages/index.astro`](src/pages/index.astro)
- Change global SEO/canonical/meta/schema: [`src/layouts/BaseLayout.astro`](src/layouts/BaseLayout.astro)
- Replace local homepage images: update files in `static/...` and keep same path, or change `src` in section files.
- Convert external icon URLs to local static files: update `src` values in:
  - [`src/sections/Navbar/components/NavbarContent.tsx`](src/sections/Navbar/components/NavbarContent.tsx)
  - [`src/sections/Hero/components/HeroText.tsx`](src/sections/Hero/components/HeroText.tsx)
  - [`src/components/Badge.tsx`](src/components/Badge.tsx)
  - [`src/sections/ServicesSection/index.tsx`](src/sections/ServicesSection/index.tsx)
  - [`src/sections/ServicesSection/components/ServiceCard.tsx`](src/sections/ServicesSection/components/ServiceCard.tsx)
  - [`src/sections/Footer/components/CTASection.tsx`](src/sections/Footer/components/CTASection.tsx)
  - [`src/sections/Footer/index.tsx`](src/sections/Footer/index.tsx)
- Remove duplicate Service Areas block in footer (if desired):
  - edit [`src/sections/Footer/index.tsx`](src/sections/Footer/index.tsx), remove `<ServiceAreasSection />`.

# Al-Fahad Tourism — PROJECT SPECIFICATION

**Version:** 1.0  
**Status:** Approved project baseline — implementation may begin  
**Project type:** Frontend-only redesign of the Al-Fahad Tourism homepage

---

## 1. Project goal

Build a new, independent frontend for **Al-Fahad Tourism** from an empty project folder. The visual reference is the supplied Traveliun website capture/videos. Recreate the approved homepage structure, visual language, components and interactions as closely as practical, while using Al-Fahad Tourism branding and newly selected content/assets.

This is **not** a migration of the old website's content or images.

### Source-of-truth rules

| Concern                                          | Source                                                                              |
| ------------------------------------------------ | ----------------------------------------------------------------------------------- |
| Visual layout, sections and interaction patterns | Supplied Traveliun screenshot and videos                                            |
| Brand name and existing logo                     | Al-Fahad Tourism                                                                    |
| Website copy                                     | New Al-Fahad Tourism copy; do not copy old-site copy                                |
| Destination/package data                         | The package text file supplied in this conversation, filtered to approved countries |
| Destination and package imagery                  | New images relevant to the specific destination/package                             |
| Technical SEO/tracking requirements              | Existing-site technical audit information, subject to verification before launch    |
| Missing details                                  | Leave blank/omit or mark as pending; never invent real prices or claims             |

The user confirmed authorization to use the reference design/assets. Use only assets actually covered by that authorization. Do not assume third-party photos, fonts, logos or source code are included in that permission unless confirmed.

---

## 2. Confirmed product decisions

- Brand: **Al-Fahad Tourism**.
- Use the existing Al-Fahad Tourism logo.
- Build in a **new folder from scratch**. Do not modify, move, overwrite or deploy the old project.
- Scope: **one homepage only**. No separate destination or package routes in this phase.
- Language: Arabic only; page direction `rtl`.
- All UI copy is Arabic. Use Western/English digits `0123456789` for prices, dates, durations and counts.
- Currency: Saudi Riyal, displayed consistently as `ر.س` or `SAR` (choose one presentation and use it consistently; default visible label: `ر.س`).
- Contact: WhatsApp only, using the existing number/link from the old project after confirming the exact value locally. Do not expose secrets in reports.
- Package details open in an accessible modal/popup over the homepage.
- Package catalogue supports text search and country filtering.
- Only these destinations are in scope:
  1. جورجيا
  2. أذربيجان
  3. المالديف
  4. سريلانكا
  5. تركيا
  6. تايلند
  7. روسيا
  8. البوسنة
  9. موريشيوس
- Do not add placeholder/fake package offers for destinations without confirmed package data. Destinations may still appear in destination browsing sections, but should not imply a package is available unless one exists.
- Initial confirmed package records: Georgia, Azerbaijan, two Turkey packages, Sri Lanka and Thailand. Prices were not supplied in the readable package text; do not fabricate them.
- Future packages/destinations must be addable by editing data files, without rewriting UI components.

---

## 3. Scope and non-goals

### In scope

- Single-page Arabic RTL homepage.
- Header/navigation and section anchors.
- Hero area.
- Package discovery section with search and country filter.
- Package cards.
- Package details modal with a gallery and WhatsApp CTA.
- Services/about/destination/experience/testimonial/contact/footer sections as evidenced in the supplied reference, using original Al-Fahad Tourism copy and approved assets.
- Destination imagery and package-specific imagery.
- Smooth motion and a continuously moving horizontal package slider.
- Responsive desktop/tablet/mobile layouts.
- SEO metadata for the homepage and technical tracking preservation, once verified.
- Frontend deployment preparation for Vercel.

### Out of scope

- Backend, database, CMS, authentication, user accounts or booking engine.
- Payment processing.
- Live availability, dynamic price feeds or inventory.
- Separate package detail pages.
- Admin dashboard.
- Fake testimonials, fake company statistics, fake prices or unverified claims.

---

## 4. Homepage structure

Treat this as the working section map. During implementation, compare each section against the supplied reference footage and refine dimensions/order where the footage provides clearer evidence. Do not invent extra major sections.

1. **Header**
   - Existing Al-Fahad Tourism logo.
   - Arabic RTL navigation links to homepage sections.
   - Clear primary WhatsApp action if present in the reference design.
   - Sticky behavior only if verified from the reference; if implemented, ensure it does not cover anchor targets.
   - Mobile menu with keyboard and touch support.

2. **Hero**
   - Large, visually prominent travel image/background selected for Al-Fahad Tourism.
   - Arabic headline and supporting copy written for Al-Fahad Tourism.
   - Primary CTA scrolls to package discovery or opens WhatsApp, according to its label.
   - Text must remain readable over imagery.

3. **Featured packages / offers**
   - Package cards using destination-specific imagery.
   - Each card shows only available/verified fields: title, destination, duration, traveler count and price only if supplied.
   - Details button opens the package modal.
   - WhatsApp CTA can be provided where appropriate.

4. **Services**
   - Present only services Al-Fahad Tourism confirms it provides. Avoid copying claims from the reference business.
   - If exact service list is not yet supplied, use neutral editable content placeholders in the data layer, not invented factual claims.

5. **About Al-Fahad Tourism**
   - New copy only. Do not reuse the old site's paragraphs or story.
   - Company history, years, customer counts and guarantees must remain omitted until verified.

6. **Destinations**
   - Display only the nine approved destinations.
   - Use new destination-specific imagery.
   - Destination selection filters the package catalogue or scrolls to its filtered results.
   - If a destination has no package yet, show the destination without implying that an offer is available.

7. **Travel experiences / visual destination section**
   - Recreate the corresponding reference composition using licensed/authorized new destination photos.
   - Avoid duplicate imagery and unrelated countries.

8. **Continuous package slider**
   - Horizontal, seamless-feeling auto-moving rail, direction matching Arabic layout (right-to-left by default).
   - User can drag with mouse and swipe on touch.
   - Include accessible previous/next controls.
   - Pause auto-motion while hovered, focused or being dragged; resume after interaction.
   - Avoid abrupt jumps; respect `prefers-reduced-motion`.
   - Ensure controls do not conflict with dragging and cards remain usable.

9. **Testimonials / trust section**
   - Only show real, approved testimonials and verifiable trust claims.
   - If none are supplied, omit the section or use a non-testimonial neutral section that does not fabricate reviews.

10. **Contact and footer**
    - WhatsApp is the only contact channel in this phase.
    - Use verified existing WhatsApp destination.
    - Footer includes approved brand/navigation/social/legal information only. Do not invent address, phone, email or social accounts.

11. **Floating WhatsApp control**
    - Use the verified existing WhatsApp number/link.
    - Accessible label in Arabic.
    - Ensure it does not obscure modal controls or mobile content.

---

## 5. Package catalogue — initial records

Use the supplied `backages.txt` content as the source for the following records. Preserve source facts and route spelling; do not infer missing data.

### Georgia

- Title: عرض جورجيا (تبليسي – باكورياني – باتومي – تبليسي)
- Duration: 7 days / 6 nights
- Travelers: 2 adults
- Route: تبليسي (ليلتان) – باكورياني (ليلة) – باتومي (ليلتان) – تبليسي (ليلة)
- Source description: package in 4-star hotels, breakfast, arrival/departure and sightseeing tours.
- Price: not supplied in the readable source; omit until confirmed.

### Azerbaijan

- Title: عرض أذربيجان (باكو – قوبا)
- Duration: 7 days / 6 nights
- Travelers: 2 adults
- Route: باكو (ليلتان) – قوبا (ليلتان) – باكو (ليلتان)
- Source description: accommodation in specified hotels with breakfast, arrival/departure and tours in Baku, Quba and Shahdag.
- Price: not supplied; omit until confirmed.

### Turkey — Istanbul

- Title: عرض تركيا (إسطنبول)
- Duration: 7 days / 6 nights
- Travelers: 2 adults
- Route: إسطنبول (6 ليالٍ)
- Source description: 4-star hotel, standard double room with breakfast, airport pickup/drop-off and private-transport sightseeing.
- Price: not supplied; omit until confirmed.

### Turkey — Trabzon

- Title: عرض تركيا (الشمال التركي)
- Duration: 7 days / 6 nights
- Travelers: 2 adults
- Route: طرابزون (6 ليالٍ)
- Source description: First Joy Hotel Trabzon 4-star, Superior double sea-view room with breakfast, airport pickup/drop-off and private-transport tours.
- Price: not supplied; omit until confirmed.

### Sri Lanka

- Title: عرض سريلانكا (نيغومبو – كاندي – بنتوتة – كولومبو)
- Duration: 8 days / 7 nights
- Travelers: 2 adults
- Route: نيغومبو (ليلة) – كاندي (ليلتان) – بنتوتة (ليلتان) – كولومبو (ليلتان)
- Source description: hotels with breakfast, flower welcome, private driver throughout the trip, SIM card, taxes and service.
- Price: not supplied; omit until confirmed.

### Thailand

- Title: عرض تايلاند (بوكيت)
- Duration: 8 days / 7 nights
- Travelers: 2 adults
- Route as written in source: فوكيت (4 ليالٍ) – فوكيت (3 ليالٍ)
- Source description: two stays named Elite Suites Patong and Sawaddi Patong Resort & Spa; accommodation and breakfast, tours and private transfers, SIM/internet and 24-hour Arabic support.
- Important: source has two Phuket stays and does not specify which hotel corresponds to each stay in a fully unambiguous way. Preserve the wording and flag for confirmation rather than silently rearranging.
- Price: not supplied; omit until confirmed.

### Destinations without initial package records

Maldives, Russia, Bosnia and Mauritius have no matching package in the supplied text. They may appear as destination cards, but do not create fake package cards or package details for them. User can add package data later.

### Package data model

Create a typed, centralized model (e.g. `src/data/packages.ts`) with fields such as:

- `id`, `slug`, `title`, `countryId`, `countryNameAr`
- `durationDays`, `durationNights`, `travelerCount`
- `priceAmount` optional/null, `currency`
- `route` / itinerary
- `summary`, `includedItems`
- `cardImage`, `galleryImages`
- `isFeatured`, `isPublished`
- `dataStatus` (`confirmed` / `needs-review`)
  Do not show empty labels or empty sections in UI. Keep all image paths local and easy to replace.

---

## 6. Search and filtering behavior

- Search should match Arabic package title, destination name and relevant package text.
- Country filter should include all nine approved destinations.
- Search and country filter combine (AND logic).
- Provide an "all destinations" option and a clear/reset action.
- Results update immediately without page reload.
- Show a result count using Western digits.
- Show a friendly empty state when no package matches.
- Destinations with no package should return zero results, not fake content.
- Search input must have an accessible Arabic label and usable clear control.
- Filtering must work on mobile and desktop.

---

## 7. Package details modal

- Open over the current homepage; do not navigate to another route.
- Modal content is populated from the selected package record.
- Show destination-specific gallery images, title, duration, traveler count, route/itinerary, description and included services where available.
- Show price only when confirmed.
- Use a responsive layout with scrollable content and a visible close button.
- Close via close button, Escape, and backdrop click (click inside modal must not close).
- Lock background scrolling while open and restore it on close.
- Move keyboard focus into the modal, trap focus while open, and return focus to the trigger on close.
- Add meaningful accessible dialog semantics and Arabic labels.
- WhatsApp CTA opens a prefilled message containing the selected package title. Use the existing verified number; do not invent it.
- If package images are not yet supplied/selected, use a clearly temporary neutral placeholder asset and mark the path for replacement. Do not show unrelated destination images.

---

## 8. Visual system and motion

Use the reference videos/screenshots as the visual authority. The recorded reference has a green-led palette, white/light surfaces, Arabic typography, travel photography, offer cards and multiple content sections. Do not claim exact hex values or font family until measured from the reference or chosen during implementation.

### Visual requirements

- Arabic-first RTL layout.
- High-quality destination imagery with consistent crops.
- Consistent spacing, card radii, shadows and button styles.
- Clear typography hierarchy.
- Avoid clutter and excessive decorative elements.
- Keep the logo proportions intact.

### Motion requirements

- Subtle hero text/CTA entrance.
- Scroll reveal for sections (not every tiny element).
- Gentle card hover lift and image zoom.
- Smooth modal fade/scale entrance and exit.
- Continuous package rail with drag/swipe and manual controls.
- Pause on hover/focus/drag.
- Respect reduced-motion preference; provide a non-animated usable layout.
- Avoid heavy animation that harms performance or accessibility.

---

## 9. Technical implementation

### New project

- Create a completely new project directory, separate from the old repository.
- Do not copy old content/images or reuse old project source files.
- Reuse only verified technical identifiers/configuration that must be retained, and only after confirming values with the client/account owner.
- Keep a clean Git history and checkpoints.

### Stack baseline

The prior technical audit summary in this conversation identified the existing stack as React 19, TypeScript, Vite 6, Tailwind CSS 4, Framer Motion and Lucide React. For the new project, use these only if supported by the current environment and compatible package releases; check current package compatibility rather than blindly pinning old versions.

- React + TypeScript + Vite.
- Tailwind CSS.
- Framer Motion for restrained motion.
- Lucide React for icons.
- Use a lightweight carousel implementation or custom CSS/Pointer Events solution after validating drag, loop and accessibility behavior. Do not add a large dependency without need.
- Client-side data only; no backend/database.

### Suggested structure

```text
fahad-travel-new/
├── public/
│   ├── images/
│   │   ├── destinations/
│   │   └── packages/
│   └── favicon/
├── src/
│   ├── assets/
│   ├── components/
│   ├── sections/
│   ├── data/
│   │   ├── destinations.ts
│   │   ├── packages.ts
│   │   └── siteContent.ts
│   ├── hooks/
│   ├── lib/
│   ├── styles/
│   ├── types/
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
└── README.md
```

### Quality requirements

- Semantic HTML and keyboard accessibility.
- Responsive from small mobile to wide desktop.
- Optimized images (prefer AVIF/WebP where practical), explicit dimensions/aspect ratios, lazy-load below-fold imagery, avoid lazy-loading the main hero/LCP image.
- Avoid layout shifts.
- Use local assets with descriptive filenames and alt text.
- Use `Intl.NumberFormat` or equivalent for Saudi Riyal formatting; digits remain Western.
- No secrets or private credentials in source control.
- No unnecessary packages or backend services.
- Test build and lint/typecheck after each major phase.

---

## 10. SEO and tracking preservation

The old site is a technical reference only. Do not copy its textual content or images.

The previous audit summary mentioned React 19, TypeScript, Vite 6, Tailwind 4, Framer Motion and Lucide React; GTM, GA4 and TikTok Pixel; a disabled Packages section; a missing `storyTelling.jfif` asset; duplicate meta descriptions; and absent JSON-LD. Treat these as leads from the earlier audit summary, not proof of live account state. The uploaded audit file could not be re-read by the file parser during this documentation pass, so all IDs, exact file paths, current status and configuration details must be verified from the old project and Google accounts before launch.

### Preserve/verify

- Existing homepage URL/domain.
- Existing verified Google Analytics 4 property and measurement ID.
- Existing Google Tag Manager container ID and tags/triggers/variables.
- Existing Google Search Console property and verification method.
- TikTok Pixel if still intentionally used and authorized.
- Existing WhatsApp number/link.
- Existing favicon/brand assets only if user approves their reuse.
- Existing page title/description intent where still relevant, but write new homepage metadata for the new content.

### New site SEO

- Arabic language and RTL attributes (`lang="ar"`, `dir="rtl"`).
- Unique title and meta description for the homepage.
- Canonical URL for the final production domain.
- Open Graph metadata.
- Favicon and theme color.
- Semantic heading hierarchy (one clear H1).
- Descriptive Arabic alt text for meaningful images.
- `robots.txt` and sitemap appropriate for the single-page scope.
- JSON-LD only for business facts that are verified; do not invent address, phone, rating or opening hours.
- Ensure no accidental `noindex` on production.
- Verify Search Console after deployment and submit sitemap if applicable.

### Tracking

- Avoid double-loading GA4 (e.g. both directly and through GTM).
- Avoid duplicate GTM containers.
- Define events such as `package_search`, `package_filter`, `package_details_open`, `whatsapp_click` only if measurement plan and consent/privacy requirements are agreed.
- Do not send sensitive personal data in analytics events.
- Check applicable consent/privacy requirements for analytics/marketing tags and configure consent behavior accordingly.
- Test events in GTM Preview/Tag Assistant and GA4 DebugView.
- Confirm all account access and IDs with the owner; never guess IDs.

---

## 11. Deployment and domain

- Deploy the new project to a separate Vercel project/preview first.
- Do not point the production domain at the new deployment until QA is complete.
- Confirm domain ownership and DNS access.
- Preserve unrelated DNS records (especially email records).
- Configure domain and HTTPS in Vercel only after inspecting existing DNS.
- Verify canonical host, redirects between www/non-www and HTTPS, and production build.
- Keep the old site available until the new site passes acceptance tests.
- Rollback plan: retain old deployment/DNS settings and document how to restore them.

---

## 12. Acceptance checklist

### Content and design

- [ ] Homepage sections match the approved reference structure.
- [ ] New Al-Fahad Tourism copy only; no old-site copy reused.
- [ ] No old-site photos reused.
- [ ] Only nine approved destinations appear.
- [ ] Package records match the supplied source.
- [ ] No fake prices, reviews, statistics or claims.
- [ ] Destination-specific package card and gallery imagery.
- [ ] Logo is the existing approved Al-Fahad Tourism logo.

### Functionality

- [ ] Search works in Arabic.
- [ ] Country filter works for all nine destinations.
- [ ] Search and filter combine correctly.
- [ ] Empty state and reset work.
- [ ] Package details modal opens and closes accessibly.
- [ ] Modal gallery works on touch and desktop.
- [ ] WhatsApp link opens the correct number and includes package name.
- [ ] Continuous carousel loops smoothly and supports manual drag/swipe.
- [ ] Carousel pauses appropriately and respects reduced motion.
- [ ] Mobile menu and all anchor links work.

### Technical

- [ ] No console errors.
- [ ] No broken image requests.
- [ ] No horizontal overflow on mobile.
- [ ] Typecheck/lint/build pass.
- [ ] Images optimized and layout shift minimized.
- [ ] SEO metadata checked.
- [ ] GTM/GA4/Search Console verified, not assumed.
- [ ] Vercel preview approved before domain switch.

---

## 13. Open items / do not block initial scaffolding

1. Confirm exact WhatsApp link/number from the old project.
2. Confirm package prices and any additional package details.
3. Select/download/approve new destination-specific photos.
4. Confirm which company service claims, testimonials and statistics can be published.
5. Verify GTM, GA4, Search Console and TikTok account IDs/status.
6. Confirm exact font and color tokens by detailed reference inspection.
7. Confirm whether the reference authorization covers any specific third-party assets; otherwise use new properly licensed assets.

The team can start project scaffolding, design tokens, component architecture and data structures before all these content items are supplied. Do not publish unverified content.

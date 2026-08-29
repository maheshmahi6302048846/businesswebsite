# ADVEQTA — Digital Agency Business Website Demo

ADVEQTA is a complete static website for a fictional strategy, design and web-engineering company. It presents a credible commercial service offering while clearly identifying the company, case studies, testimonials and contact details as portfolio demonstration content.

The project is designed to show potential freelance clients the structure, finish, responsiveness and front-end quality available for a modern business website.

## Portfolio-ready summary

**Portfolio project title:** ADVEQTA — Premium Technology & Digital Services Website

**Portfolio description:** A polished five-page business website for a fictional digital services company, created to demonstrate commercial content architecture, responsive UI design and standards-based front-end development. The experience includes detailed services, transparent case-study scenarios, accessible navigation, technical SEO and a secure-endpoint-ready enquiry form.

**Suggested GitHub repository name:** `adveqta-digital-agency-demo`

## Technology

- HTML5 with semantic landmarks and consistent heading hierarchy
- CSS3 with custom properties, responsive layouts and reduced-motion support
- JavaScript ES6+ for navigation refinements, project filters and form validation
- Bootstrap 5.3.8 for responsive layout and accessible interactive components
- Bootstrap Icons 1.13.1
- Google Fonts: Manrope and Inter
- No PHP, database, React, Node.js runtime, CMS or build step

## Pages

- `index.html` — premium home page, services, process, featured work, statistics, sample testimonials, FAQ and contact preview
- `about.html` — brand story, principles, capability model, quality standard and complete fictional-content disclosure
- `services.html` — commercial detail for all seven services, engagement models and standard inclusions
- `projects.html` — five filterable fictional case studies across different industries
- `contact.html` — accessible project enquiry form with front-end validation and endpoint-ready submission logic

## Features

- Original ADVEQTA name, identity, logo concept and brand visual
- Sticky, responsive Bootstrap navigation with accessible mobile controls
- Results-led hero and clear primary/secondary conversion paths
- Seven commercially written service areas
- Five detailed fictional case studies with challenge, solution, technology and features
- No invented revenue, traffic, ranking or conversion claims
- Clearly labelled illustrative testimonials and demo disclosures
- Responsive validation target from 320px through 1920px
- Visible keyboard focus states, skip link, semantic HTML and labelled form controls
- Native constraint validation enhanced with accessible JavaScript feedback
- Project filtering with `aria-pressed` state and live result count
- Open Graph, X/Twitter, canonical and description metadata on every page
- `robots.txt`, XML sitemap and Cloudflare Pages `_headers`
- Explicit image dimensions, eager LCP image, AVIF/WebP/JPEG `<picture>` delivery and below-fold lazy loading
- Reduced-motion support and minimal, dependency-free custom JavaScript

## Local preview

The website has no build step. Serve the project directory with any static file server, or open it with an editor extension such as Live Server.

Example with a locally installed Python runtime:

```bash
python -m http.server 8080
```

Then visit `http://localhost:8080/`.

## Cloudflare Pages deployment

1. Push the repository to GitHub or GitLab.
2. In Cloudflare Pages, choose **Create a project** and connect the repository.
3. Use **None** as the framework preset.
4. Leave the build command empty.
5. Set the build output directory to the repository root (`/`).
6. Deploy, then replace every `https://www.adveqta.example` placeholder with the real production origin.
7. Update `robots.txt`, `sitemap.xml`, contact details and the WhatsApp placeholder before public launch.

The included `_headers` file adds a content security policy and common browser protections compatible with the listed CDN dependencies and the documented form providers. Review it whenever new external services are added.

## Connecting the contact form

The form is intentionally in demo mode and sends no data. To connect it:

1. Open `contact.html` and find the form with `data-contact-form`.
2. Add the approved HTTPS submission URL to `data-form-endpoint`.
3. Keep private API keys and credentials in a Cloudflare Worker or provider dashboard—never in HTML or JavaScript committed to the repository.
4. Confirm the endpoint accepts `multipart/form-data` and returns an HTTP success status.
5. Add production privacy/consent text and test success, error, spam and rate-limit behavior.

The existing script posts `FormData` with `Accept: application/json`, which is compatible with a typical Formspree-style endpoint and is straightforward to adapt for Web3Forms or a Cloudflare Worker.

## Before using this as a real client website

- Replace the fictional brand, project examples, testimonials and contact details with approved factual content.
- Replace the `.example` canonical and sitemap origins.
- Decide whether pages should be indexed while the portfolio is being reviewed.
- Add a real privacy policy and any jurisdiction-specific legal pages.
- Confirm font, icon and image licensing for the final production assets.
- Connect, protect and test the contact endpoint.
- Re-run accessibility, link, form, viewport and performance checks after content changes.

## Screenshot recommendations

Capture screenshots without browser chrome where possible:

1. **Home hero at 1440 × 900** — include the navigation, H1, CTAs and brand visual.
2. **Services overview at 1440px wide** — show the varied service-card composition.
3. **Projects at 1440px wide** — capture one detailed case study and the filter controls.
4. **Contact form at 1024px wide** — show the two-column context/form layout.
5. **Mobile home at 375 × 812** — show the hero, stacked CTAs and first trust items.
6. **Mobile navigation at 320px wide** — capture the expanded menu and visible focus treatment.
7. **Large desktop at 1920 × 1080** — show section rhythm and maximum content width.

For a portfolio gallery, lead with the desktop hero, follow with one mobile composite, then show Services, Projects and Contact details.

## Generated brand visual

The generated source is saved at `assets/images/adveqta-hero.png`, with optimized AVIF, WebP and JPEG hero versions plus a 1200 × 630 social card at `assets/images/adveqta-og.jpg`. It was created with the built-in image-generation workflow using this final prompt:

```text
Use case: ads-marketing
Asset type: dual-purpose website hero visual and social sharing card, landscape 3:2, designed for a 1536x1024 canvas
Primary request: Create a premium original brand visual for the fictional digital agency ADVEQTA, showing a refined abstract digital-product workspace with elegant layered responsive website interface panels and a subtle forward-motion motif.
Scene/backdrop: Deep midnight navy editorial background (#0A1530), spacious, uncluttered, and sophisticated, with restrained tonal depth.
Subject: On the right two-thirds, an elegant layered arrangement of desktop, tablet, and mobile web-interface mockups, clearly different device proportions, with realistic screen depth and precise edges. Show abstract charts, navigation structures, content blocks, grids, and code-like visual details using non-linguistic geometric marks only—no readable UI microcopy. Integrate a subtle forward-motion motif through aligned perspective, gentle directional rhythm, or a refined indigo-to-mint trajectory. On the left third, clean high-contrast brand typography.
Style/medium: Polished 3D/editorial UI visualization, realistic screen depth, sophisticated commercial technology aesthetic, premium digital product presentation; not sci-fi and not glassmorphism-heavy.
Composition/framing: Landscape 3:2 composition for 1536x1024. Strong safe margins on every edge. Reserve the left third for the exact copy, aligned cleanly with ample breathing room. Use the right two-thirds for the responsive interface screens. Maintain a crop-safe central composition that remains usable across responsive website hero crops and social sharing previews. Do not let any text or key device touch the canvas edge.
Lighting/mood: Controlled studio lighting, subtle dimensional highlights and grounded shadows, calm confidence, premium, trustworthy.
Color palette: #0A1530 midnight navy dominant; #3B5BFF kinetic indigo; #21D4A7 mint accent; #F7F9FC cloud white; #536178 slate.
Text (verbatim): "ADVEQTA" and, on a separate line below it, "Digital built for forward motion."
Typography: Render "ADVEQTA" exactly once in uppercase, spelling A D V E Q T A with no spaces or punctuation, as a large crisp modern geometric sans-serif wordmark in cloud white. Render "Digital built for forward motion." exactly once on its own separate line beneath it, in smaller but clearly readable cloud-white or pale-slate sans-serif type. Preserve capitalization and the final period exactly.
Constraints: Spell both requested text lines exactly and render each exactly once. Fictional original brand only. No people. No client logos. No symbols resembling known trademarks. No tiny illegible text. No watermark. No extra slogans, captions, labels, or words anywhere. High-contrast readable typography. Keep all UI detail abstract and non-linguistic. No heavy bloom, no neon cyberpunk, no excessive glass panels, no clutter.
```

## Fictional-content notice

ADVEQTA is not a trading company. All company information, project scenarios, testimonials, email addresses and phone numbers in this repository are illustrative portfolio content. No real client relationship or measured business result is implied.

# Showcase3D.cloud — Handover TL;DR

> **Document Summary:** Quick reference and executive summary of `Showcase3D-Developer-Handover.pdf` (v1.3) for designers, developers, and stakeholders.

---

## 1. Project Overview & Objective
* **Brand:** Showcase3D.cloud (Showcase3D Studio)
* **Mission:** Turn interactive 3D / WebGL portfolio work into paid client contracts (targeting brand leaders, agency producers, and startup founders).
* **Key Metric for Success:** Establish credibility within ~5 seconds; ensure smooth browsing; generate qualified quote requests and intro calls.

---

## 2. Core Architectural & UX Rules
* **Golden Rule for 3D:** **Never load live Three.js / WebGL scenes directly on listing, archive, or home pages.** 
  * Use lightweight, muted, looping videos (compressed MP4/WebM with poster stills) or crisp images.
  * Live 3D demos must only open via external links in a new tab.
* **Design Aesthetic:** Calm contemporary gallery mood; warm or dark monochrome; spacious grid. The 3D project media provides the color and energy (avoid neon overload or complex dashboard UI).
* **Mobile & Motion:** Single-column layout on phones with large tap targets. Motion limited to subtle hover/fade transitions; strictly respect `prefers-reduced-motion`.
* **Performance Budget:** Initial homepage payload under **1 MB** (before video); target **90+ Lighthouse score** on mobile for Performance, Accessibility, and Best Practices.

---

## 3. Site Map & Core Pages (6 Pages)

| Page | Route | Key Elements & CTAs |
| :--- | :--- | :--- |
| **Home** | `/` | Hero, featured 3D gallery, services summary, 3-step process, secondary work, closing hire footer.<br>**Primary CTA:** *Hire the Studio* |
| **Work** | `/work` | **Featured 3D:** AMC Journey, Koi Create Daily, Touche, Lumina.<br>**Client/Web:** Universal College Patran, Jimmy Oye.<br>**Primary CTA:** *Discuss a Custom Build* |
| **Project Details** | `/work/[name]` | Overview, video/still preview, external live link button, challenge/design/build narrative, hire prompt. |
| **About** | `/about` | Studio story, craft philosophy, target client profile, quick facts.<br>**Primary CTA:** *Schedule an Intro Call* |
| **Services** | `/services` | Packages, delivery timelines, structured FAQ accordion.<br>**Primary CTA:** *Get a Project Estimate* |
| **Contact** | `/contact` | High-conversion inquiry form (name, work email, company, optional URL, project type, budget tier, notes + honeypot). Response SLA promise: within 1 business day.<br>**Primary CTA:** *Send Project Brief* |

---

## 4. Live Projects Referenced

### Featured 3D Showcases
* **AMC Journey:** [https://amc-journey.vercel.app/](https://amc-journey.vercel.app/)
* **Koi Create Daily:** [https://koi-create-daily.vercel.app/](https://koi-create-daily.vercel.app/)
* **Touche:** [https://touche-chi.vercel.app/](https://touche-chi.vercel.app/)
* **Lumina:** [https://lumina-theta-green.vercel.app/](https://lumina-theta-green.vercel.app/)

### Secondary Client Solutions
* **Universal College Patran:** [https://universal-college-patran.vercel.app/](https://universal-college-patran.vercel.app/)
* **Jimmy Oye:** [https://jimmy-oye.vercel.app/](https://jimmy-oye.vercel.app/)

---

## 5. Implementation Task Summary

### Developer Tasks (`DEV-01` to `DEV-15`)
1. **Stack & Hosting:** Astro or Next.js (App Router), deployed to Vercel or Netlify with HTTPS and apex redirect.
2. **Navigation & Routes:** Responsive layout, sticky navigation with "Hire" button always accessible.
3. **Media Handling:** Video/still previews for index pages; no multi-scene WebGL loading.
4. **Lead Pipeline:** Contact form with spam honeypot via Formspree, Resend, or Basin with automated email notifications.
5. **SEO & Discovery:** 
   * Strict heading hierarchy (one H1 per page, sequential H2/H3).
   * Clean semantic URLs, `/sitemap.xml`, and `/robots.txt`.
   * Open Graph preview images ($1200 \times 630$).
6. **Structured Data (GEO / AEO):** 
   * Sitewide `Organization` and `WebSite` schema.
   * `FAQ` and `Service` schema on `/services`.
   * `CreativeWork` schema on project case studies.
   * Concise 2-sentence direct answers for AEO citation by AI engines.
7. **Analytics & QA:** Privacy-focused analytics (Plausible, Fathom, or minimal GA4); cross-browser & mobile testing.

### Designer Tasks (`DES-01` to `DES-05`)
1. **Brand Foundations:** Figma style guide (colors, typography scale, spacing, button states).
2. **High-Fidelity Layouts:** Desktop (1440px) and Mobile (390px) mockups for Home, Work, Case Studies, About, Services, and Contact.
3. **States & Assets:** Interactive states (FAQ open/closed, form success), favicon, app icons, and motion guidelines.

---

## 6. Commercial Framework & Client Journey
* **3-Step Client Delivery Timeline:**
  1. *Weeks 1–2:* Discovery & Art Direction
  2. *Weeks 3–4:* Prototyping
  3. *Weeks 5–6:* Polish & Optimization
* **Budget Brackets:** Under $5,000 | $5,000–$15,000 | $15,000+ | Need Advice

---

## 7. Founder Decisions Pending Before Final Polish
1. **Hero Headline:** Selection among 3 options:
   * *"Interactive 3D web experiences, built to explore."*
   * *"Step inside the modern web."*
   * *"Where digital spaces come to life."*
2. **Positioning:** City-specific presence vs. "worldwide remote studio".
3. **Contact Strategy:** Standard contact form only vs. adding an interactive booking link (e.g. Cal.com / Calendly).
4. **Pricing Display:** Public starting price tiers vs. custom private quotes.
5. **Portfolio Permissions:** Final sign-off on publicly displaying the current Vercel demo URLs.

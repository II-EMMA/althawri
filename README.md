# Al-Thawri — Real Estate & Property Platform (MVP)

A modern, high-performance web application built as an MVP replica of [Al-Thawri](https://www.althawri.com/), designed to showcase real estate listings, property projects, and interactive user journeys with responsive UI and smooth front-end architecture.

---

## Project Diagram

<img width="8907" height="10717" alt="diagram-1" src="https://github.com/user-attachments/assets/1d35f8dc-a9d5-4002-98b9-844b13f432cd" />

---

## Project Structure

Directory structure:
└── ii-emma-althawri/
    ├── README.md
    ├── eslint.config.mjs
    ├── jsconfig.json
    ├── next.config.mjs
    ├── package.json
    ├── messages/
    │   └── en.json
    └── src/
        ├── proxy.js
        ├── app/
        │   ├── [locale]/
        │   │   ├── globals.css
        │   │   ├── layout.js
        │   │   ├── page.js
        │   │   ├── about/
        │   │   │   └── page.jsx
        │   │   ├── auctions/
        │   │   │   ├── page.jsx
        │   │   │   └── [id]/
        │   │   │       └── page.jsx
        │   │   ├── contact/
        │   │   │   └── page.jsx
        │   │   ├── faq/
        │   │   │   └── page.jsx
        │   │   ├── privacy-policy/
        │   │   │   └── page.jsx
        │   │   └── terms-and-conditions/
        │   │       └── page.jsx
        │   ├── components/
        │   │   ├── BrandCard.jsx
        │   │   ├── CarCard.jsx
        │   │   ├── FilterDropdown.jsx
        │   │   ├── FilterForm.jsx
        │   │   ├── FilterSection.jsx
        │   │   ├── FloatingActionButtons.jsx
        │   │   ├── GreenBorderBtn.jsx
        │   │   ├── GreenBtn.jsx
        │   │   ├── PartnersFilter.jsx
        │   │   └── StatusFilter.jsx
        │   └── sections/
        │       ├── brands/
        │       │   ├── BrandsSlider.jsx
        │       │   ├── BrowseBrands.jsx
        │       │   └── PurchaseCycle.jsx
        │       ├── cards/
        │       │   ├── AuctionCard.jsx
        │       │   └── ShowCards.jsx
        │       ├── details/
        │       │   ├── CarAuctionDetail.jsx
        │       │   ├── CarAuctionDetailBottom.jsx
        │       │   ├── CarImageLightbox.jsx
        │       │   └── SimilarVehicles.jsx
        │       ├── filtering/
        │       │   └── FilterSidebar.jsx
        │       ├── footer/
        │       │   └── Footer.jsx
        │       ├── header/
        │       │   ├── Header.jsx
        │       │   ├── LoginModal.jsx
        │       │   ├── RegisterModal.jsx
        │       │   └── VerifyOtpModal.jsx
        │       ├── hero/
        │       │   ├── Hero.jsx
        │       │   └── HeroFilter.jsx
        │       └── home/
        │           └── HomeFilter.jsx
        ├── assets/
        │   └── images/
        │       ├── car-1.webp
        │       ├── car-2.webp
        │       ├── car-3.webp
        │       ├── jmc-logo.webp
        │       └── kn-logo.webp
        ├── context/
        │   └── FilterContext.js
        ├── data/
        │   ├── auctionsData.js
        │   ├── BidsData.js
        │   └── Countries.jsx
        └── i18n/
            ├── navigation.js
            ├── request.js
            └── routing.js

---

## Live Demo

* **Production URL:** https://mootery-auction.vercel.app
* **Reference Inspiration:** https://www.althawri.com

---

## Key Features

* **Responsive Multi-Device UI:** Mobile-first layouts engineered for seamless browsing across desktop, tablet, and mobile viewports.
* **Property & Project Showcase:** Structured sections highlighting featured developments, architectural details, and key property specifications.
* **Interactive Navigation & Filtering:** Smooth page transitions, intuitive header/footer navigation, and streamlined user flows for exploring listings.
* **RTL / Localization Ready:** Structured typography and layout alignment tailored for Arabic and bilingual real estate audiences.
* **Optimized Asset Delivery:** Fast image loading and clean component architecture powered by Next.js.

---

## Tech Stack

* **Framework:** Next.js (App Router)
* **UI Library:** React
* **Styling:** Tailwind CSS
* **Icons & Animations:** `[Add libraries used, e.g., Lucide React / Framer Motion / GSAP]`
* **Deployment:** Vercel

---

## System Architecture

> *Placeholder: Once you paste your GitDiagram visual or Mermaid code, a detailed architectural breakdown and diagram will appear here.*

```text
[Paste Mermaid.js diagram from GitDiagram or link to ./public/architecture.png]

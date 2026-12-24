# DORAYAKI

**Good food finds a way.**

DORAYAKI is a community food redistribution web application that connects restaurants, college canteens, bakeries, and event organisers with verified NGOs and volunteer couriers so surplus edible food reaches people nearby instead of going to waste.

---

## How It Works

1. **Log surplus food** — Donors publish available food batches with serving counts, dietary indicators (Vegetarian, Non-Vegetarian, Vegan), packaging notes, and safe pickup deadlines.
2. **Claim nearby batches** — Verified NGOs browse and filter active listings by category, dietary preference, and urgency, then reserve batches that match their capacity.
3. **Coordinate last-mile pickup** — Volunteer couriers pick up open routes and update delivery status from kitchen handoff to community table.

---

## Key Features (Frontend Foundation)

- **Landing Page (`/`)**: Problem overview, 3-step redistribution flow, interactive *Dispatch Unit* transfer preview (`HeroPortalVisual`), live donation preview, and clearly labelled demonstration impact metrics.
- **Explore Donations (`/explore`)**: Searchable, filterable food marketplace with interactive listing detail modals and a simulated claim flow.
- **Share Surplus Modal**: Validated form accessible from the header and landing page that adds new listings directly into the live demonstration state.
- **Authentication & Role Selection (`/auth`)**: Sign-in and registration views with role selection (`Food Donor`, `NGO / Food Recovery`, `Volunteer Courier`) and capability breakdowns.
- **Role-Specific Dashboards (`/dashboard`)**: Interactive workspace previews for Donors (manage listings & view claims), NGOs (browse & claim batches), and Volunteers (accept & complete pickup routes).

---

## Tech Stack & Architecture

- **Framework**: React 19 + Vite 8 (JavaScript)
- **Routing**: `react-router-dom`
- **Icons**: `lucide-react`
- **Styling**: Modular CSS with shared design tokens in `src/styles/tokens.css` and `src/styles/global.css` (`#F8F5ED` cream, `#69B9E8` primary blue, `#DCECF4` light blue, `#263B50` navy, `#D94B4B` accent red)

### Project Structure

```text
public/
  images/             # Local food photography assets for sample listings
src/
  components/         # Reusable UI (Navbar, Footer, BrandMark, DonationCard, modals)
  context/            # AppContext.jsx for shared state (listings, claims, tasks, auth preview)
  data/               # Separated sample data (donations.js, dashboardData.js)
  pages/              # Route views (LandingPage, ExplorePage, AuthPage, DashboardPage, AboutPage)
  styles/             # Design tokens and global base styles
```

> **Note:** All listings, claims, and impact statistics in this initial version are frontend demonstration data managed in `AppContext.jsx`, structured so a backend API can be integrated cleanly later.

---

## Running Locally

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```

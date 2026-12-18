# Design Analysis — Changeworx Consulting (`https://www.changeworx.in/`)

## 1. Visual Architecture Overview
The site combines two cohesive layers from the original Graphy + custom landing page implementation:
1. **Custom Dark Editorial Landing Page (`/`)**: Uses `.cw` scoped variables with deep charcoal/obsidian backgrounds (`#0F0F0F`, `#161616`, `#1C1C1C`), warm ivory text (`#F5F0EB`), muted stone secondary text (`#A8A29E`, `#706C66`), and metallic gold accents (`#C9A84C`, `#E2C872`, `#9E7E2E`).
2. **Graphy Storefront & Inner Pages (`/s/store`, `/sessions`, `/products`, `/memberships`, `/membership`, `/courses/*`, `/products/*`, `/contactus`, `/privacypolicy`, `/termsofuse`, `/refundpolicy`, `/s/checkout`)**: Uses clean light surfaces (`#FFFFFF`, `#F7F7F7`, `#FDFBFB`), primary blue CTA (`#317AE7`), navy-indigo nav link color (`#0A0959`), dark slate copy (`#232228`, `#50596C`), and rounded pill buttons (`25px` / `4px–8px` card radii).

---

## 2. Typography
### Landing Page (`/`)
- **Display / Headings**: `'Playfair Display', Georgia, serif`
  - `h1` (Hero): `clamp(2.6rem, 5.5vw, 4.2rem)` (~`79.2px` at 1440px), weight `500`, line-height `1.15`, letter-spacing `-0.02em`, gradient fill `linear-gradient(135deg, #F5F0EB 0%, #E2C872 100%)` with `-webkit-background-clip: text`.
  - `h1` Subtitle (`.cw-hero-subname`): `Playfair Display` italic, `clamp(1.1rem, 2vw, 1.4rem)`, `#A8A29E`.
  - `h2` (`.cw-title`): `clamp(2rem, 4.5vw, 3.2rem)` (`64px` max), weight `500`, line-height `1.15`, letter-spacing `-0.02em`, `#F5F0EB`.
  - `h3`: `25px` (`1.25rem`–`1.3rem`), weight `500`, `#F5F0EB`.
- **Body**: `'DM Sans', -apple-system, sans-serif` (and `'Inter', sans-serif` on Graphy base)
  - Body text: `16px` (`1rem`), line-height `1.7`–`1.85`, `#A8A29E` / `#F5F0EB`.
- **Monospace Labels / Eyebrows**: `'JetBrains Mono', monospace`
  - `.cw-eyebrow` / `.cw-label`: `0.7rem`–`0.72rem`, uppercase, letter-spacing `0.2em`–`0.25em`, `#C9A84C`, preceded by a `32px`–`40px` × `1px` gold horizontal rule (`::before`).

### Storefront & Inner Pages
- **Font Family**: `'Inter', sans-serif`
- **Navbar links**: `14px`, weight `500`, color `#0A0959`
- **Login Pill Button**: `14px`, weight `600`, color `#FDFBFB`, background `#317AE7`, `border-radius: 25px`, padding `13px 20px`
- **Store / Page Titles**: `#232228` / `#0A0959` / `#1D2939`, bold (`600`–`700`)

---

## 3. Color Palette
### Dark Editorial Tokens (Homepage)
- `--bg-primary`: `#0F0F0F`
- `--bg-secondary`: `#161616`
- `--bg-card`: `#1C1C1C`
- `--bg-card-hover`: `#222222`
- `--bg-accent-subtle`: `#1A1712`
- `--text-primary`: `#F5F0EB`
- `--text-secondary`: `#A8A29E`
- `--text-muted`: `#706C66`
- `--gold`: `#C9A84C`
- `--gold-light`: `#E2C872`
- `--gold-dark`: `#9E7E2E`
- `--gold-glow`: `rgba(201, 168, 76, 0.12)`
- `--border`: `rgba(201, 168, 76, 0.1)`
- `--border-strong`: `rgba(201, 168, 76, 0.25)`
- WhatsApp Accent: `#25D366`

### Global Header, Footer & Store Tokens
- `--headerBGColor`: `#FDFBFB`
- `--headerTextColor`: `#0A0959`
- `--themeColor`: `#317AE7`
- `--themeBGColor`: `#EFF5FE`
- `--themeGrayColor`: `#F5F5F5`
- Footer background: `#F7F7F7`, text `#232228`
- Graphy CTA button: `#000000` background, `#FFFFFF` text, `4px` radius

---

## 4. Layout & Grid Structure
- **Header**: Full-width bar `#FDFBFB`, inner `.navbar` `max-width: 1250px`, centered, padding `0 8px`, height ~`68px`. Contains logo (`36px–40px` square dark lightning bolt), optional rounded search input (`Search`), 4 nav links (`Courses`, `Webinars`, `Digital Products`, `Membership`), cart icon, and blue `Login` pill button.
- **Homepage Container**: `.cw-wrap` `max-width: 1200px`, horizontal padding `clamp(20px, 4vw, 48px)`, vertical section padding `clamp(72px, 9vw, 130px) 0`.
  - Hero: `2-column` grid (`1fr 1fr`, gap `clamp(40px, 6vw, 80px)`), right portrait `max-width: 440px`, `aspect-ratio: 3/4`, bottom gradient fade + `EST. SINCE 2000` tag + offset gold corner frame.
  - Credentials Strip: centered flex wrap row on `#161616` with 4 circular icon badges.
  - About Section: `2-column` grid (`1fr 1fr`), `4/5` portrait with bottom-right overlapping `.cw-quote` box (`max-width: 320px`) + 2×2 highlight cards (`cw-hl-grid`).
  - Endorsement Section: `0.85fr 1.15fr` grid on `#161616`, portrait with bottom caption bar + white-framed scanned recommendation letter.
  - Impact Stats: `4-column` bordered grid (`repeat(4, 1fr)`), gold radial glow behind.
  - Services: `3-column` grid (`repeat(3, 1fr)`), gap `24px`, 6 cards (`01`–`06`) with top gold hover line.
  - 1% Club: `2-column` grid (`1fr 1fr`), left framed card with `1%` hero numeral + inner inset border + `82%` stat pill; right 7-item diamond-bulleted list + gold CTA.
  - Testimonials: `3-column` grid (`repeat(3, 1fr)`), gap `24px`, 6 quote cards with initial-letter circle avatar.
  - Programs: `3-column` grid (`repeat(3, 1fr)`), 3 cards (`FOUNDATION`, `MEMBERSHIP`, `ADVANCED`) with footer action link and format label.
  - Final CTA: centered narrow text block (`max-width: 700px`) with 2 CTA buttons (`Explore All Courses →`, `Upcoming Webinars`).
- **Store / Webinars / Products / Memberships Grids**: `.product-container` centered max-width `1200px`, 3-column responsive card grids.
- **Footer**: Centered flex column on `#F7F7F7`, `padding: 80px 10px`, `row-gap: 30px`.

---

## 5. Visual Behavior & Transitions
- **Scroll reveal**: `.cw-rev` fades in (`opacity: 0 -> 1`, `translateY(36px) -> 0`) via `IntersectionObserver` with `0.9s cubic-bezier(0.16, 1, 0.3, 1)` and staggered delays (`.cw-d1`, `.cw-d2`, `.cw-d3`).
- **Hover states**:
  - `.cw-btn`: `translateY(-2px)` + gold glow shadow + arrow shifts `translateX(4px)`.
  - `.cw-serv` / `.cw-prog` / `.cw-testi-card` / `.cw-hl`: subtle lift (`-2px` to `-4px`) + gold border highlight (`rgba(201,168,76,0.25)` or `#C9A84C`).
  - `.cw-wa`: `scale(1.08)`.

---

## 6. Responsive Breakpoints (Verified from Original CSS & Screenshots)
- **Desktop (`1440×900`, `1366×768`)**: Full multi-column grids (`2-col`, `3-col`, `4-col`), horizontal desktop navbar with search bar & `Login` pill.
- **Tablet (`768×1024`, `<= 968px`)**:
  - Hero, About, Endorsement, Services, Club, Testimonials, Programs collapse to `1fr` (single column).
  - Hero portrait moves above text (`order: -1`), `max-width: 320px`, `aspect-ratio: 1/1`.
  - About quote becomes relative below image.
  - Impact grid becomes `2×2` (`repeat(2, 1fr)`).
  - Header collapses desktop nav links into hamburger menu (`#header-collapse-btn`).
- **Mobile (`390×844`, `360×800`, `<= 600px`)**:
  - Hero stats stack vertically.
  - About highlight grid (`.cw-hl-grid`) and Impact grid (`.cw-impact-grid`) collapse to `1fr`.
  - Credential strip stacks vertically left-aligned.
  - Buttons become full-width (`max-width: 320px`, centered).
  - Mobile navbar shows logo on left, cart + hamburger menu on right, and full-width search bar row underneath on pages with search.

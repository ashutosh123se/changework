# Interaction Inventory — Changeworx Consulting (`https://www.changeworx.in/`)

| Interaction | Location | Expected Behavior (Reference Site) | Implementation Plan / Status |
| :--- | :--- | :--- | :--- |
| Top Navigation Links | Global Header | Navigate to `/s/store`, `/sessions`, `/products`, `/memberships` | Next.js `<Link>` routes (Pending) |
| Mobile Hamburger Menu | Header (`<= 968px`) | Toggles vertical drawer/dropdown of navigation links + Login | Client state toggle (Pending) |
| Header Search Bar | Header (`/`, `/s/store`, `/courses/*`, etc.) | Filters/searches courses & products; submits to `/s/store?q=...` | Client search filter & `/s/store` query param (Pending) |
| Login / Create Account Modal | Header `Login` button, Webinar CTA | Opens modal with Name, Email, Password, Google sign-in placeholder, `Log in` / `Create an Account` toggle | Interactive modal UI; auth backend documented as pending Graphy integration (Pending) |
| Shopping Cart Drawer/Modal | Header Cart icon | Shows cart items, `Add More` (`/s/store`), `Checkout` (`/s/checkout`) | Client cart state + localStorage persistence (Pending) |
| Homepage Scroll Reveal | `/` sections | Elements with `.cw-rev` animate into view on scroll via `IntersectionObserver` | Client `ScrollReveal` component (Pending) |
| Homepage Anchor Smooth Scroll | `Know More` button on `/` | Smooth-scrolls to `#cw-about` | Native smooth anchor scroll (Pending) |
| Homepage CTAs (`Explore Courses`, `Join The 1% Club`, `Enroll Now`, etc.) | `/` Hero, 1% Club, Programs, Final CTA | Original site points to `changeworxconsulting.graphy.com/s/store` & `/sessions`; local reconstruction routes cleanly to `/s/store`, `/membership`, `/sessions` | Internal Next.js routes (Pending) |
| Floating WhatsApp Button | `/` bottom-right | Opens official WhatsApp group invite link in new tab | External `<a target="_blank" rel="noopener noreferrer">` (Pending) |
| Webinar Tabs (`Upcoming 0`, `Past 2`, `All 2`) | `/sessions` | Switches displayed grid between empty upcoming state and the 2 past webinars | Client tab switcher + hash sync (Pending) |
| Course Syllabus Accordions | `/courses/[slug]` | Clicking chapter header toggles lesson list (`ondemand_video` / `PDF` items + `Watch` preview links) | Client accordion component (Pending) |
| Course Preview Player | `/s/preview/courses/[slug]` | Sidebar chapter/lesson selector, Previous/Next buttons, active lesson description, video player frame | Interactive preview UI; live HLS DRM stream documented as protected (Pending) |
| Course Review Submission | `/courses/[slug]` (`Add a review`) | Star rating selector (1–5) + review text box + Submit validation | Interactive client validation & preview state; backend persistence documented as pending (Pending) |
| Membership Plan Radio Selector | `/membership` | Switching between `Yearly` (₹20,400) and `Quarterly` (₹5,400) updates CTA button label & price | Client state selector + checkout/login trigger (Pending) |
| Digital Product FAQ Accordions | `/products/[slug]` | Clicking FAQ question toggles answer visibility | Client accordion component (Pending) |
| Contact Us Form | `/contactus` | Validates Name, Email, Mobile, Message fields; displays submission confirmation or pending integration notice | Client form validation + documented pending backend integration (Pending) |
| Checkout Gate | `/s/checkout` | Account creation / login form prior to payment gateway | Interactive form UI; Graphy payment gateway integration documented as pending (Pending) |
| Aura AI Chat Widget | Bottom-right overlay on live site | Third-party Graphy Aura AI widget | Documented as external third-party SaaS widget; non-intrusive launcher or documented limitation (Pending) |

# Testing & Visual QA Report — `https://www.changeworx.in/`

**Verification Date:** December 17, 2026  
**Target Reference:** `https://www.changeworx.in/` (Amit Pathak — Changeworx Consulting, powered by Graphy)  
**Test Suite:** `tests/qa-verify.mjs` executed against the production Next.js server (`next start -p 3199`) built after the final edit (`npx tsc --noEmit` and `npm run build` exited with code `0`, generating `25/25` static routes).

---

## 1. Automated Route Audit (Desktop `1440×900`)

All 21 public routes returned HTTP `200`, `0` console errors, `0` uncaught page errors, `0` broken images (`brokenImgs: []`), `0` hidden `.cw-rev` reveal elements (`hiddenRevCount: 0`), and `0px` horizontal overflow (`scrollWidth: 1440`, `innerWidth: 1440`, `overflow: false`).

| Route | HTTP | Images | Broken | Overflow | `scrollHeight` |
| --- | --- | --- | --- | --- | --- |
| `/` | 200 | 6 | 0 | No | 9136px |
| `/s/store` | 200 | 5 | 0 | No | 947px |
| `/sessions` | 200 | 3 | 0 | No | 1018px |
| `/sessions/WANT-TO-PRACTICE-NLP-TECHNIQUES-6afbedc9b8bd4747fd736c79` | 200 | 3 | 0 | No | 1309px |
| `/sessions/Workshop-on-NLP-Join-and-Learn-68f3b24fec3d70255c9e6d49` | 200 | 3 | 0 | No | 1289px |
| `/products` | 200 | 6 | 0 | No | 967px |
| `/products/NLP-Practitioner-Exercises-Handbook-6b2133645abcc76b35de0e79` | 200 | 4 | 0 | No | 1175px |
| `/products/Essential-NLP-Practitioners-Manual-V41-6a9bfc62290e7963cec08384` | 200 | 4 | 0 | No | 1175px |
| `/memberships` | 200 | 3 | 0 | No | 967px |
| `/membership` | 200 | 4 | 0 | No | 1641px |
| `/courses/Belief-Transformation-Blueprint-for-Coaches-6acd050b6013fa1b78ac04b5` | 200 | 4 | 0 | No | 4008px |
| `/courses/NLP-FOUNDATION-COURSE-694263c58e95e12894c2ca70` | 200 | 4 | 0 | No | 4540px |
| `/courses/Conversational-Hypnosis-and-the-science-of-secret-influence-68fb9179ad4e8214e6cd4764` | 200 | 6 | 0 | No | 4332px |
| `/s/preview/courses/Belief-Transformation-Blueprint-for-Coaches-6acd050b6013fa1b78ac04b5` | 200 | 13 | 0 | No | 900px |
| `/s/preview/courses/NLP-FOUNDATION-COURSE-694263c58e95e12894c2ca70` | 200 | 23 | 0 | No | 900px |
| `/s/preview/courses/Conversational-Hypnosis-and-the-science-of-secret-influence-68fb9179ad4e8214e6cd4764` | 200 | 17 | 0 | No | 900px |
| `/s/checkout` | 200 | 0 | 0 | No | 900px |
| `/contactus` | 200 | 2 | 0 | No | 1177px |
| `/privacypolicy` | 200 | 2 | 0 | No | 12287px |
| `/termsofuse` | 200 | 2 | 0 | No | 6764px |
| `/refundpolicy` | 200 | 2 | 0 | No | 955px |

---

## 2. Responsive Verification Results

Tested across Laptop (`1366×768`), Tablet (`768×1024`), Mobile (`390×844`), and Small Mobile (`360×800`). All 12 viewport/route combinations passed with `overflow: false` (`scrollWidth === innerWidth`) and `0` broken images (`brokenImgs: 0`).

| Viewport | Dimensions | Tested Routes | Overflow | Broken Images |
| --- | --- | --- | --- | --- |
| Laptop | `1366×768` | `/` | No | 0 |
| Tablet | `768×1024` | `/`, `/s/store`, `/courses/Belief-Transformation-...`, `/contactus` | No | 0 |
| Mobile | `390×844` | `/`, `/s/store`, `/sessions`, `/membership`, `/contactus` | No | 0 |
| Small Mobile | `360×800` | `/`, `/s/store` | No | 0 |

---

## 3. Interactive Functionality Checks

| Check | Route / Component | Verified Result |
| --- | --- | --- |
| Webinar status tabs | `/sessions` | Clicking `Past 2` reveals `WANT TO PRACTICE NLP TECHNIQUES?` (`webinarPastTab: true`) |
| Course syllabus & cart | `/courses/Belief-Transformation-Blueprint-...` | Expanding `Understanding Beliefs` shows `The Structure of Experience` (`lessonVisible: true`); clicking `Buy now for` opens the Shopping Cart dialog (`cartModalVisible: true`) |
| Membership plan toggle | `/membership` | Switching to `Quarterly` updates CTA button to `Buy Quarterly Plan For ₹5400` (`membershipPlanSwitch: true`) |
| Digital product FAQ accordion | `/products/NLP-Practitioner-Exercises-...` | Clicking `What is the refund policy?` expands the FAQ answer (`productFaqAccordion: true`) |
| Contact form validation & UI state | `/contactus` | Empty submission displays validation error (`validationErrorVisible: true`); valid submission displays confirmation banner (`submitOkVisible: true`) |
| Store search filter | `/s/store` | Query `"Hypnosis"` filters grid to 1 matching course card (`matchedCards: 1`) |
| Mobile navigation drawer | `/` (`390×844`) | Hamburger trigger opens the mobile nav drawer (`mobileMenu: true`) |

---

## 4. Visual Comparison & Fixed Defects

- **Homepage Scroll-Reveal Defect (Fixed & Verified):** Initial visual comparison of `local/desktop/home.png`, `local/tablet/home.png`, and `local/mobile/home.png` showed lower-page `.cw-rev` blocks (`Begin Your Transformation` program cards and `The Best Future Awaits You`) remaining at `opacity: 0` when scrolled smoothly or in tall stacked mobile sections. Updated `HomeLanding.tsx` to configure `IntersectionObserver` with `threshold: 0`, `rootMargin: "100px 0px"`, a `rect.top <= vh * 1.1` viewport sweep, and a `hashchange` listener. Rebuilt and re-verified `hiddenRevCount: 0` across Desktop, Tablet, and Mobile full-page screenshots.
- **Visual Parity Inspected Side-by-Side:** Verified `/`, `/s/store`, `/sessions`, `/products`, `/memberships`, `/membership`, `/courses/...`, `/s/preview/courses/...`, `/contactus`, and `/refundpolicy` against reference screenshots for header height/navigation, `.cw` dark luxury gold-and-ivory styling on `/`, Graphy course/product/membership cards, and footer copyright/links (`Amit Pathak © 2026`).

---

## 5. Documented Third-Party & Backend Limitations

Per `docs/missing-assets.md` and `docs/interaction-inventory.md`, third-party SaaS endpoints hosted by Graphy (`changeworx.in`) cannot be executed locally without live backend credentials:

- **Authentication & Checkout:** Login modal (`/s/checkout` & header `Login` modal), Forgot Password OTP, Google OAuth, course enrollment checkout, and contact/enquiry form delivery preserve the exact client-side UI, validation, and local React cart/session state, without live Graphy backend submission.
- **Gated Media & Downloads:** Paid/private course video lessons inside `/s/preview/courses/[slug]`, locked webinar recordings, and authenticated digital product PDF downloads are behind Graphy login gates and require authorized user credentials (documented in `docs/missing-assets.md`).
- **Third-Party Captcha / Support Scripts:** Freshchat widget and invisible reCAPTCHA tokens from Graphy do not run against live external keys offline.

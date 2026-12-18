# Website Map — Changeworx Consulting (`https://www.changeworx.in/`)

## Overview
- **Reference Website**: `https://www.changeworx.in/`
- **Brand / Creator**: Changeworx Consulting — Amit Pathak (Licensed NLP Trainer · Author · Celebrity Coach)
- **Platform**: Graphy (white-labeled creator academy & storefront)
- **Audit Scope**: Discovered via full DOM crawl, navigation links, interactive tabs, and preview routes (Note: `/robots.txt`, `/sitemap.xml`, `/sitemap_index.xml`, `/wp-sitemap.xml` are not exposed / returned 404 or empty on `changeworx.in`).

## Discovered Public Pages (20 URLs)

### 1. Primary Navigation & Storefront Pages
| Page | Canonical Path | HTTP Status | Description |
| :--- | :--- | :--- | :--- |
| Homepage | `/` | 200 | Custom dark-gold landing page for Changeworx Consulting / Amit Pathak |
| Courses Store | `/s/store` | 200 | Course catalog (3 courses) with search bar |
| Webinars | `/sessions` | 200 | Webinar listings with tabs: `Upcoming 0`, `Past 2`, `All 2` |
| Digital Products | `/products` | 200 | Digital downloads catalog (2 free NLP manuals/handbooks) |
| Memberships | `/memberships` | 200 | Membership plans listing (`Members club` — ₹20,400 / yearly) |
| Membership Detail | `/membership` | 200 | `Members club` plan selector (Yearly ₹20,400 vs Quarterly ₹5,400) & included course |
| Checkout / Account Gate | `/s/checkout` | 200 | Create an Account / Log in gate for checkout |

### 2. Individual Course Pages (3 Courses)
| Course Title | Path | Price |
| :--- | :--- | :--- |
| Belief Transformation Blueprint for Coaches | `/courses/Belief-Transformation-Blueprint-for-Coaches-6acd050b6013fa1b78ac04b5` | ₹3,500 (orig. ₹12,000) |
| NLP TOOLKIT FOR COACHES & COUNSELORS: Powerful Techniques & Results | `/courses/NLP-FOUNDATION-COURSE-694263c58e95e12894c2ca70` | ₹3,500 (orig. ₹7,000) |
| Conversational Hypnosis and the science of secret influence | `/courses/Conversational-Hypnosis-and-the-science-of-secret-influence-68fb9179ad4e8214e6cd4764` | ₹3,999 (orig. ₹6,000) — Included in Membership |

### 3. Course Free-Preview Player Pages (3 Pages)
| Course Title | Path | Previewable Lessons |
| :--- | :--- | :--- |
| Preview — Belief Transformation Blueprint for Coaches | `/s/preview/courses/Belief-Transformation-Blueprint-for-Coaches-6acd050b6013fa1b78ac04b5` | 3 free preview video lessons |
| Preview — NLP TOOLKIT FOR COACHES & COUNSELORS | `/s/preview/courses/NLP-FOUNDATION-COURSE-694263c58e95e12894c2ca70` | 5 free preview video lessons |
| Preview — Conversational Hypnosis | `/s/preview/courses/Conversational-Hypnosis-and-the-science-of-secret-influence-68fb9179ad4e8214e6cd4764` | 3 free preview video lessons |

### 4. Individual Webinar Pages (2 Webinars — under `Past 2` / `All 2`)
| Webinar Title | Path | Status | Date/Time |
| :--- | :--- | :--- | :--- |
| WANT TO PRACTICE NLP TECHNIQUES? | `/sessions/WANT-TO-PRACTICE-NLP-TECHNIQUES-6afbedc9b8bd4747fd736c79` | Webinar lapsed | 19 Nov 2026, 08:30 PM |
| Workshop on NLP: Join and Learn | `/sessions/Workshop-on-NLP-Join-and-Learn-68f3b24fec3d70255c9e6d49` | Webinar conducted | 19 Oct 2025, 10:30 AM |

### 5. Individual Digital Product Pages (2 Products)
| Product Title | Path | Price |
| :--- | :--- | :--- |
| NLP Practitioner Exercises Handbook | `/products/NLP-Practitioner-Exercises-Handbook-6b2133645abcc76b35de0e79` | Free |
| Essential NLP Practitioners Manual V4.1 | `/products/Essential-NLP-Practitioners-Manual-V41-6a9bfc62290e7963cec08384` | Free |

### 6. Contact & Legal Pages (4 Pages)
| Page | Path | HTTP Status |
| :--- | :--- | :--- |
| Contact Us | `/contactus` | 200 |
| Privacy Policy | `/privacypolicy` | 200 |
| Terms of Use | `/termsofuse` | 200 |
| Refund Policy | `/refundpolicy` | 200 |

## Navigation Hierarchy
- **Header Navigation**:
  - Brand Logo -> `/`
  - Search Bar (present on `/`, `/s/store`, `/courses/*`, `/contactus`, `/privacypolicy`, `/termsofuse`, `/refundpolicy`)
  - `Courses` -> `/s/store`
  - `Webinars` -> `/sessions`
  - `Digital Products` -> `/products`
  - `Membership` -> `/memberships`
  - Cart Icon (visible on pages with search/cart header; opens Cart modal)
  - `Login` button -> opens Login / Create an Account modal
- **Footer Navigation**:
  - `Launch your Graphy` CTA & `Graphy` link -> `https://graphy.com/products/create-and-sell-course-online?utm_campaign=changeworxconsulting&utm_source=gc&utm_device=website&gref=changeworxconsulting`
  - Social icons: YouTube (`https://www.youtube.com/c/GraphyUniversity`), Telegram (empty `href` on live site)
  - Legal & Contact links: `Privacy policy` (`/privacypolicy`), `Terms of use` (`/termsofuse`), `Contact us` (`/contactus`), `Refund policy` (`/refundpolicy`)
- **Floating Actions on Homepage**:
  - WhatsApp Group link (`https://chat.whatsapp.com/GrtLXvvjF0kLNqmqEDFikn?s=hd&p=i&ilr=4`)
  - Aura AI assistant widget (third-party Graphy chat widget)

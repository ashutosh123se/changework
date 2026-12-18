# Missing or Inaccessible Assets & Third-Party Limitations

This document records every asset, stream, or external service from `https://www.changeworx.in/` that is inaccessible, returns 404 on the origin server, or depends on protected third-party Graphy infrastructure.

## 1. Origin 404 Assets (Missing on Source Server)
| Reference URL | Status on Origin | Impact & Handling |
| :--- | :--- | :--- |
| `https://www.changeworx.in/logo.png` | HTTP 404 | Referenced only in `<meta property="og:image">`; actual header logo uses `https://d502jbuhuh9wk.cloudfront.net/resources/images/yourlogohere.jpg`, which was obtained (`public/assets/logo/yourlogohere.jpg`). |
| `https://www.changeworx.in/favicon.ico` | HTTP 404 | Referenced in `<link rel="icon">`; not present on origin server. |

## 2. Protected Streaming Media & Downloadable Course Files
- **Course Preview Video Streams (`/s/preview/courses/*`)**:
  - The 3 course preview pages play encrypted/tokenized HLS video via `blob:https://www.changeworx.in/...` managed by Graphy's media CDN.
  - Because raw video streams are DRM/blob-protected and unauthorized for redistribution outside Graphy's player, the Next.js reconstruction preserves the full preview player interface, chapter sidebar, lesson durations, descriptions, and Next/Previous lesson navigation while clearly displaying a notice that the protected video stream requires Graphy CDN playback.
- **Locked Course Lessons & Coursebook PDF (`SECTION 4: NLP_Foundation COURSEBOOK` 28 pages, `Practicing vocal variations...` 6 pages)**:
  - Enrolled-only materials require an authenticated paid student account and are not publicly accessible.
- **Digital Product PDF Downloads (`/products/*` — Free Manuals)**:
  - Accessing the actual PDF files requires Graphy learner authentication (`Login` / `Create an Account` gate). The product pages, descriptions, covers, and FAQs are fully reconstructed, and the download/enroll button triggers the account gate / clearly documents the Graphy auth requirement.

## 3. Third-Party SaaS Integrations
- **Graphy Authentication & Payment Gateway (`/s/checkout`, `Login` modal, Google OAuth)**:
  - Live authentication, session cookies, and Razorpay/Graphy payment processing are hosted on Graphy's proprietary backend. Client-side form validation and UI states are preserved, and server integration is documented as pending authorized credentials.
- **Contact Form Submission (`/contactus`) & Course Review Submission**:
  - Form validation and interactive submission feedback are implemented client-side; live email/CRM delivery depends on Graphy's backend endpoint.
- **Aura AI Chat Assistant Widget**:
  - Third-party Graphy Aura AI widget (`talk_*.js`) requires an active Graphy organization token; documented rather than faked with mock AI responses.
- **Telegram Footer Link**:
  - On the live site, the Telegram icon (`<a href="" class="telegramPage">`) has an empty `href`. Preserved faithfully.

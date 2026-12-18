import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { chromium } from "playwright";

const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 3199;
const BASE = `http://127.0.0.1:${PORT}`;
const SS_OUT = path.resolve(
  "C:/Users/Acer/.gemini/antigravity/brain/24da75f8-8cfb-424f-a5e8-a4d42fa65858/scratch/audit-in/screenshots/local"
);
const REPORT_OUT = path.resolve(
  "C:/Users/Acer/.gemini/antigravity/brain/24da75f8-8cfb-424f-a5e8-a4d42fa65858/scratch/audit-in/data/qa-results.json"
);

fs.mkdirSync(path.join(SS_OUT, "desktop"), { recursive: true });
fs.mkdirSync(path.join(SS_OUT, "tablet"), { recursive: true });
fs.mkdirSync(path.join(SS_OUT, "mobile"), { recursive: true });

const ROUTES = [
  "/",
  "/s/store",
  "/sessions",
  "/sessions/WANT-TO-PRACTICE-NLP-TECHNIQUES-6afbedc9b8bd4747fd736c79",
  "/sessions/Workshop-on-NLP-Join-and-Learn-68f3b24fec3d70255c9e6d49",
  "/products",
  "/products/NLP-Practitioner-Exercises-Handbook-6b2133645abcc76b35de0e79",
  "/products/Essential-NLP-Practitioners-Manual-V41-6a9bfc62290e7963cec08384",
  "/memberships",
  "/membership",
  "/courses/Belief-Transformation-Blueprint-for-Coaches-6acd050b6013fa1b78ac04b5",
  "/courses/NLP-FOUNDATION-COURSE-694263c58e95e12894c2ca70",
  "/courses/Conversational-Hypnosis-and-the-science-of-secret-influence-68fb9179ad4e8214e6cd4764",
  "/s/preview/courses/Belief-Transformation-Blueprint-for-Coaches-6acd050b6013fa1b78ac04b5",
  "/s/preview/courses/NLP-FOUNDATION-COURSE-694263c58e95e12894c2ca70",
  "/s/preview/courses/Conversational-Hypnosis-and-the-science-of-secret-influence-68fb9179ad4e8214e6cd4764",
  "/s/checkout",
  "/contactus",
  "/privacypolicy",
  "/termsofuse",
  "/refundpolicy",
];

function slugify(route) {
  return route === "/" ? "home" : route.replace(/^\//, "").replace(/\//g, "__");
}

async function waitForServer(url, timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const r = await fetch(url);
      if (r.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error("Server failed to start within timeout");
}

async function scrollReveal(page) {
  await page.evaluate(async () => {
    for (let y = 0; y <= document.body.scrollHeight; y += 400) {
      window.scrollTo({ top: y, behavior: "instant" });
      await new Promise((r) => setTimeout(r, 100));
    }
    window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" });
    await new Promise((r) => setTimeout(r, 200));
    window.scrollTo({ top: 0, behavior: "instant" });
  });
  await page.waitForTimeout(1200);
}

async function main() {
  const nextBin = path.resolve("node_modules/next/dist/bin/next");
  const server = spawn(process.execPath, [nextBin, "start", "-p", String(PORT), "-H", "127.0.0.1"], {
    stdio: "pipe",
  });
  server.stdout.on("data", (d) => process.stdout.write("[next] " + d.toString()));
  server.stderr.on("data", (d) => process.stderr.write("[next-err] " + d.toString()));

  try {
    await waitForServer(BASE + "/");
    console.log("Local Next.js server ready on", BASE);

    const browser = await chromium.launch({
      executablePath: CHROME_PATH,
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });

    const routeReports = [];
    const responsiveReports = [];
    const interactionReports = {};

    // 1. Desktop audit of all 21 routes
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();

    for (const route of ROUTES) {
      const consoleErrors = [];
      const pageErrors = [];
      const onConsole = (m) => { if (m.type() === "error") consoleErrors.push(m.text()); };
      const onErr = (e) => pageErrors.push(String(e));
      page.on("console", onConsole);
      page.on("pageerror", onErr);

      const resp = await page.goto(BASE + route, { waitUntil: "load", timeout: 25000 });
      await scrollReveal(page);

      const audit = await page.evaluate(() => {
        const brokenImgs = [...document.querySelectorAll("img")]
          .filter((img) => !img.complete || img.naturalWidth === 0)
          .map((img) => img.getAttribute("src"));
        const overflow = document.documentElement.scrollWidth > window.innerWidth + 1;
        const hiddenRevCount = [...document.querySelectorAll(".cw-rev")].filter(
          (el) => parseFloat(getComputedStyle(el).opacity) < 0.99
        ).length;
        return {
          title: document.title,
          imgCount: document.querySelectorAll("img").length,
          brokenImgs,
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
          overflow,
          hiddenRevCount,
          scrollHeight: document.body.scrollHeight,
        };
      });

      const slug = slugify(route);
      await page.screenshot({ path: path.join(SS_OUT, "desktop", `${slug}.png`), fullPage: true });

      routeReports.push({
        route,
        status: resp ? resp.status() : 0,
        consoleErrors,
        pageErrors,
        ...audit,
      });

      page.off("console", onConsole);
      page.off("pageerror", onErr);
      console.log(`Desktop ${route} -> ${resp?.status()} | imgs:${audit.imgCount} broken:${audit.brokenImgs.length} overflow:${audit.overflow}`);
    }

    // 2. Interactive checks
    // 2a. Webinars tabs
    await page.goto(BASE + "/sessions", { waitUntil: "load" });
    await page.getByRole("button", { name: "Past 2" }).click();
    await page.waitForTimeout(200);
    const pastVisible = await page.locator("text=WANT TO PRACTICE NLP TECHNIQUES?").isVisible();
    interactionReports.webinarPastTab = pastVisible;

    // 2b. Course syllabus accordion & Buy now cart
    await page.goto(BASE + "/courses/Belief-Transformation-Blueprint-for-Coaches-6acd050b6013fa1b78ac04b5", { waitUntil: "load" });
    await page.getByRole("button", { name: /Understanding Beliefs/i }).click();
    await page.waitForTimeout(200);
    const lessonVisible = await page.locator("text=The Structure of Experience").isVisible();
    await page.getByRole("button", { name: /Buy now for/i }).click();
    await page.waitForTimeout(200);
    const cartModalVisible = await page.locator("role=dialog[name='Shopping Cart']").isVisible();
    interactionReports.courseSyllabusAndCart = { lessonVisible, cartModalVisible };

    // 2c. Membership radio toggle
    await page.goto(BASE + "/membership", { waitUntil: "load" });
    await page.locator("text=Quarterly").first().click();
    await page.waitForTimeout(200);
    const quarterlyBtnVisible = await page.getByRole("button", { name: /Buy Quarterly Plan For ₹5400/i }).isVisible();
    interactionReports.membershipPlanSwitch = quarterlyBtnVisible;

    // 2d. Product FAQ accordion
    await page.goto(BASE + "/products/NLP-Practitioner-Exercises-Handbook-6b2133645abcc76b35de0e79", { waitUntil: "load" });
    await page.getByRole("button", { name: /What is the refund policy\?/i }).click();
    await page.waitForTimeout(200);
    const faqAnswerVisible = await page.locator("text=do not currently have a return policy").isVisible();
    interactionReports.productFaqAccordion = faqAnswerVisible;

    // 2e. Contact form validation
    await page.goto(BASE + "/contactus", { waitUntil: "load" });
    await page.getByRole("button", { name: "Submit", exact: true }).click();
    const validationErrorVisible = await page.locator("text=Please enter your name.").isVisible();
    await page.fill("#cw-contact-name", "Test User");
    await page.fill("#cw-contact-email", "test@example.com");
    await page.fill("#cw-contact-mobile", "9876543210");
    await page.fill("#cw-contact-message", "Hello Changeworx team");
    await page.getByRole("button", { name: "Submit", exact: true }).click();
    const submitOkVisible = await page.locator("text=Your enquiry passed validation").isVisible();
    interactionReports.contactForm = { validationErrorVisible, submitOkVisible };

    // 2f. Store search filter
    await page.goto(BASE + "/s/store?q=Hypnosis", { waitUntil: "load" });
    await page.waitForTimeout(300);
    const searchFilteredCount = await page.locator("a[href^='/courses/']").count();
    interactionReports.storeSearch = { query: "Hypnosis", matchedCards: searchFilteredCount };

    // 3. Responsive checks across Laptop, Tablet, Mobile, Small Mobile
    const viewports = [
      { label: "laptop", width: 1366, height: 768, routes: ["/"] },
      { label: "tablet", width: 768, height: 1024, routes: ["/", "/s/store", "/courses/Belief-Transformation-Blueprint-for-Coaches-6acd050b6013fa1b78ac04b5", "/contactus"] },
      { label: "mobile", width: 390, height: 844, routes: ["/", "/s/store", "/sessions", "/membership", "/contactus"] },
      { label: "small-mobile", width: 360, height: 800, routes: ["/", "/s/store"] },
    ];

    for (const vp of viewports) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      for (const r of vp.routes) {
        await page.goto(BASE + r, { waitUntil: "load" });
        await scrollReveal(page);
        const check = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
          overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
          brokenImgs: [...document.querySelectorAll("img")].filter((i) => !i.complete || i.naturalWidth === 0).length,
        }));
        responsiveReports.push({ viewport: vp.label, width: vp.width, height: vp.height, route: r, ...check });
        if (vp.label === "tablet" || vp.label === "mobile") {
          await page.screenshot({ path: path.join(SS_OUT, vp.label, `${slugify(r)}.png`), fullPage: true });
        }
      }
    }

    // 3b. Mobile hamburger menu check
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(BASE + "/s/store", { waitUntil: "load" });
    await page.click("#header-collapse-btn");
    await page.waitForTimeout(200);
    const mobileMenuOpen = await page.locator("#mobile-nav-drawer").isVisible();
    await page.screenshot({ path: path.join(SS_OUT, "mobile", "menu-open.png") });
    interactionReports.mobileMenu = mobileMenuOpen;

    await browser.close();

    fs.writeFileSync(
      REPORT_OUT,
      JSON.stringify({ routeReports, responsiveReports, interactionReports }, null, 2)
    );
    console.log("QA verification complete! Results written to", REPORT_OUT);
  } finally {
    server.kill();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

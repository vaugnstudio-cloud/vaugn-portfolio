// CV, December 2026 rewrite. One designed file that is also machine readable.
//
// Why this replaced the two file setup (designed cv.pdf + plain cv-plain.pdf):
// the old designed file used variable Google fonts, which Chromium embeds as
// Type 3 fonts. Two common text extractors lost every word space in it, and
// its two columns put bullets after the sidebar. This version is:
//   · one column, reading order = DOM order, no tables, no header or footer
//   · static Inter files embedded as data URLs (embeds as TrueType, extracts
//     with spaces), tagged PDF, document title set
//   · standard section names, title on its own line, company and dates on the
//     next line in one text run
//   · real job title first. Facts follow the hub claims register: no invented
//     results, agency work credited to Your SocialChef, no dash punctuation.
//
//   node scripts/make-cv.mjs [outDir]          (run from PowerShell)
//
// Writes, into outDir (default public/):
//   cv.pdf                  Senior Graphic Designer version (site download)
//   cv-plain.pdf            same file, kept so old links do not break
//   cv-marketing-digital.pdf  variant for Marketing / Digital Designer posts
// The facts come from data/cv.json (also read by app/resume/page.tsx).
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = process.argv[2] ?? "public";
const PREVIEW = process.env.CV_PREVIEW_DIR ?? "review-shots";

const INK = "#111110", INK2 = "#3B3A35", DIM = "#5C5A53", LINE = "#CFCDC4", ACCENT = "#2A3BD6";

// All CV facts live in data/cv.json, so the PDF and the /resume page on the
// site always say the same thing. Edit the facts there, then run this script.
const { NAME, CONTACT, EXPERIENCE, PROJECTS, ADDITIONAL, EDUCATION, CERTS, VERSIONS } = JSON.parse(
  fs.readFileSync(path.join(HERE, "..", "data", "cv.json"), "utf8"),
);

/* ── Template ──────────────────────────────────────────────── */
const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const linkify = (t) => esc(t).replace(/https:\/\/[^\s<]+[^\s<.,]/g, (u) => `<a href="${u}">${u}</a>`);
const b64 = (w) => fs.readFileSync(path.join(HERE, "cv-fonts", `inter-latin-${w}-normal.woff2`)).toString("base64");
const FACES = [400, 500, 600, 700]
  .map((w) => `@font-face{font-family:'Inter';font-weight:${w};font-style:normal;src:url(data:font/woff2;base64,${b64(w)}) format('woff2');}`)
  .join("");

const entry = (j) => `
  <div class="entry">
    <h3>${esc(j.role)}</h3>
    <p class="meta">${esc(j.org)} | ${esc(j.dates)}</p>
    ${j.note ? `<p class="note">${esc(j.note)}</p>` : ""}
    <ul>${j.bullets.map((b) => `<li>${linkify(b)}</li>`).join("")}</ul>
  </div>`;

const html = (v) => `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">
<title>${NAME}, ${v.headline.replace(" | ", ", ")}, CV</title>
<style>
  ${FACES}
  @page { size: A4; margin: 15mm 17mm 14mm; }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body { font-family: 'Inter', Arial, sans-serif; font-size: 9.7pt; line-height: 1.46; color: ${INK}; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  a { color: inherit; text-decoration: none; }
  h1 { font-size: 21pt; font-weight: 700; line-height: 1.1; }
  .headline { margin-top: 1.4mm; font-size: 11pt; font-weight: 600; color: ${ACCENT}; }
  .contact { margin-top: 2mm; color: ${INK2}; font-size: 8.8pt; line-height: 1.5; }
  h2 { font-size: 9pt; font-weight: 700; color: ${INK}; margin: 4.6mm 0 1.8mm; padding-bottom: 1mm; border-bottom: 1px solid ${LINE}; break-after: avoid; }
  .summary { color: ${INK2}; }
  .entry { margin-top: 2.6mm; }
  .entry:first-of-type { margin-top: 0; }
  h3 { font-size: 10.8pt; font-weight: 700; break-after: avoid; }
  .meta { color: ${INK2}; font-weight: 500; break-after: avoid; }
  .note { color: ${DIM}; margin-top: .4mm; break-after: avoid; }
  ul { margin: 1mm 0 0 4.2mm; }
  li { margin-top: .7mm; padding-left: .6mm; break-inside: avoid; }
  li::marker { color: ${ACCENT}; }
  .line { margin-top: .9mm; break-inside: avoid; }
  .line b { font-weight: 600; }
</style></head><body>
  <h1>${NAME}</h1>
  <p class="headline">${esc(v.headline)}</p>
  <p class="contact">${esc(CONTACT.place)} | Remote<br>
  Email: <a href="mailto:${CONTACT.email}">${CONTACT.email}</a> | Phone: ${CONTACT.phone}<br>
  Portfolio: <a href="https://${CONTACT.site}">https://${CONTACT.site}</a> | LinkedIn: <a href="https://${CONTACT.linkedin}">https://${CONTACT.linkedin}</a></p>

  <h2>Summary</h2>
  <p class="summary">${esc(v.summary)}</p>

  <h2>Work Experience</h2>
  ${EXPERIENCE.map(entry).join("")}

  <h2>Projects</h2>
  ${PROJECTS.map(entry).join("")}

  <h2>Skills</h2>
  ${v.skills.map(([k, t]) => `<p class="line"><b>${esc(k)}:</b> ${esc(t)}</p>`).join("")}

  <h2>Additional Experience</h2>
  ${ADDITIONAL.map((t) => `<p class="line">${esc(t)}</p>`).join("")}

  <h2>Education</h2>
  ${EDUCATION.map((t) => `<p class="line">${esc(t)}</p>`).join("")}

  <h2>Certifications and Training</h2>
  ${CERTS.map((t) => `<p class="line">${esc(t)}</p>`).join("")}
</body></html>`;

fs.mkdirSync(PREVIEW, { recursive: true });
fs.mkdirSync(OUT_DIR, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage();
for (const v of Object.values(VERSIONS)) {
  await page.setContent(html(v), { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(200);
  const out = path.join(OUT_DIR, `${v.file}.pdf`);
  await page.pdf({ path: out, format: "A4", printBackground: true, preferCSSPageSize: true, tagged: true, outline: false });
  console.log(`wrote ${out} (${Math.round(fs.statSync(out).size / 1024)} KB)`);
  fs.writeFileSync(path.join(PREVIEW, `${v.file}.html`), html(v));
}
// Old links to /cv-plain.pdf keep working and now serve the same file.
fs.copyFileSync(path.join(OUT_DIR, "cv.pdf"), path.join(OUT_DIR, "cv-plain.pdf"));
console.log("copied cv.pdf to cv-plain.pdf");
await browser.close();

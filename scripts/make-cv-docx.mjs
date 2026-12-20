// Word (.docx) version of the CV, from the same facts as the PDF and the
// /resume page (data/cv.json). Some application forms ask for a Word file, and
// a plain Word file is the safest format for resume parsing software.
//
// The "docx" package is not a dependency of the site. Install it anywhere and
// pass that folder:
//   node scripts/make-cv-docx.mjs <folder that has node_modules/docx> [outDir]
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const LIB = process.argv[2];
const OUT = process.argv[3] ?? "public";
if (!LIB) throw new Error("Pass the folder that contains node_modules/docx");
const { Document, Packer, Paragraph, TextRun, HeadingLevel, ExternalHyperlink } = createRequire(
  path.join(path.resolve(LIB), "package.json"),
)("docx");

const { NAME, CONTACT, EXPERIENCE, PROJECTS, ADDITIONAL, EDUCATION, CERTS, VERSIONS } = JSON.parse(
  fs.readFileSync(path.join(HERE, "..", "data", "cv.json"), "utf8"),
);

const FONT = "Arial";
const run = (text, o = {}) => new TextRun({ text, font: FONT, size: 20, ...o });
const para = (children, o = {}) => new Paragraph({ children: [].concat(children), spacing: { after: 80 }, ...o });
const h2 = (t) =>
  new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 240, after: 100 },
    children: [run(t, { bold: true, size: 22 })],
  });
const link = (label, url) =>
  new ExternalHyperlink({ link: url, children: [run(label, { style: "Hyperlink" })] });
// Split a line so any https address inside it becomes a real link.
const withLinks = (t) => {
  const out = [];
  let last = 0;
  for (const m of t.matchAll(/https:\/\/[^\s<]+[^\s<.,]/g)) {
    if (m.index > last) out.push(run(t.slice(last, m.index)));
    out.push(link(m[0], m[0]));
    last = m.index + m[0].length;
  }
  if (last < t.length) out.push(run(t.slice(last)));
  return out;
};

const entry = (j) => [
  new Paragraph({
    heading: HeadingLevel.HEADING_3,
    spacing: { before: 160, after: 20 },
    children: [run(j.role, { bold: true, size: 22 })],
  }),
  para(run(`${j.org} | ${j.dates}`, { color: "444444" }), { spacing: { after: 40 } }),
  ...(j.note ? [para(run(j.note, { color: "444444" }), { spacing: { after: 60 } })] : []),
  ...j.bullets.map((b) => new Paragraph({ bullet: { level: 0 }, spacing: { after: 50 }, children: withLinks(b) })),
];

for (const v of Object.values(VERSIONS)) {
  const doc = new Document({
    creator: NAME,
    title: `${NAME}, ${v.headline.replace(" | ", ", ")}, CV`,
    description: "Curriculum vitae",
    sections: [
      {
        properties: { page: { margin: { top: 900, bottom: 900, left: 1000, right: 1000 } } },
        children: [
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            spacing: { after: 60 },
            children: [run(NAME, { bold: true, size: 40 })],
          }),
          para(run(v.headline, { bold: true, size: 22 })),
          para(run(`${CONTACT.place} | Remote`)),
          para(run(`Email: ${CONTACT.email} | Phone: ${CONTACT.phone}`)),
          para([
            run("Portfolio: "),
            link(`https://${CONTACT.site}`, `https://${CONTACT.site}`),
            run(" | LinkedIn: "),
            link(`https://${CONTACT.linkedin}`, `https://${CONTACT.linkedin}`),
          ]),
          h2("Summary"),
          para(run(v.summary)),
          h2("Work Experience"),
          ...EXPERIENCE.flatMap(entry),
          h2("Projects"),
          ...PROJECTS.flatMap(entry),
          h2("Skills"),
          ...v.skills.map(([k, t]) => para([run(`${k}: `, { bold: true }), run(t)])),
          h2("Additional Experience"),
          ...ADDITIONAL.map((t) => para(run(t))),
          h2("Education"),
          ...EDUCATION.map((t) => para(run(t))),
          h2("Certifications and Training"),
          ...CERTS.map((t) => para(run(t))),
        ],
      },
    ],
  });
  const file = path.join(OUT, `${v.file}.docx`);
  fs.writeFileSync(file, await Packer.toBuffer(doc));
  console.log(`wrote ${file}`);
}

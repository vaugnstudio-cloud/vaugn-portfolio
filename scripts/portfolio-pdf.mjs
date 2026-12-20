// Portfolio PDF (December 2026, "Poster wall"): an 18 page 16:9 deck in the
// site's dark look, for applications that ask for a file upload. Same line
// up, facts and credits as the site (data/cases-dec.ts and data/cases.ts).
// The November "proof sheet" deck stays in git history.
//   node scripts/portfolio-pdf.mjs [out.pdf]     (default public/portfolio.pdf)
//   DECK_PREVIEW_DIR=<dir> also saves a JPEG of every slide.
//
// Images are downscaled in the browser and inlined as JPEG data URIs, so the
// deck never touches file:// (this repo path contains spaces) and stays under
// common upload limits. No dash punctuation in deck copy.
import { chromium } from "playwright";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const ROOT = "public";
const OUT = process.argv[2] ?? "public/portfolio.pdf";
const PORT = 4319;
const SITE = "https://vaugn-portfolio.vercel.app";
const MAIL = "vaugn.studio@gmail.com";

const MIME = { ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png" };
const server = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split("?")[0]);
  if (url === "/") { res.writeHead(200, { "Content-Type": "text/html" }); res.end("<!DOCTYPE html><title>prep</title>"); return; }
  const file = path.join(ROOT, url);
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) { res.writeHead(404).end(); return; }
    res.writeHead(200, { "Content-Type": MIME[path.extname(file).toLowerCase()] ?? "application/octet-stream", "Content-Length": st.size });
    fs.createReadStream(file).pipe(res);
  });
});
await new Promise((r) => server.listen(PORT, r));

// ── The line up ────────────────────────────────────────────────
const YSC = "Agency work at Your SocialChef";
const CASES = [
  {
    title: "JUNK", bg: "#e8452c", fg: "#ffffff",
    client: "Restaurant with two venues on the Sunshine Coast, Queensland, Australia",
    credit: `${YSC}, within the restaurant's existing brand`,
    headline: "Ten Christmas ideas for one restaurant, and no two look the same.",
    part: ["Designed all ten posters and their story versions", "Cut out and graded every dish so it sits in its scene", "Built three reels from the same ideas", "Delivered layered PSD files with live, editable type"],
    facts: ["10 poster designs", "6 designs also as 9:16 stories", "3 reels", "1 extra version for the second venue"],
    fan: ["junk-xmas/stamp", "junk-xmas/sleigh", "junk-xmas/food-tree"],
    idea: "One rule for all ten: the Christmas symbol is always made from something on the menu.",
    rows: [
      ["More of the ten posters", ["junk-xmas/sketch", "junk-xmas/phone-plate", "junk-xmas/calendar", "junk-xmas/plate-tree", "junk-xmas/light-tree", "junk-xmas/paper-tree"]],
      ["Stories, and frames from the three reels", ["junk-xmas/story-sleigh", "junk-xmas/story-food-tree", "junk-xmas/story-stamp", "junk-xmas/story-sketch", "dec-motion/junk-reel-phone", "dec-motion/junk-reel-stickers", "dec-motion/junk-reel-colour-pop"]],
    ],
  },
  {
    title: "Coffee N Chaos", bg: "#313f29", fg: "#f3efe6",
    client: "Cafe in Beveridge, Victoria, Australia",
    credit: `${YSC}, within the cafe's brand guide`,
    headline: "A cafe's December in four posters, three stories and one short motion piece.",
    part: ["Designed all four posters, three stories and the Google versions", "Built the 8 second motion piece", "Checked type contrast and safe zones on every file", "Delivered layered PSD files with live type"],
    facts: ["4 posters in 2 sizes each", "3 stories", "3 Google versions", "1 motion piece, 8 seconds"],
    fan: ["cnc-dec/hotcakes", "cnc-dec/new-year", "cnc-dec/christmas"],
    idea: "Let the room do the branding. The brand colours are already in the cafe: green walls, timber tables and terracotta chairs.",
    rows: [
      ["The brunch poster, the stories and a frame from the motion piece", ["cnc-dec/chat", "cnc-dec/story-3", "cnc-dec/story-2", "cnc-dec/story-1", "cnc-dec/story-hotcakes", "cnc-dec/story-new-year", "dec-motion/cnc-motion-1"]],
      ["Google versions", ["cnc-dec/google-bowl", "cnc-dec/google-christmas", "cnc-dec/google-lunch"]],
    ],
    aside: ["Brand guide", "Four colours and two typefaces, from the client.", "Photography", "The cafe's own shoot. Where a photo was too tight, the table or wall was extended.", "Checked", "Type contrast and story safe zones, on every file."],
  },
  {
    title: "Victoria's Pizza", bg: "#1c7a3c", fg: "#fbf4e6",
    client: "Pizza restaurant franchise in Victoria, Australia",
    credit: `${YSC}, within the franchise's existing brand`,
    headline: "Holiday hours and a franchise campaign, each built around one real pizza.",
    part: ["Designed the three trading hours posters and their stories", "Designed the six LinkedIn franchise graphics", "Cut every pizza from the franchise's own photo shoots", "Measured type contrast on every line before delivery"],
    facts: ["3 trading hours posters", "3 matching stories", "6 LinkedIn graphics", "1 New Year poster and story"],
    fan: ["victorias/slice-tree", "victorias/new-year-2027", "victorias/bauble"],
    idea: "Use the product as the picture. A pizza is already round, red and green. A slice is already a tree.",
    rows: [
      ["Holiday trading hours as a poster and as stories, then the franchise campaign for LinkedIn", ["victorias/closed-open", "victorias/story-slice-tree", "victorias/story-bauble", "victorias/story-new-year-2027", "victorias/growth-1"]],
      ["More of the franchise campaign", ["victorias/growth-2", "victorias/growth-5", "victorias/growth-6"]],
    ],
  },
  {
    title: "Augello's", bg: "#17120f", fg: "#f6efe4", panelLine: true,
    client: "Italian restaurant in Balwyn, Melbourne, Australia",
    credit: `${YSC}, within the restaurant's existing brand`,
    headline: "A summer Christmas for an Italian restaurant, tied together with one red ribbon.",
    part: ["Set the idea and designed every piece in the set", "Designed the five part story carousel and the animated stories", "Took the set through six review rounds", "Delivered layered PSD files with live type"],
    facts: ["5 part story carousel", "5 animated stories", "2 closing date designs", "Posters, Google graphics and 2 pop ups"],
    fan: ["augellos-xmas/festive-break", "augellos-xmas/table-waiting", "augellos-xmas/new-year"],
    idea: "Christmas in Melbourne is in summer. So the set has cherries, bay leaves and blood oranges, and no snow.",
    rows: [
      ["A five part story carousel on one ribbon, then two more of the posters", ["augellos-xmas/carousel-1", "augellos-xmas/carousel-2", "augellos-xmas/carousel-3", "augellos-xmas/carousel-4", "augellos-xmas/carousel-5", "augellos-xmas/bring-everyone", "augellos-xmas/calendar-photo"]],
      ["Google graphics, the website pop up and frames from two animated stories", ["augellos-xmas/google-table", "augellos-xmas/google-gather", "augellos-xmas/popup-mobile", "dec-motion/augellos-xmas-story-2", "dec-motion/augellos-xmas-story-5"]],
    ],
  },
  {
    title: "General Chicken Co.", bg: "#2b1509", fg: "#fff4dc",
    client: "Chicken shop in Macleod, Melbourne, Australia",
    credit: `${YSC}. The window decals follow the client's own designs`,
    headline: "A shopfront dressed for Christmas, and the campaign that matched it.",
    part: ["Rebuilt the four decals at 470 by 868 mm and redrew the artwork at print size", "Built the A1 poster on the client's layout with a new, dressed turkey photo", "Made every print ready PDF and checked each one against the layered file", "Designed the digital campaign: posters, ad posters, Google posts, pop ups and stories"],
    facts: ["4 window decals", "3 posters for print", "8 print ready PDFs", "15 digital pieces"],
    fan: ["gcco-xmas/decal-2", "gcco-xmas/a1-poster", "gcco-xmas/new-year"],
    idea: "Follow the client's design exactly for print. Then use the A1 turkey as the hero everywhere else.",
    rows: [
      ["Online: a poster, an ad poster, an organic poster and a Google post", ["gcco-xmas/merry-christmas", "gcco-xmas/ad-not-this-year", "gcco-xmas/best-of-gcco", "gcco-xmas/google-enquire"]],
      ["For print: three of the four window decals, rebuilt at 470 by 868 mm from the client's own designs", ["gcco-xmas/decal-1", "gcco-xmas/decal-3", "gcco-xmas/decal-4"],
        [["Print files", "Four window decals, an A1 poster in two versions and a square poster. Each went to the printer as a CMYK PDF with bleed, crop marks and a slug."],
         ["The check that caught 16 mm", "Building the layered files showed that two centred lines sat 16 mm to the left. The cause was a stray space in the text. It was fixed in every file before anything went to print."],
         ["The client's design, at print size", "The decals match the owner's references: same layout, same characters, same placement. I redrew the artwork so it holds at full size."],
         ["Fine at viewing distance", "The A1 photo prints at about 143 pixels per inch. That is right for a poster read from a metre away."]]],
    ],
  },
  {
    title: "MedSync", bg: "#dfe9ee", fg: "#0f2a3a",
    client: "Psychiatry clinic, California, US",
    credit: "Freelance project, direct client",
    headline: "A psychiatry clinic website, designed, written and built in Framer.",
    part: ["Designed the pages, the typography and the colour palette", "Wrote the website copy", "Built it in Framer for desktop and mobile", "The client supplied the logo"],
    facts: ["Website design", "Website copy", "Framer build", "Live at medsyncmentalhealth.com"],
    screen: ["live/medsync-d-hero", "live/medsync-m-hero"],
  },
  {
    title: "The Hill", bg: "#1f3a3d", fg: "#f4efe6",
    client: "Restaurant in Berwick, Victoria, Australia",
    credit: YSC,
    headline: "Two lunch campaigns, each delivered as posters, a Google graphic and animated stories.",
    part: ["Designed the poster, Google and story layouts for both campaigns", "Refined the title treatment so every piece in a set matches", "Prepared the animated stories from the approved posters"],
    facts: ["6 vertical posters", "2 Google graphics", "6 animated stories", "Photography is the venue's own"],
    fan: ["the-hill/sl-poster-1", "the-hill/lh-poster-2", "the-hill/lh-poster-1"],
  },
  {
    title: "Your SocialChef", bg: "#2a3bd6", fg: "#ffffff",
    client: "Marketing agency for restaurants and hospitality venues, Australia",
    credit: "My employer. Senior Graphic Designer since September 2026, Brand and Web Designer from February 2023",
    headline: "Design across 20+ client accounts, and the checks the team's work passes before a client sees it.",
    part: ["Design campaign and social graphics for the agency's clients", "Review the design team's work before it goes to clients", "Built safe zone templates for four formats and a six point check"],
    facts: ["With the agency since 2023", "Promoted in 2026", "20+ client accounts over several years", "Remote, in Australian business hours"],
    fan: ["recent/kumars-navratri", "cnc/vertical-poster", "recent/sincero-christmas"],
  },
];

const RING = ["junk-xmas/sleigh", "cnc-dec/hotcakes", "victorias/new-year-2027", "augellos-xmas/table-waiting", "junk-xmas/stamp", "cnc-dec/new-year", "victorias/slice-tree", "gcco-xmas/a1-poster", "junk-xmas/food-tree", "augellos-xmas/festive-break", "junk-xmas/phone-plate", "victorias/bauble"];

// Thirty posters, nine clients, none shown twice.
const WALL = [
  ["junk-xmas/polaroid-tree", "cnc-dec/christmas", "victorias/closed-open", "augellos-xmas/bring-everyone", "gcco-xmas/merry-christmas", "recent/oliveto-wreath", "junk-xmas/calendar", "the-hill/lh-poster-2", "cnc-dec/hotcakes", "augellos-xmas/festive-break"],
  ["the-hill/lh-poster-1", "recent/kumars-navratri", "junk-xmas/light-tree", "augellos-xmas/new-year", "gcco-xmas/new-year", "recent/oliveto-clock", "junk-xmas/sleigh", "victorias/slice-tree", "cnc-dec/chat", "gcco-xmas/ad-not-this-year"],
  ["junk-xmas/sketch", "victorias/bauble", "recent/sincero-christmas", "junk-xmas/paper-tree", "gcco-xmas/best-of-gcco", "cnc/vertical-poster", "junk-xmas/stamp", "augellos-xmas/table-waiting", "victorias/new-year-2027", "junk-xmas/plate-tree"],
];
if (new Set(WALL.flat()).size !== 30) throw new Error("the wall must hold 30 different posters");

// ── Images: each used size is its own downscaled JPEG ──────────
// size name -> [max width, max height] in px, about 1.5x the shown size.
const SIZES = { fan: [660, 850], row: [700, 430], thumb: [230, 300], ring: [360, 450], wall: [250, 320], screen: [1100, 800], phone: [330, 700] };
const want = new Map();
const use = (key, size) => { want.set(`${key}@${size}`, [key, size]); return `${key}@${size}`; };
for (const c of CASES) {
  for (const k of c.fan ?? []) { use(k, "fan"); use(k, "thumb"); }
  for (const [, keys] of c.rows ?? []) for (const k of keys) use(k, "row");
  if (c.screen) { use(c.screen[0], "screen"); use(c.screen[1], "phone"); }
}
for (const k of RING) use(k, "ring");
for (const k of WALL.flat()) use(k, "wall");

const browser = await chromium.launch();
const prep = await browser.newPage();
await prep.goto(`http://localhost:${PORT}/`);
const data = {};
for (const [id, [key, size]] of want) {
  data[id] = await prep.evaluate(async ([src, maxW, maxH]) => {
    const img = new Image(); img.src = src; await img.decode();
    const s = Math.min(1, maxW / img.naturalWidth, maxH / img.naturalHeight);
    const c = document.createElement("canvas"); c.width = Math.round(img.naturalWidth * s); c.height = Math.round(img.naturalHeight * s);
    const g = c.getContext("2d"); g.imageSmoothingQuality = "high"; g.drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL("image/jpeg", 0.7);
  }, [`/images/${key}.jpg`, ...SIZES[size]]);
}
await prep.close();
server.close();
if (process.env.DECK_SIZES) {
  const by = {};
  for (const [id, [, size]] of want) by[size] = (by[size] ?? 0) + data[id].length * 0.75;
  console.log("image bytes by size:", Object.entries(by).map(([k, v]) => `${k} ${(v / 1048576).toFixed(2)} MB`).join(", "));
}

const src = (key, size) => data[`${key}@${size}`];
const W = 1600, H = 900;
const pad = (n) => String(n).padStart(2, "0");

// ── The VA monogram, same geometry as components/Monogram.tsx ──
const MONO = (() => {
  const k = 30, T = 21, t = 6.5, ov = 2.5, Yb = 100 + ov, Ya = -ov;
  const L1 = (y) => (k * y) / 100, L2 = (y) => T + (k * y) / 100, Vbx = L1(Yb);
  const L4 = (y) => Vbx + (k * (Yb - y)) / 100, L3 = (y) => L4(y) - t, Apx = L3(Ya);
  const L6 = (y) => Apx + (k * (y - Ya)) / 100, L5 = (y) => L6(y) - T;
  const meet = (f, g) => { let lo = -10, hi = 110; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if ((f(lo) - g(lo)) * (f(m) - g(m)) <= 0) hi = m; else lo = m; } return lo; };
  const yC1 = meet(L2, L3), yC2 = meet(L4, L5), b0 = 65.5, b1 = 65.5 + t * 1.3;
  const pts = (a) => a.map((p) => p.map((v) => v.toFixed(2)).join(",")).join(" ");
  return {
    w: L6(100), h: Yb - Ya, ya: Ya,
    body: pts([[0, 0], [T, 0], [L2(yC1), yC1], [Apx, Ya], [L6(100), 100], [L5(100), 100], [L4(yC2), yC2], [Vbx, Yb]]),
    bar: pts([[L4(b0) - 0.3, b0], [L5(b0) + 0.3, b0], [L5(b1) + 0.3, b1], [L4(b1) - 0.3, b1]]),
  };
})();
const monogram = (h, color = "#f2f1ec", bar = "#2a3bd6") =>
  `<svg viewBox="0 ${MONO.ya} ${MONO.w.toFixed(2)} ${MONO.h.toFixed(2)}" style="height:${h}px;width:${((h * MONO.w) / MONO.h).toFixed(1)}px;display:block"><polygon points="${MONO.body}" fill="${color}"/><polygon points="${MONO.bar}" fill="${bar}"/></svg>`;
const monoPattern = (() => {
  const cw = 150, ch = 188, mh = 98, s = mh / MONO.h, mw = MONO.w * s;
  return `<svg width="100%" height="100%" style="position:absolute;inset:0;color:#1d1d1a"><defs><pattern id="va" width="${cw}" height="${ch}" patternUnits="userSpaceOnUse"><g transform="translate(${(cw - mw) / 2} ${(ch - mh) / 2 - MONO.ya * s}) scale(${s})" fill="none" stroke="currentColor" stroke-width="${1.4 / s}"><polygon points="${MONO.body}"/><polygon points="${MONO.bar}"/></g></pattern></defs><rect width="100%" height="100%" fill="url(#va)"/></svg>`;
})();

// ── Slides ─────────────────────────────────────────────────────
const slides = [];
const foot = (i, n, color = "#8f8d85") => `<div class="foot mono" style="color:${color}"><span>Vaugn Almeida · Portfolio 2026</span><span>${pad(i)} / ${pad(n)}</span></div>`;

// 1. Cover: the name inside a ring of posters.
slides.push(() => {
  // Each card sits where a real 3D ring would put it. The transform is the
  // flat part of that projection, so the PDF keeps the posters as sharp images.
  const R = 600, P = 2300, TILT = (-13 * Math.PI) / 180, ROLL = (-2 * Math.PI) / 180;
  const project = (u, v, a) => {
    const x = u * Math.cos(a) + R * Math.sin(a), z = -u * Math.sin(a) + R * Math.cos(a);
    const y2 = v * Math.cos(TILT) - z * Math.sin(TILT), z2 = v * Math.sin(TILT) + z * Math.cos(TILT);
    const x3 = x * Math.cos(ROLL) - y2 * Math.sin(ROLL), y3 = x * Math.sin(ROLL) + y2 * Math.cos(ROLL);
    const k = P / (P - z2);
    return [x3 * k, y3 * k, z2];
  };
  const cards = RING.map((key, i) => {
    const a = (i * 30 * Math.PI) / 180;
    const [e, f, z] = project(0, 0, a), [ux, uy] = project(1, 0, a), [vx, vy] = project(0, 1, a);
    let m = [ux - e, uy - f, vx - e, vy - f];
    const det = m[0] * m[3] - m[1] * m[2];
    if (Math.abs(det) < 0.08) return "";            // edge on to the viewer
    if (det < 0) m = [-m[0], -m[1], m[2], m[3]];     // far side: keep the poster readable
    const dim = (0.66 * (1 - (Math.cos(a) + 1) / 2)).toFixed(2);
    return `<div class="rc" style="z-index:${Math.cos(a) > 0.7 ? 10 + Math.round(z) : z > 0 ? 3 : 1};transform:matrix(${[...m, e, f].map((n) => n.toFixed(4)).join(",")})"><img src="${src(key, "ring")}" alt=""><i style="opacity:${dim}"></i></div>`;
  }).join("");
  return `<section class="slide cover">
  <div class="bar mono"><span class="lock">${monogram(22)}<b>Vaugn Almeida</b></span><span>Portfolio 2026</span><span>Senior Graphic Designer</span></div>
  <div class="scene">${cards}<h1 class="mega fit" data-max="1360" style="font-size:230px">Vaugn Almeida<span class="acc">.</span></h1></div>
  <div class="base">
    <p>I design the campaigns restaurants post, print and run as ads. Posters, stories, Google graphics, print and motion.</p>
    <div class="mono links"><a href="mailto:${MAIL}">${MAIL}</a><a href="${SITE}">vaugn-portfolio.vercel.app</a><a href="https://linkedin.com/in/vaugn-almeida">linkedin.com/in/vaugn-almeida</a></div>
  </div>
</section>`;
});

// 2. About and experience.
slides.push((i, n) => `<section class="slide about">
  <div>
    <p class="mono acc">About</p>
    <h2 class="display" style="font-size:78px;margin-top:24px">One brief in,<br><span class="acc">every format</span> out.</h2>
    <p class="body" style="margin-top:30px">I am a Senior Graphic Designer at Your SocialChef, an Australian marketing agency for restaurants and hospitality venues. I take a restaurant's own food, type and colour and turn them into an idea people stop for. Then I make it work as a post, a story, a Google graphic, a print file and a few seconds of motion.</p>
    <p class="body" style="margin-top:16px">I also review the design team's work before it reaches clients: copy and offer details, layout, safe zones and brand consistency.</p>
    <div class="stats">${[["20+", "Client accounts, over several years"], ["5+", "Years in design"], ["2023", "Joined an Australian agency, remote"], ["2026", "Promoted to Senior Graphic Designer"]].map(([v, l]) => `<div><b class="display">${v}</b><span>${l}</span></div>`).join("")}</div>
  </div>
  <div>
    <p class="mono acc">Experience</p>
    <div style="margin-top:14px">${[
      ["Sep 2026 to now", "Senior Graphic Designer, Your SocialChef"],
      ["Feb 2023 to Sep 2026", "Brand and Web Designer, Your SocialChef. 20+ client accounts over several years"],
      ["Feb 2021 to Dec 2022", "Brand Designer, Lucia's Kitchen and Pomodoro Pizza"],
      ["2025", "Freelance project: MedSync clinic website, design, copy and build"],
      ["2023 to 2025", "Also: design and billing roles for US healthcare companies"],
    ].map(([w, t]) => `<div class="xp"><span class="mono">${w}</span><span>${t}</span></div>`).join("")}</div>
    <p class="mono acc" style="margin-top:34px">Looking for</p>
    <p class="body" style="margin-top:8px;color:#f2f1ec">A senior graphic, marketing or digital design role. Remote, full time.</p>
    <p class="mono acc" style="margin-top:26px">Tools</p>
    <p class="body" style="margin-top:8px;color:#f2f1ec">Photoshop, Illustrator, InDesign, Figma, After Effects, Framer</p>
  </div>
  <div class="band">${["Posters", "Stories", "Google ads", "Print", "Motion", "Web pages", "Pop ups", "Carousels", "Posters"].map((f) => `<span class="display">${f}</span>${monogram(30, "#ffffff", "#0d0d0c")}`).join("")}</div>
  ${foot(i, n)}
</section>`);

// 3. Selected work: eight tiles in each client's colour.
slides.push((i, n) => `<section class="slide index">
  <div class="head"><h2 class="mega" style="font-size:150px">Selected work<span class="acc">.</span></h2><p class="body" style="max-width:380px"><span class="mono acc">(${pad(CASES.length)}) projects</span><br>Seven are from my work at Your SocialChef. One is a freelance website for a clinic in California.</p></div>
  <div class="tiles">${CASES.map((c, j) => `<div class="tile" style="background:${c.bg};color:${c.fg}${c.panelLine ? ";outline:1px solid #2b2b27;outline-offset:-1px" : ""}">
    <span class="mono" style="color:inherit">${pad(j + 1)}</span><b class="display">${c.title}</b>
    ${c.fan ? `<div class="mini">${c.fan.map((k, x) => `<img class="p${x}" src="${src(k, "thumb")}" alt="">`).join("")}</div>` : `<div class="mini"><img class="scr" src="${src(c.screen[0], "screen")}" alt=""></div>`}
  </div>`).join("")}</div>
  ${foot(i, n)}
</section>`);

// 4 onward: each project opens on a split page in the client's colour.
const opener = (c, j) => (i, n) => `<section class="slide split">
  <div class="info">
    <div>
      <div class="mono lock">${monogram(18)}<span>${pad(j + 1)} / ${pad(CASES.length)}</span></div>
      <p class="mono acc" style="margin-top:40px;line-height:1.5">${c.credit}</p>
      <h2 class="display" style="font-size:${c.headline.length > 84 ? 34 : 38}px;line-height:1.06;margin-top:18px">${c.headline}</h2>
      <p class="client">${c.client}</p>
      <p class="mono" style="margin-top:30px">My part</p>
      <ul>${c.part.map((p) => `<li>${p}</li>`).join("")}</ul>
    </div>
    <div>
      <div class="facts">${c.facts.map((f) => `<span>${f}</span>`).join("")}</div>
      ${foot(i, n)}
    </div>
  </div>
  <div class="panel" style="background:${c.bg};color:${c.fg}${c.panelLine ? ";border-left:1px solid #2b2b27" : ""}">
    <div class="ttl"><h3 class="mega fit" data-max="900" style="font-size:230px">${c.title}</h3></div>
    ${c.fan ? `<div class="fan">${c.fan.map((k, x) => `<img class="f${x}" src="${src(k, "fan")}" alt="">`).join("")}</div>`
      : `<div class="screens"><div class="browser"><i></i><img src="${src(c.screen[0], "screen")}" alt=""></div><div class="phone"><img src="${src(c.screen[1], "phone")}" alt=""></div></div>`}
  </div>
</section>`;

// ...and the five December campaigns get a second page with the rest of the set.
const sheet = (c, j) => (i, n) => `<section class="slide sheet">
  <div class="top"><h2 class="display">${c.title.replace(/\.$/, "")}<span class="acc">.</span></h2><p class="body">${c.idea}</p></div>
  <div class="gallery"${c.aside ? ' style="right:288px"' : ""}>${c.rows.map(([label, keys, notes]) => `<div class="grow"><p class="mono">${label}</p><div class="imgs"${notes ? " data-rest" : ""}>${keys.map((k) => `<img src="${src(k, "row")}" alt="">`).join("")}${notes ? `<div class="notes">${notes.map(([h, t]) => `<div><p class="mono acc">${h}</p><p>${t}</p></div>`).join("")}</div>` : ""}</div></div>`).join("")}</div>
  ${c.aside ? `<div class="aside">${c.aside.map((t, x) => (x % 2 ? `<p>${t}</p>` : `<p class="mono acc">${t}</p>`)).join("")}</div>` : ""}
  ${foot(i, n)}
</section>`;

CASES.forEach((c, j) => { slides.push(opener(c, j)); if (c.rows) slides.push(sheet(c, j)); });

// The wall: three rows of posters, running off the page.
slides.push((i, n) => {
  return `<section class="slide wallp">
  <div class="head"><h2 class="mega" style="font-size:150px">The wall<span class="acc">.</span></h2><p class="body" style="max-width:540px">Thirty posters from late 2026, for nine clients. Most use the client's own photography. Where a shoot did not cover a scene, I built it with image tools from the client's own photos and finished it by hand.</p></div>
  <div class="wall">${WALL.map((r, x) => `<div class="wrow" style="margin-left:${[-40, -100, -10][x]}px">${r.map((k) => `<img src="${src(k, "wall")}" alt="">`).join("")}</div>`).join("")}</div>
</section>`;
});

// Contact.
slides.push(() => `<section class="slide contact">
  ${monoPattern}
  <div class="big">${monogram(470)}</div>
  <div class="in">
    <p class="mono acc">Open to a senior graphic, marketing or digital design role</p>
    <h2 class="mega" style="font-size:300px;margin-top:70px"><a href="mailto:${MAIL}">Let's talk<span class="acc">.</span></a></h2>
    <p class="mail"><a href="mailto:${MAIL}">${MAIL}</a></p>
    <p class="body" style="margin-top:14px">Every project, with the brief, my decisions and what I delivered: <a href="${SITE}/work" style="color:#93a0ff">vaugn-portfolio.vercel.app/work</a></p>
    <div class="foot mono" style="color:#bdbbb2"><a href="https://linkedin.com/in/vaugn-almeida">linkedin.com/in/vaugn-almeida</a><span>Greater Manila Area, Philippines, GMT+8</span><span>Remote, full time</span></div>
  </div>
</section>`);

const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Vaugn Almeida, Portfolio 2026</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..700&family=Instrument+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap">
<style>
  @page { size: ${W}px ${H}px; margin: 0; }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: 'Instrument Sans', sans-serif; color: #f2f1ec; background: #0d0d0c; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .slide { width: ${W}px; height: ${H}px; background: #0d0d0c; padding: 56px 72px; position: relative; overflow: hidden; page-break-after: always; }
  .slide:last-child { page-break-after: auto; }
  .mono { font-family: 'IBM Plex Mono', monospace; font-size: 13px; font-weight: 500; letter-spacing: .14em; text-transform: uppercase; color: #8f8d85; }
  .acc { color: #93a0ff; }
  a { color: inherit; text-decoration: none; }
  .display { font-family: 'Bricolage Grotesque', sans-serif; font-weight: 600; letter-spacing: -.04em; line-height: .96; }
  .mega { font-family: 'Bricolage Grotesque', sans-serif; font-weight: 600; letter-spacing: -.055em; line-height: .84; white-space: nowrap; }
  .body { font-size: 19px; line-height: 1.5; color: #bdbbb2; }
  img { display: block; }
  .lock { display: flex; align-items: center; gap: 12px; }
  .foot { position: absolute; left: 72px; right: 72px; bottom: 30px; display: flex; justify-content: space-between; font-size: 11px; }

  /* cover */
  .cover { padding: 0; }
  .cover .bar { position: absolute; left: 72px; right: 72px; top: 40px; display: flex; justify-content: space-between; align-items: center; z-index: 5; }
  .cover .bar b { font-weight: 500; color: #f2f1ec; }
  .scene { position: absolute; left: 0; right: 0; top: 0; height: 760px; }
  .scene h1 { position: absolute; left: 0; right: 0; top: 228px; text-align: center; z-index: 5; }
  .rc { position: absolute; left: 50%; top: 368px; width: 188px; height: 235px; margin: -117.5px 0 0 -94px; border-radius: 7px; overflow: hidden; background: #1f1f1c; }
  .rc img { width: 100%; height: 100%; object-fit: cover; }
  .rc i { position: absolute; inset: 0; background: #0d0d0c; }
  .base { position: absolute; left: 72px; right: 72px; bottom: 44px; display: flex; justify-content: space-between; align-items: flex-end; gap: 60px; z-index: 5; }
  .base p { font-size: 24px; line-height: 1.3; max-width: 760px; }
  .base .links { display: grid; gap: 9px; text-align: right; color: #bdbbb2; }

  /* about */
  .about { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; padding-top: 64px; align-content: start; }
  .band { position: absolute; left: 0; right: 0; bottom: 76px; height: 82px; background: #2a3bd6; display: flex; align-items: center; gap: 34px; padding-left: 40px; white-space: nowrap; overflow: hidden; }
  .band span { font-size: 42px; color: #fff; }
  .band svg { flex: none; }
  .stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0; margin-top: 34px; border-top: 1px solid #2b2b27; }
  .stats div { padding: 20px 14px 0 0; }
  .stats b { display: block; font-size: 46px; color: #f2f1ec; }
  .stats span { display: block; margin-top: 8px; font-size: 14px; line-height: 1.35; color: #bdbbb2; }
  .xp { display: grid; grid-template-columns: 220px 1fr; gap: 16px; padding: 17px 0; border-bottom: 1px solid #2b2b27; font-size: 19px; line-height: 1.35; }
  .xp .mono { font-size: 12px; padding-top: 5px; }

  /* selected work */
  .head { display: flex; justify-content: space-between; align-items: flex-end; gap: 40px; }
  .tiles { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-top: 34px; }
  .tile { height: 296px; border-radius: 14px; padding: 20px 22px; position: relative; overflow: hidden; }
  .tile b { display: block; font-size: 30px; margin-top: 8px; }
  .mini { position: absolute; left: 0; right: 0; bottom: -26px; height: 186px; }
  .mini img { position: absolute; height: 180px; width: auto; border-radius: 5px; left: 50%; top: 0; }
  .mini .p0 { transform: translateX(-50%) translateX(-96px) translateY(14px) rotate(-9deg); }
  .mini .p2 { transform: translateX(-50%) translateX(96px) translateY(14px) rotate(9deg); }
  .mini .p1 { transform: translateX(-50%); z-index: 2; }
  .mini .scr { height: auto; width: 270px; transform: translateX(-50%); border-radius: 6px; top: 10px; }

  /* project opener */
  .split { padding: 0; display: grid; grid-template-columns: 600px 1fr; }
  .info { padding: 56px 44px 0 72px; display: flex; flex-direction: column; justify-content: space-between; position: relative; }
  .info .lock span { color: #f2f1ec; }
  .info .client { margin-top: 16px; font-size: 17px; line-height: 1.4; color: #8f8d85; }
  .info ul { list-style: none; margin-top: 10px; }
  .info li { font-size: 17px; line-height: 1.38; color: #bdbbb2; padding: 9px 0; border-top: 1px solid #2b2b27; }
  .facts { display: grid; grid-template-columns: 1fr 1fr; gap: 0 20px; margin-bottom: 78px; }
  .facts span { font-size: 15px; line-height: 1.3; padding: 10px 0; border-top: 1px solid #f2f1ec; }
  .info .foot { left: 72px; right: 44px; }
  .panel { position: relative; overflow: hidden; }
  .ttl { position: absolute; left: 48px; right: 48px; top: 30px; height: 212px; display: flex; align-items: flex-end; }
  .fan { position: absolute; left: 0; right: 0; top: 222px; bottom: 0; }
  /* Soft shadows are stored as pictures in the PDF, so only the front poster has one. */
  .fan img { position: absolute; left: 50%; border-radius: 10px; }
  .fan .f1 { height: 610px; top: 0; transform: translateX(-50%); z-index: 2; box-shadow: 0 26px 50px -18px rgba(0,0,0,.5); }
  .fan .f0 { height: 520px; top: 66px; transform: translateX(-50%) translateX(-292px) rotate(-8deg); }
  .fan .f2 { height: 520px; top: 66px; transform: translateX(-50%) translateX(292px) rotate(8deg); }
  .screens { position: absolute; left: 60px; right: 60px; top: 286px; }
  .browser { border-radius: 12px; overflow: hidden; background: #fff; box-shadow: 0 30px 60px -24px rgba(15,42,58,.45); }
  .browser i { display: block; height: 30px; background: #f3f6f8; border-bottom: 1px solid #d5dde2; }
  .browser img { width: 100%; height: 452px; object-fit: cover; object-position: top; }
  .phone { position: absolute; right: -14px; top: 138px; width: 210px; border-radius: 26px; border: 7px solid #0f2a3a; overflow: hidden; background: #fff; box-shadow: 0 30px 50px -20px rgba(15,42,58,.5); }
  .phone img { width: 100%; height: 410px; object-fit: cover; object-position: top; }

  /* project sheet */
  .sheet { padding-top: 44px; }
  .sheet .top { display: flex; justify-content: space-between; align-items: flex-end; gap: 60px; padding-bottom: 16px; border-bottom: 1px solid #2b2b27; }
  .sheet .top h2 { font-size: 56px; white-space: nowrap; }
  .sheet .top p { max-width: 780px; font-size: 20px; line-height: 1.36; color: #f2f1ec; text-align: right; }
  .gallery { position: absolute; left: 72px; right: 72px; top: 142px; bottom: 60px; }
  .grow + .grow { margin-top: 16px; }
  .grow .mono { margin-bottom: 9px; font-size: 12px; }
  .imgs { display: flex; gap: 14px; justify-content: space-between; }
  .imgs img { height: 300px; width: auto; border-radius: 7px; flex: none; }
  .imgs[data-rest] { justify-content: flex-start; }
  .notes { flex: 1; margin-left: 30px; display: grid; grid-template-columns: 1fr 1fr; gap: 0 34px; align-content: space-between; }
  .notes > div { border-top: 1px solid #f2f1ec; padding-top: 12px; }
  .notes p { font-size: 16.5px; line-height: 1.4; color: #bdbbb2; }
  .notes p.mono { font-size: 12px; margin-bottom: 8px; }
  .aside { position: absolute; right: 72px; top: 173px; width: 186px; }
  .aside p { font-size: 16px; line-height: 1.42; color: #bdbbb2; margin-bottom: 26px; }
  .aside p.mono { font-size: 12px; margin-bottom: 8px; padding-top: 12px; border-top: 1px solid #f2f1ec; }

  /* the wall */
  .wallp { padding-bottom: 0; }
  .wall { position: absolute; left: 0; right: 0; top: 252px; transform: rotate(-3deg); transform-origin: 50% 0; }
  .wrow { display: flex; gap: 14px; margin-bottom: 14px; }
  .wrow img { height: 200px; width: 160px; object-fit: cover; border-radius: 6px; flex: none; }

  /* contact */
  .contact { padding: 0; }
  .contact .in { position: absolute; inset: 0; padding: 72px; }
  .contact .big { position: absolute; right: 96px; top: 176px; }
  .contact .mail { margin-top: 54px; font-family: 'Bricolage Grotesque', sans-serif; font-weight: 600; letter-spacing: -.03em; font-size: 46px; }
</style></head><body>
${slides.map((s, i) => s(i + 1, slides.length)).join("\n")}
</body></html>`;

const page = await browser.newPage({ viewport: { width: W, height: H } });
await page.setContent(html, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(400);
// Fit the large lines to their width, then lay each gallery out so every row
// fills the page width (rows shrink together if they would run off the page).
await page.evaluate(() => {
  for (const el of document.querySelectorAll(".fit")) {
    const max = Number(el.dataset.max);
    let size = parseFloat(getComputedStyle(el).fontSize);
    const probe = document.createElement("span");
    probe.style.cssText = "position:absolute;visibility:hidden;white-space:nowrap";
    probe.className = el.className; probe.innerHTML = el.innerHTML; document.body.appendChild(probe);
    for (;;) { probe.style.fontSize = size + "px"; if (probe.getBoundingClientRect().width <= max || size < 40) break; size -= 2; }
    probe.remove(); el.style.fontSize = size + "px";
  }
  for (const g of document.querySelectorAll(".gallery")) {
    const rows = [...g.querySelectorAll(".imgs")], gap = 14;
    const width = g.clientWidth, box = (el) => el.getBoundingClientRect();
    const fill = (r) => { const im = [...r.querySelectorAll("img")]; return (width - gap * (im.length - 1)) / im.reduce((a, x) => a + x.naturalWidth / x.naturalHeight, 0); };
    const room = g.clientHeight - (box(g.lastElementChild).bottom - box(g.firstElementChild).top) + rows.reduce((a, r) => a + r.offsetHeight, 0);
    let hs = rows.map((r) => ("rest" in r.dataset ? 0 : fill(r)));
    const rest = rows.findIndex((r) => "rest" in r.dataset);
    if (rest >= 0) hs[rest] = Math.max(200, room - hs.reduce((a, b) => a + b, 0));
    const total = hs.reduce((a, b) => a + b, 0);
    if (total > room) hs = hs.map((h) => (h * room) / total);
    rows.forEach((r, x) => r.querySelectorAll("img").forEach((im) => { im.style.height = (hs[x] - 0.2).toFixed(1) + "px"; }));
    g.dataset.slack = (total > room ? 1 - room / total : 0).toFixed(3);
  }
});
const slack = await page.$$eval(".gallery", (gs) => gs.map((g) => [[...document.querySelectorAll(".slide")].indexOf(g.closest(".slide")) + 1, Number(g.dataset.slack)]).filter(([, v]) => v > 0.04));
if (slack.length) console.log("gallery rows short of the page width (slide, share):", JSON.stringify(slack));
const over = await page.$$eval(".slide:not(.wallp)", (ss) => ss.map((s) => [[...document.querySelectorAll(".slide")].indexOf(s) + 1, s.scrollHeight - s.clientHeight]).filter(([, o]) => o > 0));
if (over.length) console.log("slides overflowing (slide, px):", JSON.stringify(over));
const clipped = await page.$$eval(".info, .gallery, .about > div", (els) => els.map((e) => [e.className, e.closest(".slide") ? [...document.querySelectorAll(".slide")].indexOf(e.closest(".slide")) + 1 : 0, e.scrollHeight - e.clientHeight]).filter(([, , o]) => o > 1));
if (clipped.length) console.log("blocks overflowing (class, slide, px):", JSON.stringify(clipped));
await page.pdf({ path: OUT, width: `${W}px`, height: `${H}px`, printBackground: true });
const PREVIEW = process.env.DECK_PREVIEW_DIR;
if (PREVIEW) {
  fs.mkdirSync(PREVIEW, { recursive: true });
  const els = await page.$$(".slide");
  for (let i = 0; i < els.length; i++) await els[i].screenshot({ path: `${PREVIEW}/slide-${pad(i + 1)}.jpg`, type: "jpeg", quality: 78 });
}
await browser.close();
console.log(`wrote ${OUT} (${slides.length} pages, ${(fs.statSync(OUT).size / 1048576).toFixed(2)} MB)`);

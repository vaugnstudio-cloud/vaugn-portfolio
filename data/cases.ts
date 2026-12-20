// The five published cases. Rewritten December 2026 for the hiring site.
// Facts come from the hub claims register (02-PORTFOLIO/CLAIMS-AND-CASE-
// STUDIES-2026-11-02.md) and the November 2026 version of this file.
// Rules for this file:
//   · every case says who the client is, what the brief was, what the limits
//     were, what I decided and why, what I delivered, and what happened
//   · credit is stated once, plainly, in `credit` and `team`. The body copy
//     talks about the work, not about what I did not do
//   · only supported claims: counts of files are real, there are no
//     performance numbers because none are on record
//   · no dash punctuation in public copy, simple English
import type { Project } from "@/data/projects";

const YSC = "Agency work at Your SocialChef";

export const selectedCases: Project[] = [
  // ── Tacos 'N' Tequilas ─────────────────────────────────────
  {
    id: "tacos-n-tequilas",
    type: "case-study",
    provenance: "Agency work",
    credit: `${YSC}, within the venue's existing identity`,
    team: "Brief and review from the agency's creative lead. Photography from the venue's own shoot.",
    tools: ["Photoshop", "Illustrator", "Figma"],
    title: "Tacos 'N' Tequilas",
    client: "Mexican kitchen and bar with four venues in Victoria, Australia",
    year: "2026",
    category: ["BRAND GUIDE", "CAMPAIGN", "SOCIAL"],
    headline: "A one page brand guide, then a campaign built from it in three variations and three formats.",
    description:
      "The venue's brand file and the agency brief did not agree, and new work had to sit beside posters other designers had already made. I wrote the rules down on one page first, then designed the campaign against them.",
    deliverables: [
      "One page brand guide",
      "Nine tile Instagram grid",
      "Campaign in 3 variations and 3 formats",
      "Follower campaign: 3 posters and a Google post",
    ],
    coverImage: "/images/tnt/cover.jpg",
    featured: true,
    showcase: {
      order: 1,
      index: "Brand guide and campaign",
      what: "A one page brand guide, then a campaign built from it in three variations and three formats.",
      part: "I wrote the guide and designed every campaign layout.",
      formats: "Brand guide, 4:5, 1:1 and 9:16 layouts, Google post",
      images: [
        { src: "/images/tnt/v1-craving-4x5.jpg", label: "Sunday Birria Night: the craving, 4:5 feed post", aspect: "tall", span: 2 },
        { src: "/images/tnt/v2-company-4x5.jpg", label: "Sunday Birria Night: the company, 4:5 feed post", aspect: "tall", span: 2 },
        { src: "/images/tnt/follower-1.jpg", label: "Follower campaign: Modern Mexican, made by hand", aspect: "tall", span: 2 },
      ],
    },
    caseStudy: {
      context:
        "Tacos 'N' Tequilas is a Mexican kitchen and bar with four venues in Victoria. The offer was simple: Sunday Birria Night at the Elsternwick venue.",
      problem:
        "The client's brand file and the agency brief named different typefaces and colours. Approved posters from other designers were already live, so anything new had to look like it belonged next to them.",
      objectives: [
        "Promote Sunday Birria Night at one venue",
        "Make new work sit naturally beside the posters already approved",
        "Give the team one page of rules to check every future piece against",
      ],
      constraints: [
        "The venue's existing logo and identity",
        "Two source documents that disagreed",
        "The venue's own photography only",
        "Every variation needed in 4:5, 1:1 and 9:16",
      ],
      role: [
        "Wrote the one page brand guide: logo use, colour, type, headline and price treatment, crop rules and motion notes",
        "Designed the nine tile Instagram grid",
        "Designed the Sunday Birria Night campaign in three variations and three formats",
        "Designed the follower campaign: three posters and a Google post",
        "Handed the files back with every open question listed first",
      ],
      strategy:
        "Write the rules down first, then design. One page settled the logo, the colours, the two typefaces and the headline and price treatment, so every later piece could be checked against it.",
      decisions: [
        {
          title: "Rules before layouts",
          body: "I listed where the two source documents disagreed, followed the agency brief, and carried the headline style from the approved posters onto the briefed typefaces. The new work matches the old work without copying its files.",
        },
        {
          title: "One composition, three crops",
          body: "Every 4:5 layout keeps its key content inside a shared safe zone. The 1:1 is then a straight centre crop, and the 9:16 keeps type clear of the top and bottom of the screen.",
        },
        {
          title: "The price is type, not a sticker",
          body: "The number is set in the display face at headline size and sits in the layout. It reads first without a badge shouting over the food.",
        },
        {
          title: "Three reasons to come",
          body: "Each variation leads with a different real photo: the food, two guests, the bar after dark. The offer, the day and the venue stay in the same place each time.",
        },
      ],
      designSystem: {
        body: "The guide keeps the client's four core colours and marks three support neutrals as extended. It fixes the headline treatment, the price treatment and the crop rules for every format.",
        images: [
          { src: "/images/tnt/guide-system.jpg", label: "Brand guide: colour, headline treatment and price treatment", aspect: "wide" },
        ],
      },
      execution: [
        {
          heading: "The campaign",
          body: "Three variations of one offer. The type does the same job each time: the offer, the day, the venue and the next step.",
          note: "Every 4:5 was composed with its key content inside the shared safe zone, so the 1:1 versions are straight centre crops.",
          images: [
            { src: "/images/tnt/v1-craving-4x5.jpg", label: "The craving, 4:5", aspect: "tall" },
            { src: "/images/tnt/v2-company-4x5.jpg", label: "The company, 4:5", aspect: "tall" },
            { src: "/images/tnt/v1-craving-1x1.jpg", label: "The craving, 1:1 centre crop", aspect: "square" },
            { src: "/images/tnt/v3-room-1x1.jpg", label: "The room, 1:1", aspect: "square" },
            { src: "/images/tnt/stories-9x16-set.jpg", label: "All three variations as 9:16 stories", aspect: "wide" },
          ],
        },
        {
          heading: "Nine tiles that read as a place",
          body: "The grid alternates full frame photos with campaign tiles, so the profile feels like a room and not a stream of ads.",
          images: [
            { src: "/images/tnt/grid-wide.jpg", label: "The nine tile grid, shown in place", aspect: "wide" },
          ],
        },
        {
          heading: "The follower campaign",
          body: "The same guide, used again for a second brief. The brand's cream panel sits against the venue's photos, with one hero word in chilli red.",
          images: [
            { src: "/images/tnt/follower-1.jpg", label: "Follower campaign: Modern Mexican, made by hand", aspect: "tall" },
            { src: "/images/tnt/follower-2.jpg", label: "Follower campaign: the margarita", aspect: "tall" },
            { src: "/images/tnt/follower-3.jpg", label: "Follower campaign: tacos worth the trip", aspect: "tall" },
            { src: "/images/tnt/follower-google.jpg", label: "Follower campaign: Google post", aspect: "tall" },
          ],
        },
      ],
      outcome: {
        body: "Delivered to the agency in September 2026 as layered PSD files and export sets. The guide was used again for the follower campaign that came after the launch.",
        facts: [
          "1 page brand guide",
          "9 tile Instagram grid",
          "9 campaign layouts: 3 variations in 3 formats",
          "3 follower posters and 1 Google post",
        ],
      },
    },
  },

  // ── Augello's ──────────────────────────────────────────────
  {
    id: "augellos",
    type: "case-study",
    provenance: "Agency work",
    credit: `${YSC}, within the restaurant's existing brand`,
    team: "The web page was built by a developer from my Figma design. Photography is the venue's own.",
    tools: ["Photoshop", "Figma"],
    title: "Augello's",
    client: "Italian restaurant and pizzeria, Balwyn, Melbourne",
    year: "2026",
    category: ["CAMPAIGN", "SOCIAL", "GOOGLE ADS", "WEB PAGE DESIGN"],
    headline: "One look for a restaurant across Instagram, Google ads and a new web page.",
    description:
      "Augello's needed its Instagram profile, its Google ads and a new What's On page to feel like the same restaurant. I designed all three from the venue's own photography.",
    deliverables: [
      "Pinned post series",
      "Signature dish posters",
      "33 Google Performance Max graphics",
      "What's On web page design, desktop and mobile",
    ],
    coverImage: "/images/augellos/cover.jpg",
    featured: true,
    showcase: {
      order: 2,
      index: "Social, Google ads and web page design",
      what: "One look for a restaurant across Instagram, Google ads and a new web page.",
      part: "I designed the pinned post series, 33 Google ad graphics and the What's On page for desktop and mobile.",
      formats: "4:5 posts, Google ads in 3 ratios, responsive web page",
      images: [
        { src: "/images/augellos/pinned-2.jpg", label: "Pinned post: Hot Smoked Salmon Pizza", aspect: "tall", span: 2 },
        { src: "/images/augellos/web-devices.jpg", label: "What's On page design: weekly specials on desktop and mobile", aspect: "wide", span: 4 },
      ],
    },
    caseStudy: {
      context:
        "Augello's is an Italian restaurant and pizzeria in Balwyn, Melbourne, with an established brand and its own food photography.",
      problem:
        "The restaurant needed graphics that felt like the same place on Instagram, in Google ads and on its new website.",
      objectives: [
        "Give a new visitor to the Instagram profile a clear first impression",
        "Supply Google ads in every ratio the platform asks for",
        "Design a What's On page that makes booking and ordering easy on a phone",
      ],
      constraints: [
        "The restaurant's existing type, colour and logo",
        "The venue's own photography",
        "The approved design of the rest of the website",
      ],
      role: [
        "Designed the pinned post series and the signature dish posters",
        "Designed 33 Google Performance Max graphics: 11 headlines in landscape, square and portrait",
        "Designed the What's On web page in Figma for desktop and mobile",
        "Delivered layered source files with live text",
      ],
      strategy:
        "Each pinned post does one job: one signature dish, or the table of favourites. The same stone surface, light and type run through the series, so the profile reads as one place.",
      decisions: [
        {
          title: "One job per post",
          body: "A pinned post is the first thing a new visitor sees. Each one carries a single message, so the pinned row explains the restaurant without a caption.",
        },
        {
          title: "Crop from the full photo, every time",
          body: "Each of the three ad ratios was cropped from the full size photo and placed around where the dish sits. Resizing one ratio into another would have cut plates in half.",
        },
        {
          title: "Booking stays in reach",
          body: "On mobile the weekly specials become a swipe row, and a bar with Book and Order stays fixed at the bottom of the screen.",
        },
      ],
      designSystem: {
        body: "The pinned post series is the first thing a new visitor sees on the profile.",
        images: [
          { src: "/images/augellos/pinned-strip.jpg", label: "The pinned post series", aspect: "wide" },
        ],
      },
      execution: [
        {
          heading: "Signature dishes",
          body: "One dish per poster. The dish name sits in the brand's display type with one red word and a short line underneath, and the plate does the rest. Each poster was delivered at 4:5 as a layered PSD with live text, so a dish or a line can be changed quickly.",
          images: [
            { src: "/images/augellos/pinned-2.jpg", label: "Hot Smoked Salmon Pizza", aspect: "tall" },
            { src: "/images/augellos/pinned-3.jpg", label: "Sand Crab Lasagne", aspect: "tall" },
            { src: "/images/augellos/pinned-4.jpg", label: "Spaghetti Marinara", aspect: "tall" },
            { src: "/images/augellos/pinned-5.jpg", label: "Sticky Date Pudding", aspect: "tall" },
          ],
        },
        {
          heading: "Google ad graphics",
          body: "Eleven headlines, each set in landscape, square and portrait: 33 files in one consistent layout.",
          note: "Every ratio was cropped from the full size photo and placed around where the dish sits.",
          images: [
            { src: "/images/augellos/pmax-matrix.jpg", label: "Two of the eleven headlines, shown in all three ratios", aspect: "wide" },
          ],
        },
        {
          heading: "The What's On page",
          body: "A hero, the weekly specials as cards, a ticketed lunch event and special nights as photo tiles. The page follows the approved design of the rest of the site, and a developer built it from my Figma file.",
          images: [
            { src: "/images/augellos/web-hero.jpg", label: "Desktop: page hero", aspect: "wide" },
            { src: "/images/augellos/web-devices.jpg", label: "Weekly specials on desktop and mobile", aspect: "wide" },
            { src: "/images/augellos/web-nights.jpg", label: "Desktop: special nights", aspect: "wide" },
          ],
        },
      ],
      outcome: {
        body: "Delivered in August and September 2026 with editable source files. The photography is the venue's own. A few frames were extended with AI tools to fit a new ratio and finished by hand in Photoshop.",
        facts: [
          "33 Google ad graphics: 11 headlines in 3 ratios",
          "Pinned post series and signature dish posters",
          "1 web page design for desktop and mobile",
        ],
      },
    },
  },

  // ── MedSync ────────────────────────────────────────────────
  {
    id: "medsync",
    type: "case-study",
    provenance: "Client work",
    credit: "Freelance project for a direct client",
    team: "Solo project. The client supplied the logo and gave feedback on text and images.",
    tools: ["Figma", "Framer"],
    title: "MedSync",
    client: "Psychiatry clinic, California, US",
    year: "2025",
    category: ["HEALTHCARE", "WEB DESIGN", "COPYWRITING", "FRAMER"],
    headline: "A psychiatry clinic website, designed, written and built in Framer.",
    description:
      "MedSync needed a website that explains its services plainly and makes it easy to call or request an appointment. I designed it, wrote it and built it. The site is live.",
    deliverables: [
      "Website design",
      "Website copy",
      "Framer build, desktop and mobile",
      "Typography and colour palette",
    ],
    coverImage: "/images/medsync-cover.jpg",
    tile: {
      bg: "#dfe9ee",
      fg: "#0f2a3a",
      chip: "#0f2a3a",
      screen: { desktop: "/images/live/medsync-d-hero.jpg", phone: "/images/live/medsync-m-hero.jpg" },
    },
    featured: true,
    url: "https://medsyncmentalhealth.com/",
    showcase: {
      order: 3,
      index: "Website design, copy and Framer build",
      what: "A psychiatry clinic website, designed, written and built in Framer.",
      part: "I designed the site, wrote the copy, set the type and colour and built it. The site is live.",
      formats: "Responsive website, desktop and mobile",
      images: [
        { src: "/images/live/medsync-d-services.jpg", label: "Live site, desktop: core services", aspect: "wide", span: 4 },
        { src: "/images/live/medsync-m-services.jpg", label: "Live site, mobile: core services", aspect: "phone", span: 2 },
      ],
    },
    caseStudy: {
      context:
        "MedSync is a psychiatry clinic in California that sees patients in person and by telehealth.",
      problem:
        "The clinic needed a website that explains its services clearly and makes it easy to call or request an appointment.",
      objectives: [
        "Say what the clinic treats in plain words",
        "Make calling or requesting an appointment easy from any page",
        "Feel calm and trustworthy to someone looking for help",
      ],
      constraints: [
        "The client's existing logo",
        "One person for design, copy and build",
      ],
      role: [
        "Visual design for the whole site",
        "Typography and colour palette, built around the client's logo",
        "Website copy, refined with the client's feedback",
        "Framer build and responsive layout",
      ],
      strategy:
        "Calm colours, plenty of space and a clear order: what the clinic treats, who it helps and how to book.",
      decisions: [
        {
          title: "The order of the page is the patient's order",
          body: "What the clinic treats comes first, then who it helps, then how to book. A visitor never has to search for the next step.",
        },
        {
          title: "Away from hospital blue",
          body: "A soft teal on warm off white, a classic serif for headings and a clean sans serif for reading. It looks like care, not like a billing portal.",
        },
        {
          title: "The phone number never leaves",
          body: "The phone number and the appointment button stay in reach on desktop and mobile.",
        },
      ],
      designSystem: {
        body: "The palette and type were built around the client's logo and used on every page.",
        images: [
          { src: "/images/live/medsync-d-hero.jpg", label: "Live site, desktop: first screen", aspect: "wide" },
        ],
      },
      execution: [
        {
          heading: "Services, on desktop and mobile",
          body: "Each service has a short plain description and a photo, in the same card on every screen size. On mobile the cards stack in one column and the menu folds away.",
          images: [
            { src: "/images/live/medsync-d-services.jpg", label: "Desktop: core services", aspect: "wide" },
            { src: "/images/live/medsync-m-hero.jpg", label: "Mobile: first screen", aspect: "phone" },
            { src: "/images/live/medsync-m-services.jpg", label: "Mobile: core services", aspect: "phone" },
          ],
        },
      ],
      outcome: {
        body: "The site is live, and the clinic has come back for paid updates in 2026. The images here are captures of the live site.",
        liveUrl: "https://medsyncmentalhealth.com/",
        facts: [
          "Design, copy and build by one person",
          "Live website, desktop and mobile",
          "Client returned for updates in 2026",
        ],
      },
    },
  },

  // ── Your SocialChef ────────────────────────────────────────
  {
    id: "your-socialchef",
    type: "case-study",
    provenance: "Employer work",
    credit: "My employer. Senior Graphic Designer since September 2026, Brand and Web Designer from February 2023.",
    team: "I work with the agency's account managers, creative lead and other designers.",
    tools: ["Photoshop", "Illustrator", "InDesign", "After Effects", "Figma"],
    title: "Your SocialChef",
    client: "Marketing agency for restaurants and hospitality venues, Australia",
    year: "2023 to now",
    category: ["AGENCY", "CAMPAIGNS", "CREATIVE REVIEW"],
    headline: "Design across 20+ client accounts, and the checks the team's work passes before a client sees it.",
    description:
      "I have designed for this agency's clients since 2023. Since my promotion in 2026 I also review the design team's work before it goes out, using templates and a six point check that I built.",
    deliverables: [
      "Campaign and social graphics",
      "Creative review of the team's work",
      "Safe zone templates for four formats",
      "Web page designs in Figma",
    ],
    coverImage: "/images/ysc-roster-cover.jpg",
    tile: {
      bg: "#2a3bd6",
      fg: "#ffffff",
      chip: "#ffffff",
      fan: ["/images/recent/kumars-navratri.jpg", "/images/cnc/vertical-poster.jpg", "/images/recent/sincero-christmas.jpg"],
    },
    featured: true,
    showcase: {
      order: 4,
      index: "Agency design and creative review",
      what: "Design across 20+ client accounts, and the checks the team's work passes before a client sees it.",
      part: "I design for client brands, and I review the team's work: I write correction notes or make the fixes myself.",
      formats: "Posters, stories, carousels, menus, email graphics, reels",
      images: [
        { src: "/images/recent/qa-toolkit.jpg", label: "Safe zone templates for four formats, and the six checks", aspect: "wide", span: 4 },
        { src: "/images/cnc/vertical-poster.jpg", label: "Coffee N Chaos: free coffee week", aspect: "tall", span: 2 },
      ],
    },
    caseStudy: {
      context:
        "Your SocialChef is an Australian marketing agency for restaurants, cafes and hospitality venues. Each client account needs work that looks like it came from that client's own designer, on a weekly calendar.",
      problem:
        "Many brands, many formats and tight calendars make small errors likely: a price that does not match the brief, type hidden under a platform button, a crop that cuts the dish. My job is to design the work and, since 2026, to catch those errors before a client does.",
      objectives: [
        "Keep every client's work in that client's own type and colour",
        "Catch copy, layout and format errors before delivery",
        "Hand over files the next designer can open and change",
      ],
      role: [
        "Senior Graphic Designer since September 2026, after three and a half years as Brand and Web Designer",
        "Design campaign graphics, social posts, menus, email graphics, web page designs and short video for client accounts",
        "Review the design team's work before it reaches clients, with correction notes or direct fixes",
        "Built the safe zone templates and the six point check the team works to",
        "Worked across 20+ client accounts over several years",
      ],
      decisions: [
        {
          title: "Templates before opinions",
          body: "I built a safe zone template for each format the team produces: story, reel, feed post and Google post. A layout either sits inside the clear area or it does not, so review notes are short and not a matter of taste.",
        },
        {
          title: "Six checks, in the same order every time",
          body: "Safe zones. Real food: the dish in the artwork matches the shoot. Motion: no added steam or smoke on plated food, checked frame by frame. Copy and offer: prices, dates and venue match the brief word for word. Brand: the client's own type, colour and logo placement. Delivery: the file on the shared drive is the corrected file.",
        },
        {
          title: "Live text in every source file",
          body: "Posters are delivered as layered PSD files with editable type, and reels keep their text live in After Effects. When a date or a price changes, the fix takes minutes.",
        },
      ],
      execution: [
        {
          heading: "Creative review for the team",
          body: "I check text and offer details against the brief, spacing, readability, cropping, safe zones and brand consistency. I write the correction notes, or make the fixes myself. My own work goes through the same checks.",
          images: [
            { src: "/images/recent/qa-toolkit.jpg", label: "Safe zone templates for each format, and the six checks", aspect: "wide" },
          ],
        },
        {
          heading: "Coffee N Chaos: free coffee week",
          body: "A whole week of free coffee at Coffee N Chaos, a new cafe in Beveridge. One campaign across a feed poster, three stories and a reel, set in the cafe's own type and cup colours. When the dates were confirmed I updated every piece and rebuilt the reel in After Effects with live text, so the copy stays easy to change.",
          images: [
            { src: "/images/cnc/vertical-poster.jpg", label: "Coffee N Chaos: feed poster, a whole week of free coffee", aspect: "tall" },
            { src: "/images/cnc/story-1.jpg", label: "Coffee N Chaos: story, the week announced", aspect: "story" },
            { src: "/images/cnc/story-3.jpg", label: "Coffee N Chaos: story, free coffee week starts today", aspect: "story" },
            { src: "/images/cnc/story-2.jpg", label: "Coffee N Chaos: story, last day of free coffee", aspect: "story" },
          ],
          videos: [
            { src: "/videos/cnc/reel.mp4", poster: "/images/cnc/reel-poster.jpg", label: "Coffee N Chaos: reel, the cups and the dates" },
          ],
        },
        {
          heading: "Across the client list",
          body: "A slice of late 2026, each piece set in that client's own type and colour. Most use the client's own photography. Where a shoot did not cover a format, the photo was extended with AI tools under my direction and finished by hand. The real food check exists for that reason: the dish must still match the client's own shoot.",
          images: [
            { src: "/images/recent/kumars-afl.jpg", label: "Kumar's Sweets: AFL game day", aspect: "tall" },
            { src: "/images/recent/kumars-navratri.jpg", label: "Kumar's Indian Kitchen and Sweets: Navratri", aspect: "tall" },
            { src: "/images/recent/renzos-pasta.jpg", label: "Renzo's Bar: build your pasta carousel", aspect: "tall" },
            { src: "/images/recent/renzos-cocktail.jpg", label: "Renzo's Bar: cocktail hour", aspect: "tall" },
            { src: "/images/recent/sincero-christmas.jpg", label: "Sincero: Christmas tables", aspect: "tall" },
            { src: "/images/recent/sp-fathers-day.jpg", label: "SP: Father's Day bookings", aspect: "tall" },
            { src: "/images/recent/gcco-a3-qr.jpg", label: "General Chicken Co.: A3 order by QR print poster", aspect: "tall" },
            { src: "/images/recent/gcco-burger.jpg", label: "General Chicken Co.: triple cheeseburger", aspect: "tall" },
            { src: "/images/recent/kumars-dussehra.jpg", label: "Kumar's Sweets: Dussehra", aspect: "tall" },
            { src: "/images/recent/kumars-thali.jpg", label: "Kumar's Indian Kitchen and Sweets: thali lunch", aspect: "tall" },
            { src: "/images/recent/victorias-melbourne-cup.jpg", label: "Victoria's Pizza 'N' Beyond: Melbourne Cup", aspect: "tall" },
            { src: "/images/recent/lilianas-christmas.jpg", label: "Liliana's Trattoria: Christmas parties", aspect: "tall" },
          ],
        },
      ],
      outcome: {
        body: "Close to four years at one agency, with a promotion to Senior Graphic Designer in September 2026. The templates and checks are in use on the team's work.",
        facts: [
          "20+ client accounts over several years",
          "4 format templates: story, reel, feed and Google post",
          "6 checks before any piece is delivered",
        ],
      },
    },
  },

  // ── The Hill ───────────────────────────────────────────────
  {
    id: "the-hill",
    type: "case-study",
    provenance: "Agency work",
    credit: YSC,
    team: "Brief and review from the agency team. Photography is the venue's own.",
    tools: ["Photoshop", "After Effects"],
    title: "The Hill",
    client: "Restaurant in Berwick, Victoria, Australia",
    year: "2026",
    category: ["CAMPAIGN", "SOCIAL", "GOOGLE", "MOTION"],
    headline: "Two lunch campaigns, each delivered as posters, a Google graphic and animated stories.",
    description:
      "Two promotions for one venue: Seniors Lunch, Monday to Friday, and Lunch at The Hill. Each needed posters, a Google graphic and vertical animated stories that read as one set.",
    deliverables: [
      "6 vertical posters",
      "2 Google graphics",
      "6 animated stories",
    ],
    coverImage: "/images/the-hill/cover.jpg",
    tile: {
      bg: "#1f3a3d",
      fg: "#f4efe6",
      chip: "#e7c98a",
      fan: ["/images/the-hill/sl-poster-1.jpg", "/images/the-hill/lh-poster-2.jpg", "/images/the-hill/lh-poster-1.jpg"],
    },
    featured: true,
    showcase: {
      order: 5,
      index: "Two campaigns with animated stories",
      what: "Two lunch campaigns, each delivered as posters, a Google graphic and animated stories.",
      part: "I designed the posters, Google graphics and story layouts for both campaigns, and prepared the animated stories.",
      formats: "4:5 posters, 4:3 Google graphics, 9:16 animated stories",
      images: [
        { src: "/images/the-hill/sl-poster-1.jpg", label: "Seniors Lunch: vertical poster", aspect: "tall", span: 2 },
        { src: "/images/the-hill/lh-poster-2.jpg", label: "Lunch at The Hill: vertical poster", aspect: "tall", span: 2 },
        { src: "/images/the-hill/lh-poster-3.jpg", label: "Lunch at The Hill: vertical poster, served", aspect: "tall", span: 2 },
      ],
    },
    caseStudy: {
      context:
        "The Hill is a hospitality venue in Victoria. It ran two lunch promotions in 2026: Seniors Lunch, Monday to Friday, and Lunch at The Hill.",
      problem:
        "Each campaign needed posters, a Google graphic and vertical stories that work as one set, so a guest who sees one piece recognises the next.",
      objectives: [
        "Make each campaign readable at a glance",
        "Keep the title identical across poster, Google and story formats",
        "Let the venue's photography do the selling",
      ],
      constraints: [
        "The venue's own photography",
        "Three formats per campaign: 4:5, 4:3 and 9:16",
      ],
      role: [
        "Designed the posters, Google graphics and story layouts for both campaigns",
        "Set one Seniors Lunch title treatment and matched it on every piece",
        "Prepared the six animated stories from the approved layouts",
      ],
      strategy:
        "One title lockup per campaign, used at the same weight on every format. The photo does the selling: the room and the people for Seniors Lunch, the plate for Lunch at The Hill.",
      decisions: [
        {
          title: "One title treatment per campaign",
          body: "Every piece in a campaign sets the title in the same type, weight and accent rule. Its place follows the photo, but the treatment stays the same, so the set reads as one campaign.",
        },
        {
          title: "People for one campaign, the plate for the other",
          body: "Seniors Lunch is about company, so its photos show the dining room, the table and the guests. Lunch at The Hill is about the food, so the plate leads.",
        },
        {
          title: "Stories keep the poster's layout",
          body: "Each animated story keeps the type and layout of its own poster, so a guest who saw the poster recognises the story straight away.",
        },
      ],
      execution: [
        {
          heading: "Seniors Lunch",
          body: "Three vertical posters, a Google graphic and three animated stories. The photos show the dining room, the table and the guests, and the title sits on a deep blue base.",
          images: [
            { src: "/images/the-hill/sl-poster-1.jpg", label: "Seniors Lunch: vertical poster, the dining room", aspect: "tall" },
            { src: "/images/the-hill/sl-poster-2.jpg", label: "Seniors Lunch: vertical poster, the table", aspect: "tall" },
            { src: "/images/the-hill/sl-poster-3.jpg", label: "Seniors Lunch: vertical poster, the guests", aspect: "tall" },
            { src: "/images/the-hill/sl-google.jpg", label: "Seniors Lunch: Google graphic", aspect: "landscape" },
          ],
          videos: [
            { src: "/videos/the-hill/sl-story-1.mp4", poster: "/images/the-hill/sl-story-1-poster.jpg", label: "Seniors Lunch: animated story, the dining room" },
            { src: "/videos/the-hill/sl-story-2.mp4", poster: "/images/the-hill/sl-story-2-poster.jpg", label: "Seniors Lunch: animated story, the wine pour" },
            { src: "/videos/the-hill/sl-story-3.mp4", poster: "/images/the-hill/sl-story-3-poster.jpg", label: "Seniors Lunch: animated story, the long table" },
          ],
        },
        {
          heading: "Lunch at The Hill",
          body: "Three posters, a Google graphic and three animated stories. The plate leads, and the headline sits beside a thin gold rule in the lower left of every format.",
          images: [
            { src: "/images/the-hill/lh-poster-1.jpg", label: "Lunch at The Hill: vertical poster", aspect: "tall" },
            { src: "/images/the-hill/lh-poster-2.jpg", label: "Lunch at The Hill: vertical poster, teal wall", aspect: "tall" },
            { src: "/images/the-hill/lh-poster-3.jpg", label: "Lunch at The Hill: vertical poster, served", aspect: "tall" },
            { src: "/images/the-hill/lh-google.jpg", label: "Lunch at The Hill: Google graphic", aspect: "landscape" },
          ],
          videos: [
            { src: "/videos/the-hill/lh-story-1.mp4", poster: "/images/the-hill/lh-story-1-poster.jpg", label: "Lunch at The Hill: animated story, served to the table" },
            { src: "/videos/the-hill/lh-story-2.mp4", poster: "/images/the-hill/lh-story-2-poster.jpg", label: "Lunch at The Hill: animated story, teal wall" },
            { src: "/videos/the-hill/lh-story-3.mp4", poster: "/images/the-hill/lh-story-3-poster.jpg", label: "Lunch at The Hill: animated story, the timber table" },
          ],
        },
      ],
      outcome: {
        body: "Both campaigns were delivered as complete sets in 2026: posters, a Google graphic for each campaign and animated stories.",
        facts: [
          "6 vertical posters",
          "2 Google graphics",
          "6 animated stories",
        ],
      },
    },
  },
];

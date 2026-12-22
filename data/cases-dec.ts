// Five cases added in the December 2026 "Poster wall" redesign: the recent
// campaign work, which is stronger than the earlier set. Facts come from the
// job notes for each delivery. Rules are the same as data/cases.ts:
//   · counts are counts of files that exist, there are no performance numbers
//   · credit is stated once, plainly
//   · no dash punctuation in public copy, simple English
import type { Project } from "@/data/projects";

const YSC = "Agency work at Your SocialChef";

export const decemberCases: Project[] = [
  // ── JUNK ───────────────────────────────────────────────────
  {
    id: "junk-christmas",
    type: "case-study",
    provenance: "Agency work",
    credit: `${YSC}, within the restaurant's existing brand`,
    team: "Brief and review from the agency's account manager and creative lead. Each idea came with a reference image in the brief. Dish photography is the restaurant's own.",
    tools: ["Photoshop", "Magnific"],
    title: "JUNK",
    client: "Restaurant with venues in Maroochydore and Sippy Downs, Queensland, Australia",
    year: "2026",
    category: ["CAMPAIGN", "POSTERS", "REELS"],
    headline: "Ten Christmas ideas for one restaurant, and no two look the same.",
    description:
      "JUNK wanted a Christmas season people would stop scrolling for: gift vouchers, December catch ups and holiday hours. I turned ten different ideas into posters, each one built from the restaurant's own dishes, type and colours.",
    deliverables: [
      "10 poster designs",
      "9:16 story versions",
      "3 reels",
      "Layered PSD files with live type",
    ],
    coverImage: "/images/junk-xmas/sleigh.jpg",
    featured: true,
    tile: {
      bg: "#e8452c",
      fg: "#ffffff",
      chip: "#ffe14a",
      fan: ["/images/junk-xmas/stamp.jpg", "/images/junk-xmas/sleigh.jpg", "/images/junk-xmas/food-tree.jpg"],
    },
    caseStudy: {
      context:
        "JUNK is a restaurant with two venues on the Sunshine Coast in Queensland. Its brand is loud: red, yellow and a heavy condensed headline.",
      problem:
        "Two briefs, five ideas each. Every idea came with a reference picture from another brand. The job was to make each one belong to JUNK: its dishes, its type, its colours, and nothing copied.",
      objectives: [
        "Give the Christmas season ten posts that each look new",
        "Keep every post clearly JUNK at a glance",
        "Show holiday opening days without a wall of text",
      ],
      constraints: [
        "The restaurant's existing logo, colours and typefaces",
        "Copy only where the brief gave copy",
        "Every poster as a 4:5 post, and the second five as 9:16 stories too",
      ],
      role: [
        "Designed all ten posters and their story versions",
        "Cut out and graded every dish so it sits in its scene",
        "Built three reels from the same ideas",
        "Delivered layered PSD files with live, editable type",
      ],
      strategy:
        "One rule for all ten: the Christmas symbol is always made from something on the menu. The idea changes every time. The food, the colours and the headline style do not.",
      decisions: [
        {
          title: "The dish is the decoration",
          body: "A tree made of plates. A bao hanging as a bauble. Cocktails pulling the sleigh. Each poster swaps a Christmas symbol for something a guest can order.",
        },
        {
          title: "Two colours hold ten ideas together",
          body: "JUNK red and yellow carry every layout. Headlines are white words and yellow words in the same heavy type, so the set reads as one brand even when the ideas are far apart.",
        },
        {
          title: "Opening days as a calendar",
          body: "Yellow cells are open and black cells are closed. A guest can read the whole of late December in two seconds.",
        },
        {
          title: "Cut outs, not circles",
          body: "Round crops cut off chopsticks and garnishes. Every dish in the plate tree is a full cut out with its own soft shadow, so the food stays whole.",
        },
      ],
      execution: [
        {
          heading: "Five ideas, round two",
          body: "The sleigh, the tower of dishes, the stamp, the sketch that turns into a photo, and the phone that turns into a plate. Scenes the shoot could not cover, like the sleigh and the tower, were built with image tools from JUNK's own dish photos and finished by hand in Photoshop.",
          note: "The stamp has no words at all. A hand in a Santa sleeve holding a bao by a gold thread says Christmas and says JUNK without a headline.",
          images: [
            { src: "/images/junk-xmas/sleigh.jpg", label: "Cocktails pull the sleigh", aspect: "tall" },
            { src: "/images/junk-xmas/food-tree.jpg", label: "'Tis the season to JUNK: the tower of dishes", aspect: "tall" },
            { src: "/images/junk-xmas/stamp.jpg", label: "The bao as a Christmas bauble", aspect: "tall" },
            { src: "/images/junk-xmas/sketch.jpg", label: "The sketch that turns into a photo", aspect: "tall" },
            { src: "/images/junk-xmas/phone-plate.jpg", label: "From the map listing to the plate", aspect: "tall" },
            { src: "/images/junk-xmas/phone-plate-sippy.jpg", label: "The same idea for the second venue", aspect: "tall" },
          ],
        },
        {
          heading: "Five ideas, round one",
          body: "The first brief: a calendar of opening days, a paper cut tree, a tree of plates, a tree of light rising from a curry, and a tree of photos from the restaurant.",
          images: [
            { src: "/images/junk-xmas/calendar.jpg", label: "Opening days as a calendar", aspect: "tall" },
            { src: "/images/junk-xmas/plate-tree.jpg", label: "The tree of plates", aspect: "tall" },
            { src: "/images/junk-xmas/light-tree.jpg", label: "A tree of light from the curry bowl", aspect: "tall" },
            { src: "/images/junk-xmas/paper-tree.jpg", label: "The paper cut tree", aspect: "tall" },
            { src: "/images/junk-xmas/polaroid-tree.jpg", label: "A tree of photos", aspect: "tall" },
          ],
        },
        {
          heading: "The same ideas as stories and reels",
          body: "Each poster was composed again for 9:16, not cropped. The reels carry three more ideas: a phone that scrolls the campaign, sticker cut outs that land on the beat, and a table that turns from black and white to colour.",
          images: [
            { src: "/images/junk-xmas/story-sleigh.jpg", label: "Story: the sleigh", aspect: "story" },
            { src: "/images/junk-xmas/story-food-tree.jpg", label: "Story: the tower of dishes", aspect: "story" },
            { src: "/images/junk-xmas/story-stamp.jpg", label: "Story: the stamp", aspect: "story" },
            { src: "/images/junk-xmas/story-sketch.jpg", label: "Story: the sketch", aspect: "story" },
          ],
          videos: [
            { src: "/videos/dec/junk-reel-phone.mp4", poster: "/images/dec-motion/junk-reel-phone.jpg", label: "JUNK: reel, the phone that scrolls the campaign" },
            { src: "/videos/dec/junk-reel-stickers.mp4", poster: "/images/dec-motion/junk-reel-stickers.jpg", label: "JUNK: reel, sticker cut outs on the beat" },
            { src: "/videos/dec/junk-reel-colour-pop.mp4", poster: "/images/dec-motion/junk-reel-colour-pop.jpg", label: "JUNK: reel, black and white to colour" },
          ],
        },
      ],
      outcome: {
        body: "Delivered to the agency in November and December 2026 as export sets and layered PSD files with live type.",
        facts: [
          "10 poster designs",
          "6 designs also as 9:16 stories",
          "3 reels",
          "1 extra version for the second venue",
        ],
      },
    },
  },

  // ── Coffee N Chaos ─────────────────────────────────────────
  {
    id: "coffee-n-chaos",
    type: "case-study",
    provenance: "Agency work",
    credit: `${YSC}, within the cafe's brand guide`,
    team: "Brief from the agency's account manager. Photography from the cafe's own shoot. Brand guide from the client.",
    tools: ["Photoshop", "Magnific"],
    title: "Coffee N Chaos",
    client: "Cafe in Beveridge, Victoria, Australia",
    year: "2026",
    category: ["SOCIAL", "POSTERS", "MOTION"],
    headline: "A cafe's December in four posters, three stories and one short motion piece.",
    description:
      "One brief for the whole month: brunch, the hotcakes, Christmas, New Year and the room itself. Every layout sits on something real from the cafe, the timber table, the green wall, the terracotta chairs.",
    deliverables: [
      "4 posters, each as 4:5 and 9:16",
      "3 stories",
      "3 Google versions",
      "1 motion piece",
    ],
    coverImage: "/images/cnc-dec/new-year.jpg",
    featured: true,
    tile: {
      bg: "#313f29",
      fg: "#f3efe6",
      chip: "#d9a48a",
      fan: ["/images/cnc-dec/hotcakes.jpg", "/images/cnc-dec/new-year.jpg", "/images/cnc-dec/christmas.jpg"],
    },
    caseStudy: {
      context:
        "Coffee N Chaos is a cafe in Beveridge, north of Melbourne. Its brand guide is calm: deep green, sage, cream and terracotta, with a tall condensed headline face.",
      problem:
        "The brief listed the month's content in one go: four posters, three stories, a motion piece and Google versions. Each had its own message and all of it had to feel like the same cafe.",
      objectives: [
        "Cover brunch, a hero dish, Christmas and New Year in one set",
        "Make each piece work in feed, story and Google sizes",
        "Stay inside the cafe's brand guide",
      ],
      constraints: [
        "The client's brand guide: four colours and two typefaces",
        "The cafe's own photo shoot",
        "Story type kept clear of the top and bottom of the screen",
      ],
      role: [
        "Designed all four posters, three stories and the Google versions",
        "Built the 8 second motion piece",
        "Checked type contrast and safe zones on every file",
        "Delivered layered PSD files with live type",
      ],
      strategy:
        "Let the room do the branding. The brand colours are already in the cafe: green walls, timber tables, terracotta chairs. So the layouts use the photos as the colour and keep the type simple.",
      decisions: [
        {
          title: "Labels that point at the plate",
          body: "The hotcake poster names each topping with a thin line to it, like a diagram. It tells a guest what is on the plate before they read a menu.",
        },
        {
          title: "The year, poured",
          body: "New Year is one image: a tipped takeaway cup and 2027 in spilled coffee on the timber table. The scene was built with image tools around the cafe's own cup and finished by hand.",
        },
        {
          title: "A tree of light on a real chair",
          body: "Christmas is a spiral of light above the cafe's own dish, on its own terracotta chair. No stock decorations.",
        },
        {
          title: "Brunch as a chat",
          body: "The brunch poster is three message bubbles over the plate. It reads the way people really plan a Saturday.",
        },
      ],
      execution: [
        {
          heading: "The four posters",
          body: "Brunch, hotcakes, Christmas and New Year. Each was composed twice, once for the 4:5 feed and once for the 9:16 story.",
          note: "Where a photo was too tight for the layout, the table or wall was extended. The food itself is always the cafe's real photo.",
          images: [
            { src: "/images/cnc-dec/hotcakes.jpg", label: "Hotcakes, with every topping named", aspect: "tall" },
            { src: "/images/cnc-dec/new-year.jpg", label: "Happy New Year: 2027 in spilled coffee", aspect: "tall" },
            { src: "/images/cnc-dec/christmas.jpg", label: "Merry Christmas: a tree of light", aspect: "tall" },
            { src: "/images/cnc-dec/chat.jpg", label: "Brunch in Beveridge, as a chat", aspect: "tall" },
          ],
        },
        {
          heading: "Stories and Google versions",
          body: "Three stories with their own ideas: the feed as a stack of frames in the cafe, a paper note clipped to a photo, and a headline that repeats and fades behind the bowl.",
          images: [
            { src: "/images/cnc-dec/story-3.jpg", label: "Story: Bowl of Happiness", aspect: "story" },
            { src: "/images/cnc-dec/story-2.jpg", label: "Story: Lunch worth sitting down for", aspect: "story" },
            { src: "/images/cnc-dec/story-1.jpg", label: "Story: the feed, in the cafe", aspect: "story" },
            { src: "/images/cnc-dec/google-bowl.jpg", label: "Google version: Bowl of Happiness", aspect: "landscape" },
            { src: "/images/cnc-dec/google-christmas.jpg", label: "Google version: Merry Christmas", aspect: "landscape" },
          ],
          videos: [
            { src: "/videos/dec/cnc-motion-1.mp4", poster: "/images/dec-motion/cnc-motion-1.jpg", label: "Coffee N Chaos: motion piece, the room" },
          ],
        },
      ],
      outcome: {
        body: "Delivered to the agency on 18 December 2026 as export sets and layered PSD files with live type.",
        facts: [
          "4 posters in 2 sizes each",
          "3 stories",
          "3 Google versions",
          "1 motion piece, 8 seconds",
        ],
      },
    },
  },

  // ── Victoria's ─────────────────────────────────────────────
  {
    id: "victorias-pizza",
    type: "case-study",
    provenance: "Agency work",
    credit: `${YSC}, within the franchise's existing brand`,
    team: "Brief and review from the agency's creative lead. Copy supplied in the brief. Photography from the franchise's own shoots.",
    tools: ["Photoshop"],
    title: "Victoria's Pizza",
    client: "Pizza restaurant franchise in Victoria, Australia",
    year: "2026",
    category: ["CAMPAIGN", "SOCIAL", "LINKEDIN"],
    headline: "Holiday hours and a franchise campaign, each built around one real pizza.",
    description:
      "Two briefs in one month. Holiday trading hours that people would actually look at, and six LinkedIn graphics inviting new franchise partners. In both, the pizza does the talking.",
    deliverables: [
      "3 trading hours posters and 3 stories",
      "6 LinkedIn franchise graphics",
      "1 New Year poster and story",
    ],
    coverImage: "/images/victorias/new-year-2027.jpg",
    featured: true,
    tile: {
      bg: "#1c7a3c",
      fg: "#fbf4e6",
      chip: "#f3c95c",
      fan: ["/images/victorias/slice-tree.jpg", "/images/victorias/new-year-2027.jpg", "/images/victorias/bauble.jpg"],
    },
    caseStudy: {
      context:
        "Victoria's Pizza 'N' Beyond is a pizza franchise with stores across Victoria. The brand is red, green and cream with a soft serif headline.",
      problem:
        "Trading hours posts are usually a list nobody reads. The brief asked for something creative, in three versions of the copy. A second brief asked for six LinkedIn graphics for franchise recruitment: bright, friendly, no hard sell.",
      objectives: [
        "Make the holiday hours easy to read and worth a second look",
        "Give each of the three copy versions its own design",
        "Invite franchise partners without looking like a sales ad",
      ],
      constraints: [
        "Exact copy per piece, as briefed",
        "The franchise's own photography",
        "No dark or moody tones on the franchise set",
        "No logo, because none was briefed",
      ],
      role: [
        "Designed the three trading hours posters and their stories",
        "Designed the six LinkedIn franchise graphics",
        "Cut every pizza from the franchise's own photo shoots",
        "Measured type contrast on every line before delivery",
      ],
      strategy:
        "Use the product as the picture. A pizza is already round, red and green. A slice is already a tree. So the Christmas symbols are cut from real pizzas, and the copy stays short and calm.",
      decisions: [
        {
          title: "A slice is a tree",
          body: "One wedge cut from a real pizza, a gold star on top, and the hours below in red and green. In the trading hours set, nothing is generated.",
        },
        {
          title: "Three ways to say the hours",
          body: "The full list, the two closed days only, and a closed and open split. Each copy version has its own layout, so a store can choose how much to say.",
        },
        {
          title: "The zero in 2027",
          body: "The New Year poster hangs the year like ornaments and swaps the zero for a pizza. One idea, no extra copy needed.",
        },
        {
          title: "A real cut, not a perfect line",
          body: "On the franchise graphic, the slice pulled from the pizza has torn cheese and a rounded tip. A clean vector cut looked fake next to real food.",
        },
      ],
      execution: [
        {
          heading: "Holiday trading hours",
          body: "Three designs for three copy versions: the slice tree, the pizza bauble and the red sky over a green field of pines.",
          note: "Gold is used only for stars, sparkles and thin rules. Every line of type measures at least 5 to 1 contrast against its ground.",
          images: [
            { src: "/images/victorias/slice-tree.jpg", label: "The slice as a Christmas tree", aspect: "tall" },
            { src: "/images/victorias/bauble.jpg", label: "The pizza as a bauble", aspect: "tall" },
            { src: "/images/victorias/closed-open.jpg", label: "Closed and open, split in two", aspect: "tall" },
            { src: "/images/victorias/new-year-2027.jpg", label: "Happy New Year: the zero is a pizza", aspect: "tall" },
          ],
        },
        {
          heading: "The franchise campaign",
          body: "Six LinkedIn graphics on bright cream. A map pin with a pizza for its head, a store in an arch, a pizza rising like the sun over a high street.",
          images: [
            { src: "/images/victorias/growth-2.jpg", label: "Your suburb could be our next location", aspect: "wide" },
            { src: "/images/victorias/growth-5.jpg", label: "Turn your love of pizza into a business of your own", aspect: "wide" },
            { src: "/images/victorias/growth-6.jpg", label: "Bring your love of pizza to the neighbourhood", aspect: "wide" },
            { src: "/images/victorias/growth-1.jpg", label: "Bring Victoria's to your neighbourhood", aspect: "wide" },
          ],
        },
      ],
      outcome: {
        body: "Delivered to the agency between 30 November and 17 December 2026 as export sets and layered PSD files.",
        facts: [
          "3 trading hours posters",
          "3 matching stories",
          "6 LinkedIn graphics",
          "1 New Year poster and story",
        ],
      },
    },
  },

  // ── Augello's Christmas ────────────────────────────────────
  {
    id: "augellos-christmas",
    type: "case-study",
    provenance: "Agency work",
    credit: `${YSC}, within the restaurant's existing brand`,
    team: "Review rounds with the agency's creative lead and account manager. Photography from the restaurant's own shoot.",
    tools: ["Photoshop", "Magnific"],
    title: "Augello's",
    client: "Italian restaurant in Balwyn, Melbourne, Australia",
    year: "2026",
    category: ["CAMPAIGN", "SOCIAL", "MOTION"],
    headline: "A summer Christmas for an Italian restaurant, tied together with one red ribbon.",
    description:
      "Posters, Google graphics, website pop ups, a five part story carousel and animated stories for the holiday season. Christmas in Melbourne is in summer, so the set has cherries and bay leaves and no snow.",
    deliverables: [
      "Holiday posters and Google graphics",
      "Desktop and mobile website pop ups",
      "5 part story carousel",
      "5 animated stories",
      "Holiday closing dates in 2 designs",
    ],
    coverImage: "/images/augellos-xmas/table-waiting.jpg",
    featured: true,
    tile: {
      bg: "#17120f",
      fg: "#f6efe4",
      chip: "#f02840",
      fan: ["/images/augellos-xmas/festive-break.jpg", "/images/augellos-xmas/table-waiting.jpg", "/images/augellos-xmas/new-year.jpg"],
    },
    caseStudy: {
      context:
        "Augello's is an Italian restaurant in Balwyn. Its brand is black, cream and a clear red, with an elegant serif.",
      problem:
        "The restaurant needed a full holiday set: bookings, group parties, closing dates and a New Year greeting. A first pack had not passed review, so the set was rebuilt around one idea.",
      objectives: [
        "Fill the December calendar with one consistent look",
        "Make the closing dates clear and still feel like a gift",
        "Keep small type readable on a phone",
      ],
      constraints: [
        "The restaurant's own food photography, with the food left untouched",
        "Closing dates could only be shown once the client confirmed them",
        "The existing brand: black, cream, red and the serif",
      ],
      role: [
        "Set the idea and designed every piece in the set",
        "Designed the five part story carousel and the animated stories",
        "Took the set through six review rounds",
        "Delivered layered PSD files with live type",
      ],
      strategy:
        "A summer Italian Christmas. Cherries, bay leaves, blood oranges and a single red ribbon in the brand's own red. The table decorations were added to the restaurant's real photos with image tools and blended by hand. The food was not changed.",
      decisions: [
        {
          title: "No snow in December",
          body: "Christmas in Melbourne is hot. The set uses summer fruit and herbs, so it looks like the season the guests are actually in.",
        },
        {
          title: "The ribbon only where it is the idea",
          body: "Review said the first round had ribbon everywhere. Now it does two jobs: it ties the closing dates like a gift, and it runs as one thread across the five carousel stories and ties a bow on the last.",
        },
        {
          title: "Closing dates as a present",
          body: "Eight calendar tiles tied with the ribbon, and a pen ring around the date the restaurant reopens. The dates are the first thing the eye lands on.",
        },
        {
          title: "Type sized on a real phone",
          body: "Every design was tested at phone width. Small lines were raised to a set minimum, so nothing needs a zoom.",
        },
      ],
      execution: [
        {
          heading: "The holiday posters",
          body: "A place card on the table, a pizza and a cocktail, and a New Year toast for the suburb.",
          note: "The place card is real type on a card shape that follows the table's angle. It reads like something set down by a waiter.",
          images: [
            { src: "/images/augellos-xmas/table-waiting.jpg", label: "Your Christmas table is waiting", aspect: "tall" },
            { src: "/images/augellos-xmas/festive-break.jpg", label: "Closed for a little festive break", aspect: "tall" },
            { src: "/images/augellos-xmas/bring-everyone.jpg", label: "Bring everyone to the table", aspect: "tall" },
            { src: "/images/augellos-xmas/new-year.jpg", label: "Happy New Year, Balwyn", aspect: "tall" },
          ],
        },
        {
          heading: "One ribbon across five stories",
          body: "The carousel is read by swiping. The ribbon leaves each frame where it enters the next, and ties a bow on the last one.",
          images: [
            { src: "/images/augellos-xmas/carousel-1.jpg", label: "Carousel story 1", aspect: "story" },
            { src: "/images/augellos-xmas/carousel-2.jpg", label: "Carousel story 2", aspect: "story" },
            { src: "/images/augellos-xmas/carousel-3.jpg", label: "Carousel story 3", aspect: "story" },
            { src: "/images/augellos-xmas/carousel-4.jpg", label: "Carousel story 4", aspect: "story" },
            { src: "/images/augellos-xmas/carousel-5.jpg", label: "Carousel story 5", aspect: "story" },
          ],
          videos: [
            { src: "/videos/dec/augellos-xmas-story-2.mp4", poster: "/images/dec-motion/augellos-xmas-story-2.jpg", label: "Augello's: animated story, the table is set" },
            { src: "/videos/dec/augellos-xmas-story-5.mp4", poster: "/images/dec-motion/augellos-xmas-story-5.jpg", label: "Augello's: animated story, the New Year toast" },
          ],
        },
        {
          heading: "Google graphics and pop ups",
          body: "The same photos and type, composed again for wide Google graphics and for the website pop up on desktop and mobile.",
          images: [
            { src: "/images/augellos-xmas/google-table.jpg", label: "Google graphic: your Christmas table is waiting", aspect: "landscape" },
            { src: "/images/augellos-xmas/google-gather.jpg", label: "Google graphic: gather, eat, celebrate", aspect: "landscape" },
          ],
        },
      ],
      outcome: {
        body: "Delivered to the agency in November 2026 after six review rounds, as export sets and layered PSD files.",
        facts: [
          "5 part story carousel",
          "5 animated stories",
          "2 closing date designs",
          "Posters, Google graphics and 2 pop ups",
        ],
      },
    },
  },

  // ── General Chicken Co. ────────────────────────────────────
  {
    id: "gcco-christmas",
    type: "case-study",
    provenance: "Agency work",
    credit: `${YSC}. The window decals follow the client's own designs`,
    team: "Decal designs and the A1 layout came from the client. Brief and review from the agency's creative lead. Printing by the client's printer.",
    tools: ["Photoshop", "Magnific", "Figma"],
    title: "General Chicken Co.",
    client: "Chicken shop in Macleod, Melbourne, Australia",
    year: "2026",
    category: ["PRINT", "CAMPAIGN", "WEB"],
    headline: "A shopfront dressed for Christmas, and the campaign that matched it.",
    description:
      "Window decals, an A1 poster and a square poster for the shop, delivered print ready. Then the same Christmas turkey carried across posts, ads, website pop ups and the landing page.",
    deliverables: [
      "4 window decals, 470 by 868 mm",
      "A1 poster in 2 versions and 1 square poster",
      "Print ready CMYK PDFs with bleed and crop marks",
      "15 digital campaign pieces",
    ],
    coverImage: "/images/gcco-xmas/a1-poster.jpg",
    featured: true,
    tile: {
      bg: "#2b1509",
      fg: "#fff4dc",
      chip: "#f6b21a",
      fan: ["/images/gcco-xmas/decal-2.jpg", "/images/gcco-xmas/a1-poster.jpg", "/images/gcco-xmas/new-year.jpg"],
    },
    caseStudy: {
      context:
        "General Chicken Co. is a chicken shop in Macleod. For Christmas it takes orders for whole turkeys and chickens.",
      problem:
        "The owner had decal designs and an A1 poster layout, but only as small files. They had to be rebuilt at full print size, fast, and then the same message had to run online.",
      objectives: [
        "Get four window decals, an A1 poster and a square poster to the printer on time",
        "Match the owner's designs, not reinterpret them",
        "Carry one Christmas look across print, social, ads and the website",
      ],
      constraints: [
        "The client's own decal designs and poster layout",
        "A fixed proof deadline for the printer",
        "CMYK, bleed and crop marks to the printer's standard",
      ],
      role: [
        "Rebuilt the four decals at 470 by 868 mm and redrew the artwork at print size",
        "Built the A1 poster on the client's layout with a new, dressed turkey photo",
        "Made every print ready PDF and checked each one against the layered file",
        "Designed the digital campaign: posters, ad posters, Google posts, pop ups, stories and landing page images",
      ],
      strategy:
        "Follow the client's design exactly for print. Then use the A1 turkey as the hero everywhere else, so the window, the feed and the website all show the same bird.",
      decisions: [
        {
          title: "The client's design, at print size",
          body: "The decals were matched to the owner's references: same layout, same characters, same placement. My own Happy Holidays version was offered separately as an option, clearly marked.",
        },
        {
          title: "The check that caught 16 mm",
          body: "Building the layered files showed that two centred lines sat 16 mm to the left. The cause was a stray space in the text. It was fixed in every file before anything went to print.",
        },
        {
          title: "Props belong in the photo",
          body: "Candy canes and paper leg covers were redrawn inside the photo with real light and shadow, then finished by hand. A cut out pasted on top reads as a sticker.",
        },
        {
          title: "Fine at viewing distance",
          body: "The A1 photo prints at about 143 pixels per inch. That is right for a poster read from a metre away, so no paid upscale was needed.",
        },
      ],
      execution: [
        {
          heading: "The shopfront print set",
          body: "An A1 poster, a square poster and four window decals. Each went to the printer as a CMYK PDF with bleed, crop marks and a slug.",
          images: [
            { src: "/images/gcco-xmas/a1-poster.jpg", label: "A1 poster: Christmas feast sorted", aspect: "tall" },
            { src: "/images/gcco-xmas/decal-1.jpg", label: "Window decal 1", aspect: "story" },
            { src: "/images/gcco-xmas/decal-2.jpg", label: "Window decal 2", aspect: "story" },
            { src: "/images/gcco-xmas/decal-4.jpg", label: "Window decal 4", aspect: "story" },
          ],
        },
        {
          heading: "The campaign online",
          body: "The same turkey, dressed for Christmas, in posts, ads and the website pop up. New Year swaps the tinsel for balloons and fireworks.",
          images: [
            { src: "/images/gcco-xmas/merry-christmas.jpg", label: "Poster: Merry Christmas", aspect: "tall" },
            { src: "/images/gcco-xmas/new-year.jpg", label: "Poster: New year, same love for chicken", aspect: "tall" },
            { src: "/images/gcco-xmas/ad-not-this-year.jpg", label: "Ad poster: last minute Christmas panic? Not this year", aspect: "tall" },
            { src: "/images/gcco-xmas/best-of-gcco.jpg", label: "Organic poster: enjoy the best of GCCo", aspect: "tall" },
          ],
          videos: [
            { src: "/videos/dec/gcco-xmas-reel.mp4", poster: "/images/dec-motion/gcco-xmas-reel.jpg", label: "General Chicken Co.: reel, the turkey is served" },
          ],
        },
      ],
      outcome: {
        body: "The print files were delivered in December 2026 as CMYK PDFs for the client's printer. The digital pieces were delivered to the agency in the same week.",
        facts: [
          "4 window decals",
          "3 posters for print",
          "8 print ready PDFs",
          "15 digital pieces",
        ],
      },
    },
  },
];

/* The Websites section on the Work page.
   Credit, confirmed by Vaugn on 20 December 2026: the six agency sites were
   designed by him in Figma at Your SocialChef and coded by the agency's
   developers. MedSync is the one site he also wrote and built himself.
   Captures: "long" pages were taken from the live sites on 20 December 2026.
   JUNK, Mekong and InBloom use the July 2026 captures in /images/live. */

export type Website = {
  id: string;
  name: string;
  client: string;
  year?: string;
  /** What was designed. */
  what: string;
  /** Who built it. */
  credit: string;
  relation: string;
  /** Shown in the browser bar. */
  host: string;
  /** Live site. Left out when the live site no longer shows this design. */
  url?: string;
  /** Case page on this site. */
  href?: string;
  note?: string;
  bg: string;
  fg: string;
  desktop: { src: string; w: number; h: number };
  phone: string;
};

const AGENCY = "Agency work, Your SocialChef";
const BUILT = "Built by the agency's developers.";

export const websites: Website[] = [
  {
    id: "medsync",
    name: "MedSync",
    client: "Psychiatry clinic, California, US",
    year: "2025",
    what: "Website design, copy and Framer build.",
    credit: "Designed, written and built by me.",
    relation: "Freelance, direct client",
    host: "medsyncmentalhealth.com",
    href: "/work/medsync",
    bg: "#dfe9ee",
    fg: "#0f2a3a",
    desktop: { src: "/images/web/medsync-long.jpg", w: 1200, h: 4334 },
    phone: "/images/web/medsync-phone.jpg",
  },
  {
    id: "ozmax-care",
    name: "Ozmax Care",
    client: "NDIS and disability support, Melbourne",
    year: "2026",
    what: "Home page designed in Figma.",
    credit: BUILT,
    relation: AGENCY,
    host: "ozmaxcare.com.au",
    url: "https://ozmaxcare.com.au/",
    bg: "#0c4b56",
    fg: "#f9f2e0",
    desktop: { src: "/images/web/ozmax-long.jpg", w: 1200, h: 4334 },
    phone: "/images/web/ozmax-phone.jpg",
  },
  {
    id: "yassas",
    name: "Yassas",
    client: "Greek restaurants, Melbourne",
    year: "2025 to 2026",
    what: "Website pages designed in Figma.",
    credit: BUILT,
    relation: AGENCY,
    host: "yassas.com.au",
    url: "https://www.yassas.com.au/",
    bg: "#003da6",
    fg: "#f6efdc",
    desktop: { src: "/images/web/yassas-long.jpg", w: 1200, h: 4334 },
    phone: "/images/web/yassas-phone.jpg",
  },
  {
    id: "junk",
    name: "JUNK",
    client: "Restaurant, Sunshine Coast",
    what: "Website designed in Figma.",
    credit: BUILT,
    relation: AGENCY,
    host: "junksunshinecoast.com.au",
    note: "Shown as it was in July 2026. The site has changed since.",
    bg: "#f5e21d",
    fg: "#0d0d0c",
    desktop: { src: "/images/live/junk-d-hero.jpg", w: 1440, h: 900 },
    phone: "/images/live/junk-m-hero.jpg",
  },
  {
    id: "plumbyourway",
    name: "Plumb Your Way",
    client: "Plumbing business, Melbourne",
    year: "2026",
    what: "Website pages designed in Figma.",
    credit: BUILT,
    relation: AGENCY,
    host: "plumbyourway.com.au",
    url: "https://plumbyourway.com.au/",
    bg: "#e78e53",
    fg: "#1b2f38",
    desktop: { src: "/images/web/plumb-long.jpg", w: 1200, h: 4334 },
    phone: "/images/live/plumb-m-hero.jpg",
  },
  {
    id: "inbloom-therapy",
    name: "InBloom Therapy",
    client: "Counselling practice, Melbourne",
    year: "2026",
    what: "Website pages designed in Figma.",
    credit: BUILT,
    relation: AGENCY,
    host: "inbloomtherapy.com.au",
    url: "https://www.inbloomtherapy.com.au/",
    bg: "#cdd9e1",
    fg: "#1e4558",
    desktop: { src: "/images/live/inbloom-d-hero.jpg", w: 1440, h: 900 },
    phone: "/images/live/inbloom-m-hero.jpg",
  },
  {
    id: "mekong-merchant",
    name: "Mekong Merchant",
    client: "Vietnamese restaurant, Australia",
    year: "2026",
    what: "Website and online ordering pages designed in Figma.",
    credit: BUILT,
    relation: AGENCY,
    host: "mekongmerchant.com.au",
    url: "https://mekongmerchant.com.au/",
    bg: "#e9e2d3",
    fg: "#1b1b18",
    desktop: { src: "/images/live/mekong-d-hero.jpg", w: 1440, h: 900 },
    phone: "/images/live/mekong-m-hero.jpg",
  },
];

// Motion work. Client pieces only. Every item plays on tap as a silent web
// copy, because the music is licensed for the client's channels.

export interface MotionItem {
  id: string;
  title: string;
  kind: string; // e.g. "Animated story · The Hill"
  src: string;
  poster: string;
}

export const motionItems: MotionItem[] = [
  {
    id: "junk-reel-phone",
    title: "The phone that scrolls the campaign",
    kind: "Reel · JUNK",
    src: "/videos/dec/junk-reel-phone.mp4",
    poster: "/images/dec-motion/junk-reel-phone.jpg",
  },
  {
    id: "augellos-xmas-story-2",
    title: "Your Christmas table is waiting",
    kind: "Animated story · Augello's",
    src: "/videos/dec/augellos-xmas-story-2.mp4",
    poster: "/images/dec-motion/augellos-xmas-story-2.jpg",
  },
  {
    id: "cnc-motion-1",
    title: "The room",
    kind: "Motion piece · Coffee N Chaos",
    src: "/videos/dec/cnc-motion-1.mp4",
    poster: "/images/dec-motion/cnc-motion-1.jpg",
  },
  {
    id: "junk-reel-stickers",
    title: "Sticker cut outs on the beat",
    kind: "Reel · JUNK",
    src: "/videos/dec/junk-reel-stickers.mp4",
    poster: "/images/dec-motion/junk-reel-stickers.jpg",
  },
  {
    id: "gcco-xmas-reel",
    title: "The turkey is served",
    kind: "Reel · General Chicken Co.",
    src: "/videos/dec/gcco-xmas-reel.mp4",
    poster: "/images/dec-motion/gcco-xmas-reel.jpg",
  },
  {
    id: "the-hill-wine",
    title: "Seniors Lunch, the wine pour",
    kind: "Animated story · The Hill",
    src: "/videos/the-hill/sl-story-2.mp4",
    poster: "/images/the-hill/sl-story-2-poster.jpg",
  },
];

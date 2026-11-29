export interface WeddingFilm {
  id: string;
  orderLabel: string;
  couple: string;
  subtitle: string;
  durationLabel: string;
  durationSeconds: number;
  previewSrc: string;
  fullSrc: string;
  posterSrc: string;
  toneLabel: string;
}

export const STUDIO_INFO = {
  brandName: "Ahmed Wedding Films",
  brandTag: "Bespoke Wedding Cinematography",
  subtitle: "Bespoke Wedding Cinematography",
  email: "iahmedwaseem7@gmail.com",
  whatsappNumbers: [
    {
      label: "WhatsApp · Line I",
      display: "+92 347 6415127",
      raw: "03476415127",
      href: "https://wa.me/923476415127?text=Hello%20Ahmed%2C%20we%20would%20love%20to%20enquire%20about%20a%20wedding%20film%20commission.",
    },
    {
      label: "WhatsApp · Line II",
      display: "+92 305 4249427",
      raw: "03054249427",
      href: "https://wa.me/923054249427?text=Hello%20Ahmed%2C%20we%20would%20love%20to%20enquire%20about%20a%20wedding%20film%20commission.",
    },
  ],
  heroReelSrc: "/videos/hero-reel.mp4",
  heroReelPoster: "/videos/posters/hero-reel.jpg",
} as const;

export const WEDDING_FILMS: WeddingFilm[] = [
  {
    id: "britney-and-dale",
    orderLabel: "Film I",
    couple: "Britney & Dale",
    subtitle: "Monochrome romance & candlelit evening celebrations",
    durationLabel: "0:51",
    durationSeconds: 51,
    previewSrc: "/videos/previews/britney-and-dale.mp4",
    fullSrc: "/videos/full/britney-and-dale.mp4",
    posterSrc: "/videos/posters/britney-and-dale.jpg",
    toneLabel: "Editorial Highlight",
  },
  {
    id: "daenia-and-brendon",
    orderLabel: "Film II",
    couple: "Daenia & Brendon",
    subtitle: "Golden hour portraits across open sunlit meadows",
    durationLabel: "0:46",
    durationSeconds: 46,
    previewSrc: "/videos/previews/daenia-and-brendon.mp4",
    fullSrc: "/videos/full/daenia-and-brendon.mp4",
    posterSrc: "/videos/posters/daenia-and-brendon.jpg",
    toneLabel: "Golden Hour Feature",
  },
  {
    id: "hannah-and-alister",
    orderLabel: "Film III",
    couple: "Hannah & Alister",
    subtitle: "Garden estate vows & lakeside twilight strolls",
    durationLabel: "0:49",
    durationSeconds: 49,
    previewSrc: "/videos/previews/hannah-and-alister.mp4",
    fullSrc: "/videos/full/hannah-and-alister.mp4",
    posterSrc: "/videos/posters/hannah-and-alister.jpg",
    toneLabel: "Estate Ceremony",
  },
  {
    id: "sammi-and-colin",
    orderLabel: "Film IV",
    couple: "Sammi & Colin",
    subtitle: "Sun-dappled woodland walks & joyful laughter",
    durationLabel: "0:51",
    durationSeconds: 51,
    previewSrc: "/videos/previews/sammi-and-colin.mp4",
    fullSrc: "/videos/full/sammi-and-colin.mp4",
    posterSrc: "/videos/posters/sammi-and-colin.jpg",
    toneLabel: "Woodland Story",
  },
];

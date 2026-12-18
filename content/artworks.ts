/**
 * The studio archive — Katie's personal artwork for /art.
 *
 * Data-driven: add a piece by appending to `artworks`. Only `id`, `image`,
 * `width`, `height` and `alt` are required; every other field is optional and
 * simply stays hidden when absent. `width`/`height` are the image's natural
 * pixel size, used to reserve space and preserve each piece's true aspect
 * ratio (no cropping, no layout shift).
 *
 * The page shows two zones: loose standalone works first, then the titled
 * `Fragments` charcoal series as its own section (collection: "Fragments").
 * `order` sets the sequence (lower first); it is independent of the scan
 * filenames, which are being renumbered.
 */
export type Artwork = {
  id: string;
  /** Shown in captions and the detail view. Omit for an untitled piece. */
  title?: string;
  /** Year or period, e.g. "2012" or "c. 2010". */
  year?: string;
  /** e.g. "Charcoal on paper", "Colored pencil". */
  medium?: string;
  /** e.g. "9 × 12 in". */
  dimensions?: string;
  /** A short description or personal note shown in the detail view. */
  note?: string;
  /** Primary image path under /public. */
  image: string;
  /** Optional detail / alternate photographs. */
  images?: string[];
  /** Natural pixel dimensions of the primary image. */
  width: number;
  height: number;
  /** Accessible description of what the piece depicts. */
  alt: string;
  /** Optional grouping; "Fragments" renders as its own titled section. */
  collection?: string;
  /** Filter category for the gallery tabs, e.g. "Painting", "Charcoal". */
  category?: string;
  /** Catalog number within a series, shown as a plate number, e.g. "01". */
  seq?: string;
  /** Optional, e.g. "Original available", "Not for sale". Hidden if absent. */
  availability?: string;
  /** Display price, e.g. "$450". Hidden if absent. */
  price?: string;
  /**
   * Checkout link (e.g. a Stripe Payment Link). When set, the detail view
   * shows a "Buy" button. Remove it (and set availability to "Sold") once
   * the piece sells.
   */
  buyUrl?: string;
  /**
   * Label for an email button when there's no buyUrl, e.g. "Inquire" or
   * "Notify me about prints". Opens an email with the piece's title in the
   * subject line.
   */
  inquire?: string;
  /** Lower numbers show first. */
  order: number;
  /** Featured pieces lead their zone at a larger scale. */
  featured?: boolean;
};

export const artworks: Artwork[] = [
  // ---- standalone works ------------------------------------------------
  {
    id: "blue-eye",
    category: "Drawing",
    title: "Knowing",
    medium: "Colored pencil",
    image: "/art/blue-eye.webp",
    width: 1104,
    height: 1418,
    alt: "A framed colored-pencil drawing on a pale wall: a close cropped face with one bright blue eye under a dark brow, auburn hair falling across warm skin, and deep red lips at the lower edge.",
    availability: "Collection of the artist",
    order: 1.8,
    featured: true,
  },
  {
    id: "fleming",
    category: "Illustration",
    title: "Diva",
    seq: "01",
    medium: "Mixed media",
    note: "“Risk is exciting.”",
    image: "/art/fleming.webp",
    width: 1111,
    height: 1516,
    alt: "Mixed-media illustration of a soprano in a strapless magenta gown, seen in profile with an upswept bun, against black cross-hatching and bright pink brushstrokes; the hand-lettered words “Risk is exciting.” and the name Renée Fleming fill the upper left.",
    collection: "Illustrations",
    availability: "Original not for sale · Prints coming soon",
    inquire: "Notify me about prints",
    order: 1.2,
    featured: true,
  },
  {
    id: "didonato",
    category: "Illustration",
    title: "Diva",
    seq: "02",
    medium: "Mixed media",
    note: "“I can’t bear to lie to an audience.”",
    image: "/art/didonato.webp",
    width: 1160,
    height: 1583,
    alt: "Mixed-media illustration of a mezzo-soprano in an off-the-shoulder dark gown, turned over her shoulder, against vivid green brushwork and black grids; the hand-lettered words “I can’t bear to lie to an audience.” and the name Joyce DiDonato fill the upper left.",
    collection: "Illustrations",
    availability: "Original not for sale · Prints coming soon",
    inquire: "Notify me about prints",
    order: 1.3,
    featured: true,
  },
  {
    id: "bryce-davis",
    category: "Illustration",
    title: "Diva",
    seq: "03",
    medium: "Mixed media",
    note: "“I’d prefer dangerous.”",
    image: "/art/bryce-davis.webp",
    width: 1162,
    height: 1586,
    alt: "Mixed-media illustration of a mezzo-soprano with dark curls and a heart-drop earring, chin lifted, in an off-the-shoulder red dress with polka dots against black checkerboard and red brushwork; the hand-lettered words “I’d prefer dangerous.” and the name Raehann Bryce-Davis fill the upper right.",
    collection: "Illustrations",
    availability: "Original not for sale · Prints coming soon",
    inquire: "Notify me about prints",
    order: 1.35,
    featured: true,
  },
  {
    id: "guitar",
    category: "Painting",
    title: "Reggie",
    medium: "Acrylic on canvas",
    image: "/art/guitar.webp",
    width: 1200,
    height: 1544,
    alt: "A vibrant acrylic painting on canvas hung on a pale wall: an electric guitar in jewel tones, a teal and lime body on the left, a golden-orange body on the right, pale strings running down a rainbow-lit neck against a magenta and violet ground.",
    availability: "Original not for sale · Prints planned",
    inquire: "Notify me about prints",
    order: 1.5,
    featured: true,
  },
  {
    id: "past-our-prime",
    category: "Painting",
    title: "Past Our Prime",
    year: "2026",
    medium: "Acrylic on canvas panel",
    dimensions: "8 × 10 in",
    image: "/art/past-our-prime.webp",
    width: 632,
    height: 738,
    alt: "A gold-framed acrylic painting on a pale wall: a loose bouquet of drooping pink and yellow blooms in a round blue glass vase on a deep red tabletop, against a teal-green ground.",
    order: 1.6,
    featured: true,
  },
  {
    id: "lemons",
    category: "Painting",
    title: "Italian Citrus",
    medium: "Acrylic paint pens",
    image: "/art/lemons.webp",
    width: 1122,
    height: 1402,
    alt: "Bright painting in acrylic paint pens of a branch of lemons with green leaves and two cut wedges, set against a hand-painted blue and pale-blue checkerboard.",
    availability: "Private collection",
    order: 1.75,
    featured: true,
  },

  // ---- Fragments (charcoal series) -------------------------------------
  {
    id: "fragments-cover",
    category: "Charcoal",
    seq: "00",
    title: "Fragments",
    medium: "Charcoal on paper",
    image: "/art/fragments-cover.webp",
    width: 1400,
    height: 1786,
    alt: "Charcoal drawing of a face torn into pieces and reassembled on the page, the eyes, nose and mouth offset across the fragments so the portrait reads as broken and remade.",
    collection: "Fragments",
    availability: "Original available · Inquire for price",
    inquire: "Inquire",
    order: 10,
    featured: true,
  },
  {
    id: "fragments-darkness",
    category: "Charcoal",
    seq: "01",
    title: "Darkness",
    medium: "Charcoal on paper",
    image: "/art/fragments-darkness.webp",
    width: 1400,
    height: 1794,
    alt: "Charcoal drawing from the Fragments series, titled Darkness.",
    collection: "Fragments",
    availability: "Original available · Inquire for price",
    inquire: "Inquire",
    order: 11,
  },
  {
    id: "fragments-lament",
    category: "Charcoal",
    seq: "04",
    title: "Lament",
    medium: "Charcoal on paper",
    image: "/art/fragments-lament.webp",
    width: 1400,
    height: 1810,
    alt: "Charcoal drawing from the Fragments series, titled Lament.",
    collection: "Fragments",
    availability: "Original available · Inquire for price",
    inquire: "Inquire",
    order: 14,
  },
  {
    id: "fragments-indifference",
    category: "Charcoal",
    seq: "07",
    title: "Indifference",
    medium: "Charcoal on paper",
    image: "/art/fragments-indifference.webp",
    width: 1400,
    height: 1741,
    alt: "Charcoal drawing from the Fragments series, titled Indifference.",
    collection: "Fragments",
    availability: "Original available · Inquire for price",
    inquire: "Inquire",
    order: 17,
  },
  {
    id: "fragments-verse-for-her",
    category: "Charcoal",
    seq: "10",
    title: "verse for her",
    medium: "Charcoal on paper",
    image: "/art/fragments-verse-for-her.webp",
    width: 1400,
    height: 1797,
    alt: "Charcoal drawing from the Fragments series, titled verse for her.",
    collection: "Fragments",
    availability: "Original available · Inquire for price",
    inquire: "Inquire",
    order: 20,
  },
  {
    id: "fragments-tumor",
    category: "Charcoal",
    seq: "11",
    title: "Tumor",
    medium: "Charcoal on paper",
    image: "/art/fragments-tumor.webp",
    width: 1400,
    height: 1878,
    alt: "Charcoal drawing from the Fragments series, titled Tumor.",
    collection: "Fragments",
    availability: "Original available · Inquire for price",
    inquire: "Inquire",
    order: 21,
  },
  {
    id: "fragments-time",
    category: "Charcoal",
    seq: "14",
    title: "Time",
    medium: "Charcoal on paper",
    image: "/art/fragments-time.webp",
    width: 1400,
    height: 1796,
    alt: "Charcoal drawing from the Fragments series, titled Time.",
    collection: "Fragments",
    availability: "Collection of the artist",
    order: 24,
  },
  {
    id: "fragments-rage",
    category: "Charcoal",
    seq: "15",
    title: "Rage",
    medium: "Charcoal on paper",
    image: "/art/fragments-rage.webp",
    width: 1400,
    height: 1796,
    alt: "Charcoal drawing from the Fragments series, titled Rage.",
    collection: "Fragments",
    availability: "Original available · Inquire for price",
    inquire: "Inquire",
    order: 25,
  },
  {
    id: "fragments-broken",
    category: "Charcoal",
    seq: "16",
    title: "Broken",
    medium: "Charcoal on paper",
    image: "/art/fragments-broken.webp",
    width: 1400,
    height: 1797,
    alt: "Charcoal drawing from the Fragments series, titled Broken.",
    collection: "Fragments",
    availability: "Work in progress",
    order: 26,
  },
  {
    id: "fragments-pride",
    category: "Charcoal",
    seq: "20",
    title: "Pride",
    medium: "Charcoal on paper",
    image: "/art/fragments-pride.webp",
    width: 1400,
    height: 1800,
    alt: "Charcoal drawing from the Fragments series, titled Pride.",
    collection: "Fragments",
    availability: "Original available · Inquire for price",
    inquire: "Inquire",
    order: 30,
  },
  {
    id: "fragments-21-days",
    category: "Charcoal",
    seq: "21",
    title: "21 Days",
    medium: "Charcoal on paper",
    image: "/art/fragments-21-days.webp",
    width: 1400,
    height: 1792,
    alt: "Charcoal drawing from the Fragments series, titled 21 Days.",
    collection: "Fragments",
    availability: "Collection of the artist",
    order: 31,
  },
  {
    id: "fragments-retching",
    category: "Charcoal",
    seq: "22",
    title: "Retching",
    medium: "Charcoal on paper",
    image: "/art/fragments-retching.webp",
    width: 1400,
    height: 1797,
    alt: "Charcoal drawing from the Fragments series, titled Retching.",
    collection: "Fragments",
    availability: "Original available · Inquire for price",
    inquire: "Inquire",
    order: 32,
  },
  {
    id: "fragments-value",
    category: "Charcoal",
    seq: "23",
    title: "Value",
    medium: "Charcoal on paper",
    image: "/art/fragments-value.webp",
    width: 1400,
    height: 1795,
    alt: "Charcoal drawing from the Fragments series, titled Value.",
    collection: "Fragments",
    availability: "Original available · Inquire for price",
    inquire: "Inquire",
    order: 33,
  },
  {
    id: "fragments-vow-renewal",
    category: "Charcoal",
    seq: "25",
    title: "Vow Renewal",
    medium: "Charcoal on paper",
    image: "/art/fragments-vow-renewal.webp",
    width: 1400,
    height: 1798,
    alt: "Charcoal drawing from the Fragments series, titled Vow Renewal.",
    collection: "Fragments",
    availability: "Original available · Inquire for price",
    inquire: "Inquire",
    order: 35,
  },
];

/** The whole collection in display order. */
export const galleryArtworks: Artwork[] = [...artworks].sort(
  (a, b) => a.order - b.order,
);

/** Standalone works (everything that is not part of the Fragments series). */
export const standaloneArtworks: Artwork[] = galleryArtworks.filter(
  (a) => a.collection !== "Fragments",
);

/** The Fragments charcoal series, in order. */
export const fragmentsArtworks: Artwork[] = galleryArtworks.filter(
  (a) => a.collection === "Fragments",
);

/** Preferred order for the gallery filter tabs. Unknown categories append. */
const CATEGORY_ORDER = ["Painting", "Drawing", "Illustration", "Charcoal"];

/** Filter tabs: "All" plus each category present, in preferred order. */
export const galleryCategories: string[] = [
  "All",
  ...CATEGORY_ORDER.filter((c) => galleryArtworks.some((a) => a.category === c)),
  ...Array.from(
    new Set(
      galleryArtworks
        .map((a) => a.category)
        .filter((c): c is string => !!c && !CATEGORY_ORDER.includes(c)),
    ),
  ),
];

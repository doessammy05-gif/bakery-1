export const px = (id: number, w = 940, h = 650) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=${w}&h=${h}`;

export const IMG = {
  heroCake: px(33038471, 900, 1200),
  heroPastry: px(30919066, 800, 560),
  heroSlice: px(11745446, 700, 700),
  chef: px(5964621, 800, 1000),
  chefHands: px(5964570, 800, 620),
  atelier: px(31228825, 1000, 700),
  cateringSpread: px(19964367, 1200, 700),
  seasonal: px(16223355, 800, 1000),
};

/* ------------------------------- MENU ---------------------------------- */

export type MenuCategory = {
  id: string;
  name: string;
  price: string;
  unit?: string;
  blurb: string;
  image: string;
  items: { name: string; note: string; price?: string }[];
  lead: string;
  accent: string;
};

export const MENU: MenuCategory[] = [
  {
    id: "celebration",
    name: "Custom Celebration Cakes",
    price: "$85",
    unit: "from",
    blurb:
      "Six-inch to grand statement tiers, built around your story. Hand-piped florals, mirror glazes, sculpted sugar work — every crumb intentional.",
    image: px(33038473, 900, 900),
    lead: "7–10 days notice",
    accent: "from-terra-500/90 to-terra-700/90",
    items: [
      {
        name: "The Novak Chocolate",
        note: "72% Valrhona ganache, burnt-honey caramel, flaked sea salt",
        price: "$85+",
      },
      {
        name: "Brown Butter Vanilla Bean",
        note: "Tahitian vanilla, cultured buttercream, raspberry jam layer",
        price: "$85+",
      },
      {
        name: "Pistachio & Rosewater",
        note: "Sicilian pistachio sponge, rose crème mousseline, gold leaf",
        price: "$110+",
      },
      {
        name: "Sculpted Showpiece",
        note: "Hand-modelled figures, structural tiers, bespoke design consult",
        price: "$240+",
      },
    ],
  },
  {
    id: "wedding",
    name: "Wedding Cakes",
    price: "$450",
    unit: "from",
    blurb:
      "A private tasting, a design atelier session, and a cake that arrives calm, cold and perfect. We deliver, stack and style on site.",
    image: px(29098349, 900, 900),
    lead: "3–9 months notice",
    accent: "from-cocoa-700/90 to-cocoa-900/90",
    items: [
      {
        name: "Tasting Box for Two",
        note: "Six flavours, two fillings, a glass of something cold",
        price: "$45 (credited)",
      },
      {
        name: "Two-Tier Classic",
        note: "Serves 40–55 · smooth Italian meringue finish",
        price: "$450+",
      },
      {
        name: "Three-Tier Signature",
        note: "Serves 80–110 · fresh florals, textured buttercream",
        price: "$720+",
      },
      {
        name: "Four-Tier Heirloom",
        note: "Serves 140+ · sugar florals, hand-painting, gilding",
        price: "$1,250+",
      },
    ],
  },
  {
    id: "pastry",
    name: "Pastry Boxes",
    price: "$36",
    unit: "dozen",
    blurb:
      "Laminated at 4am, baked at 6, in your hands by 8. Butter from a single Jersey herd, folded 81 times, never rushed.",
    image: px(36602914, 900, 900),
    lead: "48 hours notice",
    accent: "from-gold-500/90 to-terra-600/90",
    items: [
      {
        name: "The Morning Box",
        note: "Croissants, pain au chocolat, almond twists",
        price: "$36",
      },
      {
        name: "The Fire Box",
        note: "Burnt Basque bites, cardamom knots, canelés",
        price: "$42",
      },
      {
        name: "Macaron Dozen",
        note: "Rotating flavours — always one that ruins other macarons for you",
        price: "$38",
      },
      {
        name: "Tart Flight (6)",
        note: "Lemon meringue, fig & honey, dark chocolate praline",
        price: "$44",
      },
    ],
  },
  {
    id: "catering",
    name: "Catering Packages",
    price: "$12",
    unit: "per person",
    blurb:
      "Dessert tables that make people quietly take a second plate. Styled, staffed and stocked to your guest count.",
    image: px(28320161, 900, 900),
    lead: "2–3 weeks notice",
    accent: "from-sage-500/90 to-cocoa-700/90",
    items: [
      {
        name: "Sweet Table — Petit",
        note: "3 items per guest, styled boards, linens included",
        price: "$12/pp",
      },
      {
        name: "Sweet Table — Grand",
        note: "6 items per guest, centrepiece cake, on-site attendant",
        price: "$24/pp",
      },
      {
        name: "Corporate Breakfast",
        note: "Viennoiserie, fruit, coffee cake, delivered hot",
        price: "$16/pp",
      },
      {
        name: "Late-Night Bites",
        note: "Mini doughnuts, warm cookies, salted brownie squares",
        price: "$9/pp",
      },
    ],
  },
  {
    id: "seasonal",
    name: "Seasonal Specials",
    price: "Rotating",
    unit: "monthly",
    blurb:
      "Whatever the market humbles me with. Twelve menus a year, each one gone before you're ready.",
    image: px(29284429, 900, 900),
    lead: "while they last",
    accent: "from-terra-400/90 to-gold-500/90",
    items: [
      {
        name: "This Month · Blood Orange & Olive Oil",
        note: "Citrus-soaked chiffon, candied peel, crème fraîche",
        price: "$52",
      },
      {
        name: "Cranberry Upside-Down",
        note: "Brown sugar caramel, orange zest, whipped mascarpone",
        price: "$48",
      },
      {
        name: "Spiced Pear Galette",
        note: "Rye crust, star anise, honey glaze",
        price: "$34",
      },
      {
        name: "Hot Chocolate Bombes",
        note: "Six per box, single-origin, melt into milk",
        price: "$28",
      },
    ],
  },
];

/* ------------------------------ GALLERY -------------------------------- */

export type GalleryItem = {
  id: number;
  src: string;
  cat: "cakes" | "pastries" | "weddings" | "seasonal";
  title: string;
  caption: string;
  tall?: boolean;
};

export const GALLERY: GalleryItem[] = [
  {
    id: 1,
    src: px(33038471, 700, 900),
    cat: "cakes",
    title: "Berry Crown",
    caption: "Vanilla chiffon, mascarpone, market berries",
    tall: true,
  },
  {
    id: 2,
    src: px(10311447, 700, 700),
    cat: "cakes",
    title: "Midnight Ganache",
    caption: "72% chocolate, raspberry, cocoa nib crunch",
  },
  {
    id: 3,
    src: px(29098387, 700, 900),
    cat: "weddings",
    title: "The Marigold",
    caption: "Three tiers, garden florals, June wedding",
    tall: true,
  },
  {
    id: 4,
    src: px(13736076, 700, 700),
    cat: "pastries",
    title: "6am Croissants",
    caption: "81 folds, 18 hour cold ferment",
  },
  {
    id: 5,
    src: px(16223355, 700, 900),
    cat: "seasonal",
    title: "Cranberry Upside-Down",
    caption: "November's stubborn favourite",
    tall: true,
  },
  {
    id: 6,
    src: px(11712500, 700, 700),
    cat: "weddings",
    title: "White Rose",
    caption: "Two tiers, Italian meringue, sugar roses",
  },
  {
    id: 7,
    src: px(30919066, 700, 700),
    cat: "pastries",
    title: "Pistachio Cruffins",
    caption: "Saturdays only, gone by nine",
  },
  {
    id: 8,
    src: px(28319747, 700, 900),
    cat: "cakes",
    title: "Gilded Blush",
    caption: "Christening cake, edible 24k",
    tall: true,
  },
  {
    id: 9,
    src: px(38304845, 700, 700),
    cat: "pastries",
    title: "Macaron Wall",
    caption: "Twelve colours, one very long day",
  },
  {
    id: 10,
    src: px(36380149, 700, 900),
    cat: "weddings",
    title: "Candlelight Four-Tier",
    caption: "Winter reception, 180 guests",
    tall: true,
  },
  {
    id: 11,
    src: px(29284429, 700, 700),
    cat: "seasonal",
    title: "Apricot & Blueberry",
    caption: "July, when the stone fruit is loud",
  },
  {
    id: 12,
    src: px(36988263, 700, 900),
    cat: "cakes",
    title: "Naked Orchard",
    caption: "Three layers, unfussy, honest",
    tall: true,
  },
  {
    id: 13,
    src: px(19498993, 700, 700),
    cat: "pastries",
    title: "Chocolate Batons",
    caption: "Two bars in every one",
  },
  {
    id: 14,
    src: px(38692609, 700, 700),
    cat: "seasonal",
    title: "Fig & Blueberry Tartlets",
    caption: "Late-summer catering table",
  },
  {
    id: 15,
    src: px(18565655, 700, 900),
    cat: "weddings",
    title: "Rose Cascade",
    caption: "Detail work, five hours of piping",
    tall: true,
  },
  {
    id: 16,
    src: px(33038491, 700, 700),
    cat: "seasonal",
    title: "Garden Sweet Table",
    caption: "Spring styling, 60 guests",
  },
];

export const GALLERY_FILTERS = [
  { id: "all", label: "Everything" },
  { id: "cakes", label: "Cakes" },
  { id: "pastries", label: "Pastries" },
  { id: "weddings", label: "Weddings" },
  { id: "seasonal", label: "Seasonal" },
] as const;

/* ---------------------------- TESTIMONIALS ------------------------------ */

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  tag: "Wedding" | "Birthday" | "Corporate" | "Catering";
  image: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Our guests are still texting about the cake. Amelia sat with us for two hours, asked what our first date tasted like, and somehow built that into four tiers. It was olive oil and blood orange. She was right.",
    name: "Priya & Daniel Okafor",
    role: "Riverstone Barn · 140 guests",
    tag: "Wedding",
    image: px(29098349, 800, 1000),
  },
  {
    quote:
      "I asked for 'something my mother would cry at' and got a rose-cascade cake that made the whole room go quiet. Nobody talks about a birthday cake three months later. They talk about this one.",
    name: "Marisol Vega",
    role: "60th Birthday · Downtown loft",
    tag: "Birthday",
    image: px(18565655, 800, 1000),
  },
  {
    quote:
      "We've used Flour & Fire for eleven client breakfasts now. On time, every time, and the pastry is genuinely better than anything within fifty miles. Our CFO has stopped questioning the invoice.",
    name: "Theo Brannigan",
    role: "Partner, Halden & Cole",
    tag: "Corporate",
    image: px(31228825, 800, 1000),
  },
  {
    quote:
      "The dessert table was the venue's décor. People photographed it before they ate it, then ate all of it. Amelia's team styled, restocked and vanished — I never had to think about it once.",
    name: "Jenna Aldrich",
    role: "Gallery opening · 220 guests",
    tag: "Catering",
    image: px(28320161, 800, 1000),
  },
  {
    quote:
      "Three tiers, an outdoor July wedding, ninety-four degrees. It did not budge. I have no idea what sorcery holds that buttercream together but I'd hire her for structural engineering.",
    name: "Cassidy Moore",
    role: "Orchard Hill · 90 guests",
    tag: "Wedding",
    image: px(29098319, 800, 1000),
  },
];

/* ------------------------------ REVIEWS --------------------------------- */

export type Review = {
  name: string;
  initials: string;
  stars: number;
  date: string;
  order: string;
  body: string;
  photo?: string;
  verified: boolean;
};

export const REVIEWS: Review[] = [
  {
    name: "Hannah L.",
    initials: "HL",
    stars: 5,
    date: "2 weeks ago",
    order: "Custom Celebration Cake",
    body: "The pistachio & rosewater. I ordered it for my dad who 'doesn't really like cake.' He had three slices and asked for the leftovers in writing.",
    photo: px(33038473, 500, 500),
    verified: true,
  },
  {
    name: "Omar D.",
    initials: "OD",
    stars: 5,
    date: "1 month ago",
    order: "Pastry Box · Fire Box",
    body: "The canelés have a shatter to them that I have only otherwise had in Bordeaux. Genuinely. I drive forty minutes for this box.",
    photo: px(19498993, 500, 500),
    verified: true,
  },
  {
    name: "Renée T.",
    initials: "RT",
    stars: 5,
    date: "1 month ago",
    order: "Wedding Cake · 3 tier",
    body: "Delivered, stacked and styled while I was panicking about seating charts. It looked like the sketch. It tasted better than the tasting.",
    photo: px(11712500, 500, 500),
    verified: true,
  },
  {
    name: "Grant M.",
    initials: "GM",
    stars: 4,
    date: "2 months ago",
    order: "Catering · Late-Night Bites",
    body: "Mini doughnuts at 11pm were the best decision of the whole event. Only knocking a star because we ran out in twenty minutes — order more than you think.",
    verified: true,
  },
  {
    name: "Sofia K.",
    initials: "SK",
    stars: 5,
    date: "2 months ago",
    order: "Seasonal · Blood Orange",
    body: "I don't normally leave reviews. This olive oil cake made me leave a review. Bright, bitter, tender, not too sweet — exactly the thing.",
    photo: px(16223355, 500, 500),
    verified: true,
  },
  {
    name: "Will A.",
    initials: "WA",
    stars: 5,
    date: "3 months ago",
    order: "Corporate Breakfast · 40pax",
    body: "Arrived early, set up beautifully, took the trays away after. Zero friction. Now a standing monthly order.",
    verified: true,
  },
];

export const RATING_BREAKDOWN = [
  { stars: 5, count: 389 },
  { stars: 4, count: 34 },
  { stars: 3, count: 6 },
  { stars: 2, count: 1 },
  { stars: 1, count: 2 },
];

/* --------------------------- CAKE BUILDER ------------------------------- */

export const FLAVORS = [
  { id: "chocolate", name: "72% Dark Chocolate", price: 0, swatch: "#4a2c1d" },
  { id: "vanilla", name: "Brown Butter Vanilla", price: 0, swatch: "#f0e0c2" },
  { id: "pistachio", name: "Pistachio & Rose", price: 18, swatch: "#a8b98a" },
  { id: "citrus", name: "Blood Orange Olive Oil", price: 14, swatch: "#d98a4e" },
  { id: "redvelvet", name: "Red Velvet & Crème", price: 10, swatch: "#a53c33" },
  { id: "coffee", name: "Espresso Hazelnut", price: 12, swatch: "#6b4630" },
];

export const FILLINGS = [
  { id: "buttercream", name: "Cultured Buttercream", price: 0 },
  { id: "ganache", name: "Whipped Ganache", price: 12 },
  { id: "curd", name: "Seasonal Fruit Curd", price: 10 },
  { id: "caramel", name: "Burnt Honey Caramel", price: 14 },
  { id: "mousseline", name: "Crème Mousseline", price: 16 },
];

export const SIZES = [
  { id: 6, label: '6"', serves: "8–10", price: 85 },
  { id: 8, label: '8"', serves: "16–20", price: 125 },
  { id: 10, label: '10"', serves: "28–34", price: 175 },
  { id: 12, label: '12"', serves: "45–55", price: 245 },
];

export const FINISHES = [
  { id: "smooth", name: "Smooth Meringue", price: 0, hint: "Clean, modern, sharp edges" },
  { id: "textured", name: "Textured Swoop", price: 15, hint: "Painterly, rustic-luxe" },
  { id: "florals", name: "Hand-Piped Florals", price: 45, hint: "Buttercream garden" },
  { id: "gilded", name: "Gilded & Hand-Painted", price: 75, hint: "24k leaf, brushwork" },
];

export const OCCASIONS = [
  "Wedding",
  "Birthday",
  "Anniversary",
  "Corporate Event",
  "Baby Shower",
  "Engagement",
  "Graduation",
  "Just Because",
];

export const BUDGETS = [
  "Under $100",
  "$100 – $250",
  "$250 – $500",
  "$500 – $1,000",
  "$1,000 – $2,500",
  "$2,500+",
];

export const DELIVERY_ZONES = [
  { name: "The Atelier · Kilnwood", miles: 0, fee: "Pickup — free", ring: 0 },
  { name: "Old Town & Riverbend", miles: 5, fee: "$15 delivery", ring: 1 },
  { name: "Northgate · Harlow Park", miles: 12, fee: "$28 delivery", ring: 2 },
  { name: "Greater County & venues", miles: 25, fee: "$55 delivery", ring: 3 },
];

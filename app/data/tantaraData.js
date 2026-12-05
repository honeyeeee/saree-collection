// Store-level config — naya client = sirf yahi badlo (naam, WhatsApp number).
export const STORE = {
  name: "TANTARA",
  whatsapp: "918529799375", // Kylixio business number (demo)
  city: "Jaipur",
  freeShipping: true,
};

export function findProduct(slug) {
  return FEATURED_PRODUCTS.find((p) => p.id === slug);
}

export const COLLECTIONS = [
  {
    id: "banarasi",
    title: "Banarasi",
    subtitle: "Katan & Kadwa Zari",
    tone: "rust",
    image: "https://ik.imagekit.io/mhcpgbe5a/tantara/collection-banarasi.jpg?tr=f-auto,q-auto",
    placeholderLabel: "01 / BANARASI",
  },
  {
    id: "handloom-silk",
    title: "Handloom Silk",
    subtitle: "Raw Mulberry & Tussar",
    tone: "taupe",
    image: "https://ik.imagekit.io/mhcpgbe5a/tantara/collection-silk.jpg?tr=f-auto,q-auto",
    placeholderLabel: "02 / HANDLOOM SILK",
  },
  {
    id: "organza",
    title: "Organza",
    subtitle: "Sheer Hand-Woven",
    tone: "ivory",
    image: "https://ik.imagekit.io/mhcpgbe5a/tantara/collection-organza.jpg?tr=f-auto,q-auto",
    placeholderLabel: "03 / ORGANZA",
  },
  {
    id: "bridal",
    title: "Bridal",
    subtitle: "Heirloom Trousseau",
    tone: "wine",
    image: "https://ik.imagekit.io/mhcpgbe5a/tantara/collection-bridal.jpg?tr=f-auto,q-auto",
    placeholderLabel: "04 / BRIDAL",
  },
];

export const FEATURED_PRODUCTS = [
  {
    id: "aarna-silk",
    name: "The Aarna Silk",
    fabric: "Handloom Mulberry Silk",
    price: 12500,
    priceFormatted: "₹12,500",
    variants: [{ name: "Blouse", options: ["Unstitched", "Stitched"] }],
    stock: 4,
    origin: "Kanchipuram Looms",
    length: "5.5m Saree + 0.9m Unstitched Blouse",
    description:
      "Woven in pure mulberry silk with a restrained antique pallu, designed for effortless drape from morning ceremonies to evening gatherings.",
    tone: "taupe",
    image: "https://ik.imagekit.io/mhcpgbe5a/tantara/product-aarna-silk.jpg?tr=f-auto,q-auto",
    placeholderLabel: "AARNA SILK · 3:4",
  },
  {
    id: "noor-banarasi",
    name: "The Noor Banarasi",
    fabric: "Pure Katan Silk & Zari",
    price: 18500,
    priceFormatted: "₹18,500",
    variants: [{ name: "Blouse", options: ["Unstitched", "Stitched"] }],
    stock: 2,
    origin: "Varanasi Atelier",
    length: "5.5m Saree + 0.9m Brocade Blouse",
    description:
      "Intricate kadwa floral motifs woven over 180 hours on traditional pit looms, finished with a soft selvedge.",
    tone: "rust",
    image: "https://ik.imagekit.io/mhcpgbe5a/tantara/product-noor-banarasi.jpg?tr=f-auto,q-auto",
    placeholderLabel: "NOOR BANARASI · 3:4",
  },
  {
    id: "mehr-organza",
    name: "The Mehr Organza",
    fabric: "Hand-Woven Silk Organza",
    price: 9800,
    priceFormatted: "₹9,800",
    variants: [{ name: "Blouse", options: ["Unstitched", "Stitched"] }],
    stock: 6,
    origin: "Chanderi & Benares",
    length: "5.5m Saree + 0.9m Silk Blouse",
    description:
      "Featherlight translucent organza accented with delicate tonal borders that catch natural daylight.",
    tone: "ivory",
    image: "https://ik.imagekit.io/mhcpgbe5a/tantara/product-mehr-organza.jpg?tr=f-auto,q-auto",
    placeholderLabel: "MEHR ORGANZA · 3:4",
  },
  {
    id: "vanya-bridal",
    name: "The Vanya Bridal",
    fabric: "Heirloom Korvai Silk",
    price: 24500,
    priceFormatted: "₹24,500",
    variants: [{ name: "Blouse", options: ["Unstitched", "Stitched"] }],
    stock: 3,
    origin: "Master Weaver Guild",
    length: "5.5m Saree + 1.0m Tissue Blouse",
    description:
      "A deep wine and muted rust heirloom weave created for bridal trousseaus and generational keepsakes.",
    tone: "wine",
    image: "https://ik.imagekit.io/mhcpgbe5a/tantara/product-vanya-bridal.jpg?tr=f-auto,q-auto",
    placeholderLabel: "VANYA BRIDAL · 3:4",
  },
];

export const OCCASIONS = [
  {
    id: "festive",
    title: "Festive",
    caption: "Luminous silks & hand-woven zari",
    tone: "rust",
    image: "https://ik.imagekit.io/mhcpgbe5a/tantara/occasion-festive.jpg?tr=f-auto,q-auto",
    placeholderLabel: "FESTIVE EDIT · 4:5",
  },
  {
    id: "wedding",
    title: "Wedding",
    caption: "Heirloom drapes for sacred moments",
    tone: "wine",
    image: "https://ik.imagekit.io/mhcpgbe5a/tantara/occasion-wedding.jpg?tr=f-auto,q-auto",
    placeholderLabel: "WEDDING EDIT · 4:5",
  },
  {
    id: "everyday-elegance",
    title: "Everyday Elegance",
    caption: "Breathable handlooms in quiet tones",
    tone: "taupe",
    image: "https://ik.imagekit.io/mhcpgbe5a/tantara/occasion-everyday.jpg?tr=f-auto,q-auto",
    placeholderLabel: "EVERYDAY EDIT · 4:5",
  },
];

export const JOURNAL_STORIES = [
  {
    id: "drape-study",
    category: "STYLING INSPIRATION",
    title: "The Unhurried Drape",
    excerpt: "Pairing raw silk pleats with minimalist silver and architectural silhouettes.",
    tone: "rust",
    aspect: "aspect-[3/4]",
    image: "https://ik.imagekit.io/mhcpgbe5a/tantara/journal-drape.jpg?tr=f-auto,q-auto",
    placeholderLabel: "STYLING · 3:4",
  },
  {
    id: "loom-detail",
    category: "FABRIC DETAILS",
    title: "Warp, Weft & Whisper",
    excerpt: "A closer look at how natural mulberry yarn catches warm afternoon light.",
    tone: "taupe",
    aspect: "aspect-[4/5]",
    image: "https://ik.imagekit.io/mhcpgbe5a/tantara/journal-fabric.jpg?tr=f-auto,q-auto",
    placeholderLabel: "TEXTILE MACRO · 4:5",
  },
  {
    id: "artisan-hands",
    category: "CRAFTSMANSHIP STORY",
    title: "Three Weeks on the Pit Loom",
    excerpt: "Inside the Varanasi workshops preserving hand-tied kadwa brocade.",
    tone: "wine",
    aspect: "aspect-[4/5]",
    image: "https://ik.imagekit.io/mhcpgbe5a/tantara/journal-loom.jpg?tr=f-auto,q-auto",
    placeholderLabel: "ATELIER · 4:5",
  },
  {
    id: "linen-arch",
    category: "SEASONAL NOTE",
    title: "Notes in Warm Ivory",
    excerpt: "Why understated tonal palettes endure beyond seasonal trends.",
    tone: "ivory",
    aspect: "aspect-[3/4]",
    image: "https://ik.imagekit.io/mhcpgbe5a/tantara/journal-ivory.jpg?tr=f-auto,q-auto",
    placeholderLabel: "EDITORIAL · 3:4",
  },
];

export const FOOTER_COLUMNS = [
  {
    heading: "Explore",
    links: [
      { label: "Banarasi", href: "#collections" },
      { label: "Handloom Silk", href: "#collections" },
      { label: "Organza", href: "#collections" },
      { label: "Bridal", href: "#collections" },
    ],
  },
  {
    heading: "Customer Care",
    links: [
      { label: "Drape & Care Guide", href: "#craftsmanship" },
      { label: "Shipping & Delivery", href: "#footer" },
      { label: "Bridal Appointments", href: "#campaign" },
      { label: "Returns & Exchanges", href: "#footer" },
    ],
  },
  {
    heading: "About TANTARA",
    links: [
      { label: "Our Story", href: "#craftsmanship" },
      { label: "Artisan Guilds", href: "#craftsmanship" },
      { label: "The Heritage Edit", href: "#campaign" },
      { label: "Journal", href: "#journal" },
    ],
  },
  {
    heading: "Social",
    links: [
      { label: "Instagram", href: "#journal" },
      { label: "Pinterest", href: "#journal" },
      { label: "Editorial Lookbook", href: "#campaign" },
      { label: "Contact Atelier", href: "#footer" },
    ],
  },
];

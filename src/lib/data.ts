// Premium beauty e-commerce data — LUXÉ brand
// All images use Unsplash direct URLs for premium beauty imagery

export type Product = {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  mrp: number;
  rating: number;
  reviewCount: number;
  shades: { name: string; hex: string }[];
  badge?: "NEW" | "BESTSELLER" | "LIMITED EDITION" | "TRENDING";
  stock: number;
  image: string;
  hoverImage: string;
  description: string;
  benefits: string[];
};

export type Category = {
  id: string;
  name: string;
  image: string;
  count: number;
};

export type Collection = {
  id: string;
  name: string;
  tagline: string;
  image: string;
  accent: string;
};

export type Review = {
  id: string;
  name: string;
  location: string;
  rating: number;
  title: string;
  text: string;
  product: string;
  verified: boolean;
  avatar: string;
};

export type BlogPost = {
  id: string;
  title: string;
  category: string;
  excerpt: string;
  image: string;
  readTime: string;
  date: string;
};

export type BeautyLook = {
  id: string;
  name: string;
  image: string;
  products: number;
};

// Image URL helper — uses Unsplash CDN with sizing params
const img = (id: string, w = 800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const categories: Category[] = [
  { id: "lipsticks", name: "Lipsticks", image: img("photo-1586495777744-4413f21062fa"), count: 124 },
  { id: "foundations", name: "Foundations", image: img("photo-1596462502278-27bfdc403348"), count: 86 },
  { id: "concealers", name: "Concealers", image: img("photo-1617897903246-719242758050"), count: 42 },
  { id: "blush", name: "Blush", image: img("photo-1598440947619-2c35fc9aa908"), count: 38 },
  { id: "highlighter", name: "Highlighter", image: img("photo-1457972729786-0411a3b2b626"), count: 32 },
  { id: "mascara", name: "Mascara", image: img("photo-1571781926291-c477ebfd024b"), count: 28 },
  { id: "eyeshadow", name: "Eyeshadow", image: img("photo-1512496015851-a90fb38ba796"), count: 95 },
  { id: "primer", name: "Primer", image: img("photo-1556228852-80b6e5eeff06"), count: 24 },
  { id: "skincare", name: "Skincare", image: img("photo-1556228578-8c89e6adf883"), count: 156 },
  { id: "brushes", name: "Brushes", image: img("photo-1542810634-71277d95dcbb"), count: 67 },
  { id: "accessories", name: "Accessories", image: img("photo-1583209814683-c023dd293cc6"), count: 41 },
];

export const products: Product[] = [
  {
    id: "p1",
    name: "Velvet Matte Liquid Lipstick",
    brand: "LUXÉ",
    category: "Lipsticks",
    price: 1290,
    mrp: 1790,
    rating: 4.8,
    reviewCount: 2143,
    badge: "BESTSELLER",
    stock: 24,
    image: img("photo-1586495777744-4413f21062fa"),
    hoverImage: img("photo-1457972729786-0411a3b2b626"),
    description: "A 16-hour wear liquid lipstick with a luxurious velvet matte finish. Enriched with vitamin E and shea butter for comfortable, non-drying wear.",
    benefits: ["16-hour wear", "Transfer-proof", "Cruelty-free", "Vitamin E infused"],
    shades: [
      { name: "Ruby Noir", hex: "#9B1B30" },
      { name: "Rose Petal", hex: "#C53030" },
      { name: "Mauve Luxe", hex: "#8B4C58" },
      { name: "Nude Whisper", hex: "#C9927A" },
      { name: "Berry Crush", hex: "#6E1E3F" },
    ],
  },
  {
    id: "p2",
    name: "Luminous Silk Foundation",
    brand: "LUXÉ",
    category: "Foundations",
    price: 2450,
    mrp: 3200,
    rating: 4.9,
    reviewCount: 1865,
    badge: "BESTSELLER",
    stock: 18,
    image: img("photo-1596462502278-27bfdc403348"),
    hoverImage: img("photo-1596462502278-27bfdc403348"),
    description: "Buildable medium-to-full coverage foundation with a radiant, skin-like finish. Formulated with silk proteins and hyaluronic acid.",
    benefits: ["24h hydration", "SPF 30", "Buildable coverage", "Non-comedogenic"],
    shades: [
      { name: "Porcelain", hex: "#F5D5B8" },
      { name: "Ivory", hex: "#F0C8A0" },
      { name: "Sand", hex: "#E0B080" },
      { name: "Honey", hex: "#C08858" },
      { name: "Almond", hex: "#A06D3E" },
    ],
  },
  {
    id: "p3",
    name: "Radiant Glow Highlighter",
    brand: "LUXÉ",
    category: "Highlighter",
    price: 1690,
    mrp: 2200,
    rating: 4.7,
    reviewCount: 942,
    badge: "TRENDING",
    stock: 31,
    image: img("photo-1457972729786-0411a3b2b626"),
    hoverImage: img("photo-1598440947619-2c35fc9aa908"),
    description: "An ultra-fine pressed highlighter that delivers a blinding, lit-from-within glow. Powder melts into skin for a seamless finish.",
    benefits: ["Ultra-fine powder", "Buildable glow", "Long-wearing", "Vegan"],
    shades: [
      { name: "Champagne", hex: "#E8C9A0" },
      { name: "Rose Gold", hex: "#D4AF7F" },
      { name: "Moonstone", hex: "#E5E0D5" },
      { name: "Bronze", hex: "#9B6B3F" },
    ],
  },
  {
    id: "p4",
    name: "Couture Volume Mascara",
    brand: "LUXÉ",
    category: "Mascara",
    price: 1190,
    mrp: 1490,
    rating: 4.6,
    reviewCount: 1238,
    badge: "NEW",
    stock: 47,
    image: img("photo-1571781926291-c477ebfd024b"),
    hoverImage: img("photo-1617897903246-719242758050"),
    description: "Dramatic volume and length in one stroke. The hourglass brush coats every lash for a fanned-out, fluttery finish.",
    benefits: ["24h wear", "Smudge-proof", "Conditioning formula", "Easy removal"],
    shades: [
      { name: "Noir Black", hex: "#0A0A0A" },
      { name: "Brown Noir", hex: "#3D2817" },
    ],
  },
  {
    id: "p5",
    name: "Silk Concealer Crème",
    brand: "LUXÉ",
    category: "Concealers",
    price: 990,
    mrp: 1390,
    rating: 4.7,
    reviewCount: 1567,
    stock: 29,
    image: img("photo-1617897903246-719242758050"),
    hoverImage: img("photo-1596462502278-27bfdc403348"),
    description: "Full-coverage, crease-proof concealer with a natural satin finish. Brightens and covers dark circles, blemishes, and redness.",
    benefits: ["Full coverage", "Crease-proof", "Brightening", "12h wear"],
    shades: [
      { name: "Fair", hex: "#F0D8BC" },
      { name: "Light", hex: "#E8C8A0" },
      { name: "Medium", hex: "#D4A878" },
      { name: "Tan", hex: "#B88858" },
    ],
  },
  {
    id: "p6",
    name: "Sunset Eyeshadow Palette",
    brand: "LUXÉ",
    category: "Eyeshadow",
    price: 2890,
    mrp: 3990,
    rating: 4.9,
    reviewCount: 2876,
    badge: "LIMITED EDITION",
    stock: 12,
    image: img("photo-1512496015851-a90fb38ba796"),
    hoverImage: img("photo-1542810634-71277d95dcbb"),
    description: "A 12-shade palette of warm sunset tones — mattes, shimmers, and foils. Buttery, blendable formula for endless eye looks.",
    benefits: ["12 shades", "Buttery blendable", "High pigment", "Travel-friendly"],
    shades: [
      { name: "Sunset", hex: "#E89B5E" },
      { name: "Ember", hex: "#B85842" },
      { name: "Dusk", hex: "#7B3B5C" },
      { name: "Halo", hex: "#E5C99A" },
    ],
  },
  {
    id: "p7",
    name: "Rose Petal Blush Compact",
    brand: "LUXÉ",
    category: "Blush",
    price: 1190,
    mrp: 1590,
    rating: 4.6,
    reviewCount: 743,
    stock: 38,
    image: img("photo-1598440947619-2c35fc9aa908"),
    hoverImage: img("photo-1457972729786-0411a3b2b626"),
    description: "A silky powder blush that delivers a natural, buildable flush of color. Infused with rose extract for a soft-focus finish.",
    benefits: ["Silky texture", "Buildable color", "Rose extract", "Long-wearing"],
    shades: [
      { name: "Petal", hex: "#E8A5B5" },
      { name: "Coral", hex: "#E89B7E" },
      { name: "Berry", hex: "#A8456A" },
      { name: "Peach", hex: "#E8B888" },
    ],
  },
  {
    id: "p8",
    name: "Hydra-Glow Skin Primer",
    brand: "LUXÉ",
    category: "Primer",
    price: 1490,
    mrp: 1990,
    rating: 4.7,
    reviewCount: 612,
    badge: "NEW",
    stock: 22,
    image: img("photo-1556228852-80b6e5eeff06"),
    hoverImage: img("photo-1556228578-8c89e6adf883"),
    description: "A hydrating primer that smooths, blurs, and grips makeup for 12 hours. Lightweight gel-cream texture melts into skin.",
    benefits: ["12h makeup grip", "Hydrating", "Pore-blurring", "Lightweight"],
    shades: [
      { name: "Universal", hex: "#F5E8DC" },
    ],
  },
];

export const newArrivals: Product[] = [
  {
    id: "n1",
    name: "Noir Couture Lip Kit",
    brand: "LUXÉ",
    category: "Lipsticks",
    price: 1990,
    mrp: 2590,
    rating: 4.9,
    reviewCount: 412,
    badge: "NEW",
    stock: 16,
    image: img("photo-1457972729786-0411a3b2b626"),
    hoverImage: img("photo-1586495777744-4413f21062fa"),
    description: "A complete lip kit with liner and liquid lipstick for a defined, full-pout look.",
    benefits: ["Liner + lipstick", "Smudge-proof", "8h wear"],
    shades: [
      { name: "Noir", hex: "#1A1A1A" },
      { name: "Bordeaux", hex: "#5C1A2E" },
    ],
  },
  {
    id: "n2",
    name: "Glass Skin Serum Foundation",
    brand: "LUXÉ",
    category: "Foundations",
    price: 2190,
    mrp: 2790,
    rating: 4.8,
    reviewCount: 289,
    badge: "NEW",
    stock: 24,
    image: img("photo-1596462502278-27bfdc403348"),
    hoverImage: img("photo-1596462502278-27bfdc403348"),
    description: "A weightless serum foundation for a dewy, glass-skin finish with skincare benefits.",
    benefits: ["Dewy finish", "Skincare infused", "Buildable", "SPF 25"],
    shades: [
      { name: "Fair", hex: "#F0D8BC" },
      { name: "Medium", hex: "#D4A878" },
      { name: "Deep", hex: "#A06D3E" },
    ],
  },
  {
    id: "n3",
    name: "Aurora Liquid Highlighter",
    brand: "LUXÉ",
    category: "Highlighter",
    price: 1390,
    mrp: 1790,
    rating: 4.7,
    reviewCount: 178,
    badge: "NEW",
    stock: 33,
    image: img("photo-1598440947619-2c35fc9aa908"),
    hoverImage: img("photo-1457972729786-0411a3b2b626"),
    description: "A liquid highlighter that creates a wet, glassy glow. Mix with foundation or wear alone.",
    benefits: ["Wet glow", "Mixable", "Lightweight", "Buildable"],
    shades: [
      { name: "Pearl", hex: "#F0E8DC" },
      { name: "Gold", hex: "#D4AF7F" },
    ],
  },
  {
    id: "n4",
    name: "Velvet Brow Sculpt Gel",
    brand: "LUXÉ",
    category: "Accessories",
    price: 890,
    mrp: 1190,
    rating: 4.6,
    reviewCount: 234,
    badge: "NEW",
    stock: 51,
    image: img("photo-1617897903246-719242758050"),
    hoverImage: img("photo-1571781926291-c477ebfd024b"),
    description: "A tinted brow gel that fills, shapes, and holds brows in place all day.",
    benefits: ["24h hold", "Tinted", "Smudge-proof", "Vegan"],
    shades: [
      { name: "Blonde", hex: "#A87A4A" },
      { name: "Brunette", hex: "#5C3A1E" },
      { name: "Ebony", hex: "#1A1A1A" },
    ],
  },
  {
    id: "n5",
    name: "Petal Silk Setting Powder",
    brand: "LUXÉ",
    category: "Accessories",
    price: 1290,
    mrp: 1690,
    rating: 4.8,
    reviewCount: 167,
    badge: "NEW",
    stock: 27,
    image: img("photo-1556228578-8c89e6adf883"),
    hoverImage: img("photo-1556228852-80b6e5eeff06"),
    description: "A finely milled setting powder that locks makeup in place without flashback.",
    benefits: ["No flashback", "12h set", "Silky finish", "Blurs pores"],
    shades: [
      { name: "Translucent", hex: "#F8F0E8" },
    ],
  },
  {
    id: "n6",
    name: "Smoky Noir Eye Palette",
    brand: "LUXÉ",
    category: "Eyeshadow",
    price: 2490,
    mrp: 3290,
    rating: 4.9,
    reviewCount: 312,
    badge: "NEW",
    stock: 19,
    image: img("photo-1542810634-71277d95dcbb"),
    hoverImage: img("photo-1512496015851-a90fb38ba796"),
    description: "Ten sultry smoky shades from soft taupe to deep noir for effortless evening looks.",
    benefits: ["10 shades", "High pigment", "Blendable", "Long-wear"],
    shades: [
      { name: "Smoke", hex: "#3D3D3D" },
      { name: "Noir", hex: "#1A1A1A" },
    ],
  },
];

export const bestSellers: Product[] = [
  products[0],
  products[1],
  products[5],
  products[2],
  products[3],
  products[4],
];

export const collections: Collection[] = [
  {
    id: "bridal",
    name: "Bridal Collection",
    tagline: "Your wedding day, perfected",
    image: img("photo-1560066984-138dadb4c035", 1200),
    accent: "#D4AF7F",
  },
  {
    id: "party",
    name: "Party Collection",
    tagline: "All eyes on you",
    image: img("photo-1487412947147-5cebf100ffc2", 1200),
    accent: "#9B1B30",
  },
  {
    id: "daily",
    name: "Daily Essentials",
    tagline: "Effortless everyday glow",
    image: img("photo-1524504388940-b1c1722653e1", 1200),
    accent: "#C9927A",
  },
  {
    id: "luxury",
    name: "Luxury Collection",
    tagline: "The pinnacle of indulgence",
    image: img("photo-1596462502278-27bfdc403348", 1200),
    accent: "#111111",
  },
  {
    id: "festive",
    name: "Festive Collection",
    tagline: "Celebrate in radiance",
    image: img("photo-1512496015851-a90fb38ba796", 1200),
    accent: "#6E1E3F",
  },
  {
    id: "minimal",
    name: "Minimal Collection",
    tagline: "Less, but luminous",
    image: img("photo-1556228720-195a672e8a03", 1200),
    accent: "#8B4C58",
  },
];

export const reviews: Review[] = [
  {
    id: "r1",
    name: "Ananya Sharma",
    location: "Mumbai",
    rating: 5,
    title: "Absolutely luxurious",
    text: "The Velvet Matte Lipstick is hands down the best I've ever used. The packaging feels so premium and the shade Ruby Noir is stunning. Lasted through a 6-hour wedding!",
    product: "Velvet Matte Liquid Lipstick",
    verified: true,
    avatar: img("photo-1494790108377-be9c29b29330", 200),
  },
  {
    id: "r2",
    name: "Priya Reddy",
    location: "Bangalore",
    rating: 5,
    title: "Worth every rupee",
    text: "I've tried every luxury foundation out there and LUXÉ's Luminous Silk is by far the best. Perfect shade match, doesn't oxidize, and my skin looks flawless all day.",
    product: "Luminous Silk Foundation",
    verified: true,
    avatar: img("photo-1438761681033-6461ffad8d80", 200),
  },
  {
    id: "r3",
    name: "Meera Kapoor",
    location: "Delhi",
    rating: 5,
    title: "My new obsession",
    text: "The Sunset Palette is a dream. The shimmers are unreal and the mattes blend like butter. I get compliments every time I wear it. Already bought two more as gifts.",
    product: "Sunset Eyeshadow Palette",
    verified: true,
    avatar: img("photo-1544005313-94ddf0286df2", 200),
  },
  {
    id: "r4",
    name: "Ishita Verma",
    location: "Pune",
    rating: 5,
    title: "Holy grail highlighter",
    text: "The Radiant Glow Highlighter gives the most beautiful, blinding glow without emphasizing texture. Rose Gold shade is perfect for my medium skin tone.",
    product: "Radiant Glow Highlighter",
    verified: true,
    avatar: img("photo-1502823403499-6ccfcf4fb453", 200),
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: "b1",
    title: "The Ultimate Guide to a Flawless Base",
    category: "Makeup Tips",
    excerpt: "Master the art of a seamless, long-lasting foundation base with our celebrity makeup artists' secrets.",
    image: img("photo-1596462502278-27bfdc403348", 1000),
    readTime: "8 min read",
    date: "Jun 12, 2026",
  },
  {
    id: "b2",
    title: "5 Skincare Secrets for Radiant Skin",
    category: "Skin Care",
    excerpt: "Discover the rituals our founder swears by for that lit-from-within glow every single day.",
    image: img("photo-1556228720-195a672e8a03", 1000),
    readTime: "6 min read",
    date: "Jun 8, 2026",
  },
  {
    id: "b3",
    title: "Bridal Beauty Trends of 2026",
    category: "Beauty Trends",
    excerpt: "From soft glam to dewy skin, here are the bridal beauty trends set to dominate this wedding season.",
    image: img("photo-1560066984-138dadb4c035", 1000),
    readTime: "10 min read",
    date: "Jun 3, 2026",
  },
  {
    id: "b4",
    title: "Get the Celebrity Smoky Eye",
    category: "Celebrity Looks",
    excerpt: "Recreate the iconic smoky eye look worn by A-listers on the red carpet — step by step.",
    image: img("photo-1512496015851-a90fb38ba796", 1000),
    readTime: "7 min read",
    date: "May 28, 2026",
  },
];

export const beautyLooks: BeautyLook[] = [
  { id: "l1", name: "Golden Hour Glow", image: img("photo-1524504388940-b1c1722653e1", 700), products: 5 },
  { id: "l2", name: "Bridal Rose", image: img("photo-1560066984-138dadb4c035", 700), products: 8 },
  { id: "l3", name: "Smoky Noir", image: img("photo-1487412947147-5cebf100ffc2", 700), products: 6 },
  { id: "l4", name: "Soft Minimal", image: img("photo-1556228720-195a672e8a03", 700), products: 4 },
  { id: "l5", name: "Festive Glam", image: img("photo-1596462502278-27bfdc403348", 700), products: 7 },
  { id: "l6", name: "Berry Mood", image: img("photo-1457972729786-0411a3b2b626", 700), products: 5 },
];

export const whyChooseUs = [
  { icon: "Rabbit", title: "Cruelty Free", desc: "Never tested on animals, ever." },
  { icon: "ShieldCheck", title: "Dermatologically Tested", desc: "Approved for sensitive skin." },
  { icon: "Leaf", title: "Organic Ingredients", desc: "Clean, conscious formulations." },
  { icon: "Clock", title: "Long Lasting", desc: "Up to 24 hours of flawless wear." },
  { icon: "MapPin", title: "Made in India", desc: "Proudly crafted in India." },
  { icon: "Sparkles", title: "Premium Quality", desc: "World-class luxury standards." },
  { icon: "Truck", title: "Fast Delivery", desc: "Free shipping over ₹999." },
  { icon: "RefreshCcw", title: "Easy Returns", desc: "7-day hassle-free returns." },
  { icon: "Lock", title: "Secure Payment", desc: "Bank-grade encrypted checkout." },
];

export const instagramPosts = [
  img("photo-1524504388940-b1c1722653e1", 500),
  img("photo-1487412947147-5cebf100ffc2", 500),
  img("photo-1560066984-138dadb4c035", 500),
  img("photo-1596462502278-27bfdc403348", 500),
  img("photo-1512496015851-a90fb38ba796", 500),
  img("photo-1457972729786-0411a3b2b626", 500),
];

export const heroSlides = [
  {
    id: "h1",
    eyebrow: "New Season • 2026",
    title: "Elevate Your Beauty.",
    subtitle: "Premium makeup crafted to make every look unforgettable.",
    image: img("photo-1524504388940-b1c1722653e1", 1400),
  },
];

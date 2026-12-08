import type { IconName } from "../components/icons/SvgIcons";

export interface NavItem {
  label: string;
  subtitle?: string;
  href: string;
  external?: boolean;
}

export interface StatMetric {
  value: number;
  suffix: string;
  description: string;
  icon: IconName;
}

export interface BigPillItem {
  label: string;
  icon: IconName;
}

export interface GalleryItem {
  number: string;
  label: string;
  src: string;
  alt: string;
  layoutVariant: "dining" | "kitchen" | "foyer" | "bedroom" | "living" | "office" | "workspace" | "guestBedroom" | "bathroom";
}

export interface OverviewItem {
  value: string;
  title: string;
  description: string;
  icon: IconName;
}

export interface AmenityItem {
  title: string;
  icon: IconName;
  featured?: boolean;
}

export interface ReviewCategoryScore {
  score: string;
  label: string;
}

export interface ReviewItem {
  name: string;
  location: string;
  date: string;
  rating: string;
  comment: string;
  avatar: string;
  column: 1 | 2 | 3;
}

export interface FaqEntry {
  question: string;
  answer: string;
  image: string;
  imageAlt: string;
}

export interface MarqueePhoto {
  src: string;
  alt: string;
  ratio: "square" | "tall" | "portrait";
}

export interface InfoEntry {
  label: string;
  value: string;
}

export const SITE_INFO = {
  brand: "Cityscape",
  airbnbUrl: "https://www.airbnb.com/",
  mapsUrl: "https://maps.google.com/?q=215+Mercer+Street,+New+York,+USA",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=215%20Mercer%20Street%2C%20New%C2%A0York%2C%C2%A0USA&z=17&output=embed",
  address: "215 Mercer St, New York",
  fullAddress: "215 Mercer Street, New\u00a0York,\u00a0USA",
  phoneHref: "tel:+12125550148",
  phoneDisplay: "+1 (212) 555-0148",
  emailHref: "mailto:concierge@cityscape.nyc",
  emailDisplay: "concierge@cityscape.nyc",
  copyright: "© Cityscape, 2026",
} as const;

export const HERO_DATA = {
  locationPill: "215 Mercer St, New York",
  heading: "Urban Comfort in\u00a0New York City",
  guestAvatars: [
    { src: "/assets/lummi/hero-guest-1.jpg", alt: "" },
    { src: "/assets/lummi/hero-guest-2.jpg", alt: "" },
    { src: "/assets/lummi/hero-guest-3.jpg", alt: "" },
  ],
  socialProof: "Loved by 200+ happy guests",
  ctaLabel: "Reserve Now",
  image: {
    src: "/assets/lummi/hero-main.jpg",
    alt: "Bright modern living room with ivory sectional sofa, sage green accent wall, and framed art",
  },
  reputation: {
    replyRate: 100,
    replySuffix: "%",
    replyLabel: "Reply Rate",
    rating: 4.98,
    reviews: 137,
    reviewsLabel: "Reviews",
  },
} as const;

export const NAV_LINKS: NavItem[] = [
  { label: "About", subtitle: "Explore this home", href: "/#about" },
  { label: "Gallery", subtitle: "Take a look inside", href: "/#gallery" },
  { label: "Features", subtitle: "Made for comfort", href: "/#features" },
  { label: "Reviews", subtitle: "What guests say", href: "/#reviews" },
  { label: "Pricing", subtitle: "Rates per night", href: "/#pricing" },
  { label: "Location", subtitle: "Our NYC address", href: "/#location" },
];

export const NAV_CTA = {
  label: "Reserve Now",
  href: "https://www.airbnb.com/",
  image: "/assets/lummi/nav-cta.jpg",
  imageAlt: "Modern lounge dining area with green velvet armchairs and warm ambient globe lamps",
} as const;

export const INTRO_DATA = {
  caption: "Introduction",
  heading: "Mercer Street loft in the heart of New York",
  backgroundImage: {
    src: "/assets/lummi/intro-bg.jpg",
    alt: "Sunlit loft sitting room with arched bookcase, neutral sofa, and sculpted black armchair",
  },
  metrics: [
    {
      value: 200,
      suffix: "+",
      description: "Happy guests accommodated",
      icon: "SmileyWink",
    },
    {
      value: 26,
      suffix: "%",
      description: "Loyal repeat visitors hosted",
      icon: "Users",
    },
    {
      value: 24,
      suffix: "/7",
      description: "Professional guest\u00a0support",
      icon: "Wrench",
    },
  ] satisfies StatMetric[],
};

export const ABOUT_DATA = {
  host: {
    name: "Marcus Bennett",
    role: "Apartment Host",
    avatar: "/assets/lummi/host.jpg",
    phoneHref: SITE_INFO.phoneHref,
  },
  quote:
    "“Hi, I’m Marcus. My sunlit SoHo loft sits beside Washington Square Park, with galleries, cafes, and boutiques just a stroll away\u00a0– your stylish home in the city.”",
  row1Pills: [
    { label: "Great check-in", icon: "Key" },
    { label: "Responsive host", icon: "SealCheck" },
    { label: "Beautiful interior", icon: "Armchair" },
    { label: "Comfortable beds", icon: "Bed" },
  ] satisfies BigPillItem[],
  row2Pills: [
    { label: "Great location", icon: "MapPinSimpleLine" },
    { label: "Beautiful and walkable", icon: "Star1" },
    { label: "Stunning views", icon: "Eyes" },
    { label: "Scenic and peaceful", icon: "Image" },
  ] satisfies BigPillItem[],
};

export const GALLERY_DATA = {
  caption: "Gallery",
  heading: "Inside the Cozy NYC Apartment",
  ctaLabel: "Reserve Now",
  items: [
    {
      number: "01",
      label: "Dining Room",
      src: "/assets/lummi/gallery-dining.jpg",
      alt: "Minimalist apartment dining space with warm timber seating",
      layoutVariant: "dining",
    },
    {
      number: "02",
      label: "Kitchen",
      src: "/assets/lummi/gallery-kitchen.jpg",
      alt: "Modern luxury kitchen with sleek cabinetry and island seating",
      layoutVariant: "kitchen",
    },
    {
      number: "03",
      label: "Decorative Foyer",
      src: "/assets/lummi/gallery-foyer.jpg",
      alt: "Minimalist sunlit apartment corridor with architectural lines",
      layoutVariant: "foyer",
    },
    {
      number: "04",
      label: "Bedroom",
      src: "/assets/lummi/gallery-bedroom.jpg",
      alt: "Serene primary bedroom with tailored bedding and warm light",
      layoutVariant: "bedroom",
    },
    {
      number: "05",
      label: "Living Room",
      src: "/assets/lummi/gallery-living.jpg",
      alt: "Sunny modern living room with warm textiles and accent seating",
      layoutVariant: "living",
    },
    {
      number: "06",
      label: "Home Office",
      src: "/assets/lummi/gallery-office.jpg",
      alt: "Sophisticated home office with clean desk and ergonomic chair",
      layoutVariant: "office",
    },
    {
      number: "07",
      label: "Creative Workspace",
      src: "/assets/lummi/gallery-workspace.jpg",
      alt: "Architect-inspired creative studio desk with natural light",
      layoutVariant: "workspace",
    },
    {
      number: "08",
      label: "Guest Bedroom",
      src: "/assets/lummi/gallery-guest-bedroom.jpg",
      alt: "Cozy guest bedroom bathed in soft afternoon sunlight",
      layoutVariant: "guestBedroom",
    },
    {
      number: "09",
      label: "Bathroom",
      src: "/assets/lummi/gallery-bathroom.jpg",
      alt: "Modern black marble bathroom with sculpted stone basin",
      layoutVariant: "bathroom",
    },
  ] satisfies GalleryItem[],
};

export const FEATURES_DATA = {
  caption: "Features",
  heading: "Home Highlights",
  overviews: [
    {
      value: "2",
      title: "Bedrooms",
      description: "Master and a guest bedroom",
      icon: "Bed",
    },
    {
      value: "1",
      title: "Bathroom",
      description: "Large shared bathroom",
      icon: "Bathtub",
    },
    {
      value: "6",
      title: "Guests",
      description: "For up to 6 people",
      icon: "Users",
    },
  ] satisfies OverviewItem[],
  amenitiesCaption: "Amenities",
  leftColumnAmenities: [
    { title: "Fast Wi-Fi", icon: "WifiHigh" },
    { title: "Equipped Kitchen", icon: "Oven" },
    { title: "Washer & Dryer", icon: "WashingMachine" },
  ] satisfies AmenityItem[],
  featuredAmenity: {
    title: "Complete Essentials Kit",
    icon: "CoatHanger",
    featured: true,
  } satisfies AmenityItem,
  rightColumnAmenities: [
    { title: "Air Conditioning", icon: "Wind" },
    { title: "TV & Streaming", icon: "TelevisionSimple" },
    { title: "Safety Features", icon: "Siren" },
  ] satisfies AmenityItem[],
};

export const OFFER_DATA = {
  caption: "Special Offer",
  heading: "Book 30+ days ahead and enjoy 15% savings",
  ctaLabel: "Reserve Now",
  backgroundImage: {
    src: "/assets/lummi/offer-bg.jpg",
    alt: "Curved ivory sectional lounge, wooden coffee tables, and terracotta accent chairs inside a sunlit loft",
  },
};

export const REVIEWS_DATA = {
  caption: "Reviews",
  overallRating: 4.98,
  subtitle: "We’re proud to deliver a stay that\u00a0guests consistently love.",
  scores: [
    { score: "4.9", label: "Cleanliness" },
    { score: "5.0", label: "Accuracy" },
    { score: "5.0", label: "Check-in" },
    { score: "5.0", label: "Communication" },
  ] satisfies ReviewCategoryScore[],
  viewAllLabel: "View All",
  items: [
    {
      name: "Lucas V.",
      location: "Utrecht, Netherlands",
      date: "Aug 28, 2026",
      rating: "5.0",
      comment:
        "Felt like a true home away from home! The loft was spotless, thoughtfully designed, and steps from Washington Square Park. Marcus was super responsive\u00a0– I’d stay again in a heartbeat.",
      avatar: "/assets/lummi/rev-1.jpg",
      column: 1,
    },
    {
      name: "Hannah M.",
      location: "Munich, Germany",
      date: "Aug 13, 2026",
      rating: "5.0",
      comment:
        "Perfect spot for exploring vibrant SoHo! Washington Square Park is minutes away, the subway close, and the apartment felt bright and serene. Loved every detail.",
      avatar: "/assets/lummi/rev-2.jpg",
      column: 1,
    },
    {
      name: "Daniel R.",
      location: "Athens, Greece",
      date: "Jul 20, 2026",
      rating: "5.0",
      comment:
        "Architectural loft with everything I needed. Check-in on Mercer Street was effortless and communication was instant. Easily recommend to anyone visiting NYC.",
      avatar: "/assets/lummi/rev-3.jpg",
      column: 1,
    },
    {
      name: "Mateusz K.",
      location: "Krakow, Poland",
      date: "Jul 03, 2026",
      rating: "5.0",
      comment:
        "Unbeatable address on Mercer Street! Galleries and cafés are right outside, and the loft felt calm, bright, and welcoming. Truly a rare Lower Manhattan gem.",
      avatar: "/assets/lummi/rev-4.jpg",
      column: 2,
    },
    {
      name: "Chiara B.",
      location: "Milan, Italy",
      date: "Jun 08, 2026",
      rating: "5.0",
      comment:
        "Such a restful stay! High ceilings, quiet evenings above SoHo, and super smooth arrival. With instant host replies, the entire trip felt completely effortless.",
      avatar: "/assets/lummi/rev-5.jpg",
      column: 2,
    },
    {
      name: "Rafael D.",
      location: "Madrid, Spain",
      date: "May 17, 2026",
      rating: "5.0",
      comment:
        "Incredible stay! Sunlit, spotless, and wonderfully located. Even better in person than the photos suggest. Everything was prepared with care\u00a0– can’t wait to come back.",
      avatar: "/assets/lummi/rev-6.jpg",
      column: 2,
    },
    {
      name: "Clara H.",
      location: "Zurich, Switzerland",
      date: "Apr 10, 2026",
      rating: "5.0",
      comment:
        "Outstanding value for Lower Manhattan. Comfortable beds, warm minimalist interiors, and multiple subway lines steps away. Ideal choice for a creative city escape.",
      avatar: "/assets/lummi/rev-7.jpg",
      column: 3,
    },
    {
      name: "Tiago F.",
      location: "Lisbon, Portugal",
      date: "Mar 17, 2026",
      rating: "5.0",
      comment:
        "Five-star hospitality from start to finish. The apartment was spotless, communication was immediate, and it felt inviting the moment we walked through the door.",
      avatar: "/assets/lummi/rev-8.jpg",
      column: 3,
    },
    {
      name: "Aoife C.",
      location: "Galway, Ireland",
      date: "Feb 05, 2026",
      rating: "5.0",
      comment:
        "Wonderful stay in the heart of SoHo! Calm atmosphere, fast Wi-Fi for remote work, and an attentive host who made our entire New York trip stress-free.",
      avatar: "/assets/lummi/rev-9.jpg",
      column: 3,
    },
  ] satisfies ReviewItem[],
};

export const FAQ_DATA = {
  caption: "FAQ",
  heading: "Everything You Need to Know",
  ctaLabel: "Reserve Now",
  items: [
    {
      question: "How close to Washington Square Park?",
      answer:
        "Just a 3-minute walk\u00a0– ideal for morning coffee strolls or quiet evening relaxation.",
      image: "/assets/lummi/faq-park.jpg",
      imageAlt: "Sunlit city park trees and walking path",
    },
    {
      question: "Why this location is special?",
      answer:
        "It’s set on historic Mercer Street in SoHo, near galleries, boutiques, and cafés.",
      image: "/assets/lummi/faq-nyc.jpg",
      imageAlt: "Historic brick New York street bathed in afternoon light",
    },
    {
      question: "Do you allow small pets?",
      answer:
        "Yes\u00a0– small pets are welcome, so feel free to bring your furry companions along.",
      image: "/assets/lummi/faq-pet.jpg",
      imageAlt: "Friendly cream-colored dog portrait indoors",
    },
    {
      question: "What’s the cancellation policy?",
      answer:
        "Free cancellation within 48 hours of booking. Standard flexible Airbnb policy applies.",
      image: "/assets/lummi/faq-policy.jpg",
      imageAlt: "Warm coffee break setup in a sunlit dining corner",
    },
  ] satisfies FaqEntry[],
};

export const PRICING_DATA = {
  caption: "Pricing",
  price: 290,
  prefix: "$",
  suffix: "/night",
  note: "Absolutely no hidden charges. All\u00a0extra costs already included.",
  ctaLabel: "Reserve Now",
  photos: [
    {
      src: "/assets/lummi/ticker-1.jpg",
      alt: "Mid-century modern reading corner with warm timber tones",
      ratio: "square",
    },
    {
      src: "/assets/lummi/ticker-2.jpg",
      alt: "Minimalist apartment interior with curated wall art focal point",
      ratio: "tall",
    },
    {
      src: "/assets/lummi/ticker-3.jpg",
      alt: "Serene dining setting with sculptural lighting and natural wood",
      ratio: "portrait",
    },
    {
      src: "/assets/lummi/ticker-4.jpg",
      alt: "Sunlit modern living space with natural stone and linen textures",
      ratio: "square",
    },
    {
      src: "/assets/lummi/ticker-5.jpg",
      alt: "Contemporary earth-toned bedroom sanctuary inside the SoHo loft",
      ratio: "portrait",
    },
  ] satisfies MarqueePhoto[],
};

export const LOCATION_DATA = {
  caption: "Location",
  heading: "Where You’ll Stay",
  infoBlocks: [
    { label: "Neighborhood:", value: "SoHo, Lower Manhattan" },
    { label: "Address:", value: "215 Mercer Street, New\u00a0York,\u00a0USA" },
    { label: "Floor:", value: "12th Floor With\u00a0Elevator" },
  ] satisfies InfoEntry[],
};

export const FOOTER_DATA = {
  menuLinks: [
    { label: "Introduction", href: "/#introduction" },
    { label: "About", href: "/#about" },
    { label: "Gallery", href: "/#gallery" },
    { label: "Features", href: "/#features" },
    { label: "Reviews", href: "/#reviews" },
    { label: "Pricing", href: "/#pricing" },
    { label: "Location", href: "/#location" },
  ] satisfies NavItem[],
  exploreLinks: [
    {
      label: "Airbnb Listing",
      href: SITE_INFO.airbnbUrl,
      external: true,
    },
    {
      label: "Google Maps",
      href: SITE_INFO.mapsUrl,
      external: true,
    },
  ] satisfies NavItem[],
  contactLinks: [
    { label: SITE_INFO.emailDisplay, href: SITE_INFO.emailHref },
    { label: SITE_INFO.phoneDisplay, href: SITE_INFO.phoneHref },
  ] satisfies NavItem[],
  bigLogoSvg: "/assets/eMyNWQz0csxmJfVRMeBA3qdbTGY-5cb48c30.svg",
  bigLogoBgImage: {
    src: "/assets/lummi/footer-bg.jpg",
    alt: "Sunlit loft interior with sheer curtains, indoor greenery, and colorful seating",
  },
};

export const NOT_FOUND_DATA = {
  title: "Not Found",
  description: "Sorry, we can’t find that page.",
  ctaLabel: "Go to Home",
};

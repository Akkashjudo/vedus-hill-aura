export type GalleryImage = {
  src: string;
  alt: string;
  category: "Exterior" | "Living" | "Bedroom" | "Kitchen" | "Bathroom" | "Detail";
};

export const galleryImages: GalleryImage[] = [
  {
    src: "/images/villa-exterior-night-glass-facade-kodaikanal.jpg",
    alt: "Vedu's Hill Aura luxury villa in Kodaikanal lit up at night, glass facade",
    category: "Exterior",
  },
  {
    src: "/images/villa-exterior-day-facade-kodaikanal.jpg",
    alt: "Front facade of Vedu's Hill Aura 3BHK villa near Kodaikanal Lake in daylight",
    category: "Exterior",
  },
  {
    src: "/images/villa-glass-terrace-lounge-kodaikanal.jpg",
    alt: "Glass-enclosed terrace lounge seating at the Kodaikanal villa with string lights",
    category: "Living",
  },
  {
    src: "/images/villa-glass-atrium-staircase-kodaikanal.jpg",
    alt: "Glass atrium staircase inside the luxury villa in Kodaikanal",
    category: "Living",
  },
  {
    src: "/images/villa-living-room-wooden-flooring-kodaikanal.jpg",
    alt: "Living room with warm wooden flooring and sofa at Vedu's Hill Aura",
    category: "Living",
  },
  {
    src: "/images/villa-living-room-grey-sofa-tv-kodaikanal.jpg",
    alt: "Living room lounge with grey sofa and television at the Kodaikanal holiday villa",
    category: "Living",
  },
  {
    src: "/images/villa-bedroom-luxury-linen-kodaikanal.jpg",
    alt: "Master bedroom with premium black linen and folded towel art in the Kodaikanal villa",
    category: "Bedroom",
  },
  {
    src: "/images/villa-bedroom-king-bed-kodaikanal.jpg",
    alt: "King-size bedroom with wooden headboard and reading lights at Vedu's Hill Aura",
    category: "Bedroom",
  },
  {
    src: "/images/villa-bedroom-sage-wardrobe-kodaikanal.jpg",
    alt: "Bedroom with sage-green wardrobe and warm bedding in the 3BHK villa Kodaikanal",
    category: "Bedroom",
  },
  {
    src: "/images/villa-bedroom-glass-door-view-kodaikanal.jpg",
    alt: "Bedroom sliding glass door opening to the private balcony at the villa",
    category: "Bedroom",
  },
  {
    src: "/images/villa-fully-equipped-kitchen-kodaikanal.jpg",
    alt: "Fully equipped modern kitchen at Vedu's Hill Aura holiday home in Kodaikanal",
    category: "Kitchen",
  },
  {
    src: "/images/villa-bathroom-hot-water-kodaikanal.jpg",
    alt: "Clean modern bathroom with hot water shower at the Kodaikanal villa",
    category: "Bathroom",
  },
  {
    src: "/images/villa-bedroom-wall-art-kodaikanal.jpg",
    alt: "Coastal-inspired wall art detail above the bed at Vedu's Hill Aura",
    category: "Detail",
  },
  {
    src: "/images/villa-interior-gallery-decor-kodaikanal.jpg",
    alt: "Curated gallery wall decor inside the luxury villa in Kodaikanal",
    category: "Detail",
  },
  {
    src: "/images/villa-room-amenities-nightstand-kodaikanal.jpg",
    alt: "In-room amenities including kettle and water bottle on the bedside table",
    category: "Detail",
  },
];

export type Amenity = {
  title: string;
  description: string;
  icon: "wifi" | "bed" | "kitchen" | "water" | "parking" | "nature" | "family" | "group" | "lake";
};

export const amenities: Amenity[] = [
  { title: "High-Speed Wi-Fi", description: "Stay connected throughout the villa, from the lounge to every bedroom.", icon: "wifi" },
  { title: "Comfortable Beds", description: "Premium mattresses and linen across all three bedrooms for genuine rest.", icon: "bed" },
  { title: "Fully Equipped Kitchen", description: "Cook a family meal with a complete kitchen — hob, cookware, and storage.", icon: "kitchen" },
  { title: "Round-the-Clock Hot Water", description: "Reliable hot showers on every floor, any hour of the Kodaikanal chill.", icon: "water" },
  { title: "Free Private Parking", description: "Secure, gated parking right on the property — no street searching.", icon: "parking" },
  { title: "Peaceful Natural Surroundings", description: "Pine-scented air and hillside quiet, away from the tourist crowds.", icon: "nature" },
  { title: "Family Friendly", description: "Spacious living areas designed for multi-generational family trips.", icon: "family" },
  { title: "Group Friendly", description: "Three bedrooms and open living space built for friends travelling together.", icon: "group" },
  { title: "500m from Kodaikanal Lake", description: "Walk to the lake, boat house, and promenade in under ten minutes.", icon: "lake" },
];

export type NearbyPlace = {
  name: string;
  distance: string;
  description: string;
};

export const nearbyAttractions: NearbyPlace[] = [
  { name: "Kodaikanal Lake", distance: "500 m", description: "The star-shaped lake, boating, and lakeside promenade — walkable from the villa." },
  { name: "Bear Shola Falls", distance: "~1 km", description: "A quiet forest waterfall tucked into the hillside, right off Bear Shola Road." },
  { name: "Coaker's Walk", distance: "~1.5 km", description: "A scenic cliffside walking path with panoramic valley views." },
  { name: "Bryant Park", distance: "~1.2 km", description: "Manicured botanical gardens beside the lake, ideal for a relaxed morning." },
  { name: "Pillar Rocks", distance: "~7 km", description: "Iconic granite rock formations rising through the mist — a Kodaikanal must-see." },
  { name: "Kodaikanal Golf Club", distance: "~1 km", description: "One of India's oldest hill golf courses, a short stroll from the villa." },
];

export type Testimonial = {
  name: string;
  origin: string;
  quote: string;
  stayType: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Aishwarya R.",
    origin: "Chennai",
    stayType: "Family trip, 8 guests",
    quote:
      "Three generations under one roof and everyone had space to breathe. The glass lounge with the lights on at night was where we ended up every evening — nobody wanted to leave for dinner.",
  },
  {
    name: "Karthik & friends",
    origin: "Bengaluru",
    stayType: "Friends' getaway, 10 guests",
    quote:
      "Booked direct on WhatsApp, got a call back in minutes, and the villa matched the photos exactly. Walking distance to the lake meant we skipped the auto rides entirely.",
  },
  {
    name: "Meera P.",
    origin: "Coimbatore",
    stayType: "Couple's weekend",
    quote:
      "Quiet, private, and the kind of cold-weather comfort you actually want in Kodaikanal — hot water on demand and a kitchen we used more than we expected to.",
  },
];

export type FaqItem = {
  question: string;
  answer: string;
};

export const faqItems: FaqItem[] = [
  {
    question: "How far is Vedu's Hill Aura from Kodaikanal Lake?",
    answer:
      "The villa sits on Bear Shola Road, just 500 metres from Kodaikanal Lake — a comfortable 8–10 minute walk to the boat house and promenade.",
  },
  {
    question: "How many guests can stay at the villa?",
    answer:
      "The 3BHK villa comfortably accommodates 6 adults, with a maximum occupancy of 10 adults. Every additional guest beyond 6 is charged ₹1,000 per person per night.",
  },
  {
    question: "What is the price for one night?",
    answer:
      "The introductory direct-booking rate is ₹6,999 for a one-night stay for up to 6 adults. Book directly by WhatsApp or phone for the best price — no OTA markup.",
  },
  {
    question: "What are the check-in and check-out timings?",
    answer:
      "Standard check-in is from 12:00 PM and check-out is by 10:00 AM. Message us on WhatsApp if you need an early check-in or late check-out — we'll do our best to accommodate your travel plan.",
  },
  {
    question: "Is the villa suitable for large groups and friends' trips?",
    answer:
      "Yes. With three bedrooms, an open living area, and a private glass-enclosed terrace, the villa was designed for groups of friends and multi-family trips of up to 10 adults.",
  },
  {
    question: "Is parking available at the property?",
    answer:
      "Yes, free private parking is available within the gated property, so you don't need to search for street parking in Kodaikanal town.",
  },
  {
    question: "Does the villa have a kitchen for cooking?",
    answer:
      "Yes, Vedu's Hill Aura has a fully equipped kitchen with a hob, cookware, and storage, so you can prepare home-style meals during your stay.",
  },
  {
    question: "How do I book directly and avoid OTA fees?",
    answer:
      "Simply message us on WhatsApp or call +91 95000 55451. Direct bookings get our best price guarantee, with no third-party commission added to your bill.",
  },
];

export type ProcessStep = {
  step: string;
  title: string;
  description: string;
};

export const bookingProcess: ProcessStep[] = [
  { step: "01", title: "Check Availability", description: "Send us your dates on WhatsApp or call directly — we reply within minutes." },
  { step: "02", title: "Confirm Your Stay", description: "We share the final quote and confirm your booking with a simple advance payment." },
  { step: "03", title: "Get Directions", description: "Receive the exact location pin and check-in instructions ahead of your arrival." },
  { step: "04", title: "Arrive & Unwind", description: "Walk into a villa that's ready for you — keys, comfort, and Kodaikanal's calm." },
];

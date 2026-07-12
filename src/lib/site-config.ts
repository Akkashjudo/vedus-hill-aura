// Central source of truth for NAP, pricing, and business facts.
// Keep this consistent with the Google Business Profile listing (see SEO-STRATEGY.md).

export const siteConfig = {
  businessName: "Vedu's Hill Aura",
  tagline: "A Luxury 3BHK Villa Above Kodaikanal Lake",
  legalName: "Vedu's Hill Aura",
  domain: "https://vedushillaura.com", // TODO: replace with the live domain once purchased
  description:
    "Vedu's Hill Aura is a premium 3BHK holiday villa in Kodaikanal, 500 metres from Kodaikanal Lake on Bear Shola Road. Private, fully furnished, and built for families and groups seeking a peaceful mountain stay with direct-booking savings.",
  shortDescription:
    "Premium 3BHK villa, 500m from Kodaikanal Lake. Sleeps 6–10. From ₹6,999/night.",

  contact: {
    phone: "+919500055451",
    phoneDisplay: "+91 95000 55451",
    whatsapp: "919500055451",
    whatsappDisplay: "+91 95000 55451",
    email: "stay@vedushillaura.com", // TODO: replace with a monitored inbox
  },

  address: {
    streetAddress: "3/9 (51), Bear Shola Road",
    addressLocality: "Kodaikanal",
    addressRegion: "Tamil Nadu",
    postalCode: "624101",
    addressCountry: "IN",
    full: "3/9 (51), Bear Shola Road, Kodaikanal, Tamil Nadu 624101, India",
    landmark: "500 metres from Kodaikanal Lake",
  },

  // Approximate coordinates for Bear Shola Road / Kodaikanal Lake vicinity.
  // TODO: pin the exact rooftop coordinates from Google Business Profile.
  geo: {
    latitude: 10.2334,
    longitude: 77.4931,
  },

  googleMaps: {
    shareLink: "https://maps.app.goo.gl/5MWmDG6bmAcLYThB6?g_st=ic",
    // Embed uses a plain query embed (no API key required).
    embedSrc:
      "https://www.google.com/maps?q=Vedu%27s+Hill+Aura,+3%2F9+(51)+Bear+Shola+Road,+Kodaikanal,+Tamil+Nadu&output=embed",
    directionsLink:
      "https://www.google.com/maps/dir/?api=1&destination=Vedu%27s+Hill+Aura+Bear+Shola+Road+Kodaikanal",
  },

  social: {
    instagram: "https://www.instagram.com/vedushillaura",
  },

  hours: {
    checkIn: "12:00",
    checkOut: "10:00",
    reception: "24 hours (self check-in support via WhatsApp)",
  },

  pricing: {
    currency: "INR",
    oneNight: 6999,
    extraAdult: 1000,
    baseOccupancy: 6,
    maxOccupancy: 10,
  },

  images: {
    hero: "/images/villa-exterior-night-glass-facade-kodaikanal.jpg",
    ogImage: "/images/villa-exterior-night-glass-facade-kodaikanal.jpg",
  },
} as const;

export const whatsappHref = (message: string) =>
  `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(message)}`;

export const callHref = `tel:${siteConfig.contact.phone}`;

export const defaultWhatsappMessage =
  "Hi, I would like to check availability at Vedu's Hill Aura. Please share the available dates and booking details.";

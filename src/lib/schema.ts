import { siteConfig } from "./site-config";
import { amenities, faqItems, galleryImages } from "./content";

const absoluteUrl = (path: string) => `${siteConfig.domain}${path}`;

export function buildLodgingBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["LodgingBusiness", "VacationRental", "LocalBusiness"],
    "@id": `${siteConfig.domain}/#lodging`,
    name: siteConfig.businessName,
    description: siteConfig.description,
    url: siteConfig.domain,
    telephone: siteConfig.contact.phone,
    email: siteConfig.contact.email,
    image: galleryImages.slice(0, 8).map((img) => absoluteUrl(img.src)),
    logo: absoluteUrl("/images/vedus-hill-aura-logo.jpg"),
    priceRange: `₹${siteConfig.pricing.oneNight.toLocaleString("en-IN")} per night`,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.streetAddress,
      addressLocality: siteConfig.address.addressLocality,
      addressRegion: siteConfig.address.addressRegion,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
    hasMap: siteConfig.googleMaps.shareLink,
    checkinTime: siteConfig.hours.checkIn,
    checkoutTime: siteConfig.hours.checkOut,
    petsAllowed: false,
    numberOfRooms: 3,
    occupancy: {
      "@type": "QuantitativeValue",
      minValue: 1,
      maxValue: siteConfig.pricing.maxOccupancy,
    },
    amenityFeature: amenities.map((a) => ({
      "@type": "LocationFeatureSpecification",
      name: a.title,
      value: true,
    })),
    sameAs: [siteConfig.social.instagram, siteConfig.googleMaps.shareLink],
    makesOffer: {
      "@type": "Offer",
      name: "One Night Stay — 3BHK Villa",
      price: siteConfig.pricing.oneNight,
      priceCurrency: siteConfig.pricing.currency,
      availability: "https://schema.org/InStock",
      url: siteConfig.domain,
    },
  };
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteConfig.domain}/#organization`,
    name: siteConfig.businessName,
    url: siteConfig.domain,
    logo: absoluteUrl("/images/vedus-hill-aura-logo.jpg"),
    image: absoluteUrl(siteConfig.images.ogImage),
    sameAs: [siteConfig.social.instagram],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteConfig.contact.phone,
      contactType: "reservations",
      areaServed: "IN",
      availableLanguage: ["en", "ta"],
    },
  };
}

export function buildFaqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildBreadcrumbSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteConfig.domain,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Luxury Villa in Kodaikanal",
        item: siteConfig.domain,
      },
    ],
  };
}

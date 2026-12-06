import { BUSINESS } from "./business";

export function buildStructuredData(
  siteOrigin: string,
  pathname: string,
  title: string,
  description: string
) {
  const canonical = `${siteOrigin}${pathname}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Restaurant",
        "@id": `${siteOrigin}/#restaurant`,
        name: BUSINESS.name,
        description,
        url: siteOrigin,
        image: `${siteOrigin}/og-image.jpg`,
        servesCuisine: ["Mexican", "Honduran", "Latin American"],
        priceRange: BUSINESS.priceRange,
        telephone: BUSINESS.phoneE164,
        acceptsReservations: false,
        paymentAccepted: "Cash, Credit Card, Debit Card",
        address: {
          "@type": "PostalAddress",
          streetAddress: BUSINESS.street,
          addressLocality: BUSINESS.city,
          addressRegion: BUSINESS.state,
          postalCode: BUSINESS.zip,
          addressCountry: "US",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: BUSINESS.lat,
          longitude: BUSINESS.lng,
        },
        hasMap: BUSINESS.mapsUrl,
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "09:00",
            closes: "21:00",
          },
        ],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: BUSINESS.rating,
          reviewCount: String(BUSINESS.reviewCount),
        },
        amenityFeature: [
          { "@type": "LocationFeatureSpecification", name: "Wheelchair accessible entrance", value: true },
          { "@type": "LocationFeatureSpecification", name: "Wheelchair accessible parking lot", value: true },
          { "@type": "LocationFeatureSpecification", name: "Wheelchair accessible seating", value: true },
          { "@type": "LocationFeatureSpecification", name: "Free parking lot", value: true },
          { "@type": "LocationFeatureSpecification", name: "Outdoor picnic seating", value: true },
          { "@type": "LocationFeatureSpecification", name: "Takeout", value: true },
          { "@type": "LocationFeatureSpecification", name: "Delivery", value: true },
          { "@type": "LocationFeatureSpecification", name: "Good for kids", value: true },
        ],
        hasMenu: `${siteOrigin}/#menu`,
      },
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: title,
        description,
        inLanguage: ["en", "es"],
        about: { "@id": `${siteOrigin}/#restaurant` },
      },
    ],
  };
}

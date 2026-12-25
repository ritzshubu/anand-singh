import { contact } from "./contact";
import { services } from "./services";

export const site = {
  name: "Anand Speech Therapy Services",
  practitioner: "Anand Vijay Singh",
  title: "Speech Therapist in Patna | Anand Vijay Singh",
  description:
    "Anand Vijay Singh offers home-based speech therapy in Patna and online speech and language therapy for children, with 9 years of professional experience.",
} as const;

const publicUrl = process.env.SITE_URL?.trim();

export const siteUrl = publicUrl ? new URL(publicUrl).origin : undefined;

export const practiceSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  ...(siteUrl ? { url: siteUrl, "@id": `${siteUrl}/#practice` } : {}),
  name: site.name,
  description: site.description,
  telephone: [contact.phone, contact.alternatePhone],
  email: contact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: contact.street,
    addressLocality: contact.locality,
    addressRegion: contact.region,
    postalCode: contact.postalCode,
    addressCountry: contact.country,
  },
  employee: {
    "@type": "Person",
    name: site.practitioner,
    jobTitle: "Speech Therapist",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Speech and language therapy",
    itemListElement: services.map(({ name, description }) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name, description },
    })),
  },
};

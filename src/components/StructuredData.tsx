import { contact, founders } from "@/data/site";
import { siteUrl } from "@/lib/site-url";

/**
 * Tells search engines who we are (an NGO, its founders, where it works),
 * so results can show the name, logo and Instagram link properly.
 */
export default function StructuredData() {
  const org = `${siteUrl}/#organization`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "NGO",
        "@id": org,
        name: "Seerat Parashakti Foundation",
        url: siteUrl,
        logo: `${siteUrl}/icon-512.png`,
        image: `${siteUrl}/opengraph-image.jpg`,
        slogan: "For Rights, For Justice, For Change",
        description:
          "An NGO empowering women and children through free legal aid, awareness campaigns, and community outreach.",
        foundingDate: "2025",
        email: contact.email,
        telephone: contact.phones.map((ph) => ph.tel),
        address: contact.offices.map((o) => ({
          "@type": "PostalAddress",
          streetAddress: o.street,
          addressLocality: o.city,
          postalCode: o.postalCode,
          addressRegion: "Haryana",
          addressCountry: "IN",
        })),
        areaServed: { "@type": "State", name: "Haryana" },
        knowsAbout: [
          "Free legal aid",
          "Women's rights",
          "Child rights",
          "Legal awareness",
        ],
        founder: founders.map((f) => ({
          "@type": "Person",
          name: f.name.replace(/^Adv\.\s*/, ""),
          honorificPrefix: "Adv.",
          jobTitle: f.role,
          sameAs: [f.instagram],
        })),
        sameAs: [contact.instagram, contact.linkedin, contact.googleProfile],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "Seerat Parashakti Foundation",
        inLanguage: "en-IN",
        publisher: { "@id": org },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

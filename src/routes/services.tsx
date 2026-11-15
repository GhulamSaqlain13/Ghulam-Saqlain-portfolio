import Navbar from "@/components/Navbar";
import Services from "@/components/sections/Services";
import ServicesFAQ from "@/components/sections/ServicesFAQ";
import Footer from "@/components/sections/Footer";
import { JsonLd } from "@/components/JsonLd";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://ghulamsaklain.dev";

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
    { "@type": "ListItem", position: 2, name: "Services", item: `${BASE_URL}/services` },
  ],
};

const servicesSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Web Development",
  provider: {
    "@type": "Person",
    name: "Ghulam Saqlain",
    url: BASE_URL,
  },
  areaServed: "Worldwide",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Web Development Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Business Websites",
          description:
            "Professional business and portfolio websites with responsive layouts and clear design.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Web Applications",
          description:
            "Full stack web applications with React, Next.js, Node.js, and database integration.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "E-Commerce Development",
          description:
            "Shopify storefronts with product collections and mobile shopping experiences.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "MVP Development",
          description: "Minimum viable product development to launch your idea quickly.",
        },
      },
    ],
  },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={servicesSchema} />
      <main id="main-content" tabIndex={-1} className="min-h-screen bg-background">
        <div className="page-banner">
          <Navbar />
        </div>
        <Services standalone />
        <ServicesFAQ />
        <Footer />
      </main>
    </>
  );
}

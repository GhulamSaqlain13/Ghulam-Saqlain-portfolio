import Hero from "@/components/Hero";
import SignalStrip from "@/components/sections/SignalStrip";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import Work from "@/components/sections/Work";
import FeaturedCaseStudies from "@/components/sections/FeaturedCaseStudies";
import About from "@/components/sections/About";
import Tech from "@/components/sections/Tech";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/sections/Footer";
import FAQ from "@/components/sections/FAQ";
import { getFAQSchema } from "@/data/faq-data";
import { JsonLd } from "@/components/JsonLd";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://ghulamsaklain.dev";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ghulam Saqlain",
  url: BASE_URL,
  jobTitle: "Full Stack Developer",
  description:
    "Full stack developer specializing in React, Next.js, and Node.js web applications for businesses worldwide.",
  sameAs: ["https://github.com/GhulamSaqlain13"],
  knowsAbout: [
    "Web Development",
    "React",
    "Next.js",
    "Node.js",
    "TypeScript",
    "MongoDB",
    "PostgreSQL",
    "Shopify",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Ghulam Saqlain",
  url: BASE_URL,
  description:
    "Portfolio of Ghulam Saqlain, a full stack developer building websites and web applications.",
  author: {
    "@type": "Person",
    name: "Ghulam Saqlain",
  },
};

const faqSchema = getFAQSchema();

export default function HomePage() {
  return (
    <main id="main-content" tabIndex={-1} className="home-page">
      <JsonLd data={personSchema} />
      <JsonLd data={websiteSchema} />
      <JsonLd data={faqSchema} />
      <Hero />
      <SignalStrip />
      <Services />
      <Work limit={4} />
      <FeaturedCaseStudies />
      <About />
      <Process />
      <Tech />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}

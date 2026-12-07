import Navbar from "@/components/Navbar";
import Work from "@/components/sections/Work";
import Footer from "@/components/sections/Footer";
import { JsonLd } from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

const BASE_URL = SITE_URL;

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
    { "@type": "ListItem", position: 2, name: "Portfolio", item: `${BASE_URL}/work` },
  ],
};

export default function WorkPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <main id="main-content" tabIndex={-1} className="min-h-screen bg-background">
        <div className="page-banner">
          <Navbar />
        </div>
        <Work standalone />
        <Footer />
      </main>
    </>
  );
}

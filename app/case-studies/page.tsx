import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import Reveal from "@/components/Reveal";
import { getCaseStudies, getServices, getIndustries } from "@/data/case-studies";
import { coverImageProps } from "@/lib/images";
import CaseStudyFilters from "./CaseStudyFilters";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Case Studies | Ghulam Saqlain – Web Development Projects",
  description:
    "Explore detailed case studies of web development projects: problem-solving approaches, technical solutions, and measurable results.",
  openGraph: {
    title: "Case Studies | Ghulam Saqlain",
    description:
      "Explore detailed case studies of web development projects: problem-solving approaches, technical solutions, and measurable results.",
    type: "website",
    url: "/case-studies",
  },
  alternates: {
    canonical: "/case-studies",
  },
};

// JSON-LD structured data
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Case Studies",
  description: "Detailed case studies of web development projects by Ghulam Saqlain",
  url: `${SITE_URL}/case-studies`,
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Case Studies",
        item: `${SITE_URL}/case-studies`,
      },
    ],
  },
};

export default function CaseStudiesPage() {
  const caseStudies = getCaseStudies();
  const services = getServices();
  const industries = getIndustries();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main id="main-content" tabIndex={-1} className="case-studies-page">
        <div className="page-banner">
          <Navbar />
        </div>
        {/* Hero section */}
        <section className="case-studies-hero">
          <div className="case-studies-hero__inner">
            <Reveal>
              <p className="label-xs">Case Studies</p>
              <h1>
                Problems solved<span>.</span>
                <br />
                Results delivered<span>.</span>
              </h1>
            </Reveal>
            <Reveal delay={80}>
              <p className="case-studies-hero__intro">
                Each project tells a story of understanding challenges, making strategic decisions,
                and building solutions that deliver real outcomes for businesses.
              </p>
            </Reveal>
            <Reveal delay={120}>
              <CaseStudyFilters services={services} industries={industries} />
            </Reveal>
          </div>
        </section>

        {/* Case study cards grid */}
        <section className="case-studies-grid" aria-label="Case studies">
          {caseStudies.map((study, index) => (
            <Reveal key={study.slug} delay={(index % 3) * 60}>
              <Link href={`/case-studies/${study.slug}`} className="case-study-card">
                <div className="case-study-card__image">
                  <img
                    src={study.coverImage}
                    {...coverImageProps(study.coverImage)}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    alt={study.coverImageAlt}
                    loading={index < 3 ? "eager" : "lazy"}
                    decoding="async"
                    className="case-study-card__thumbnail"
                  />
                </div>
                <div className="case-study-card__content">
                  <div className="case-study-card__tags">
                    <span className="case-study-card__tag">{study.industry}</span>
                    {study.services.slice(0, 1).map((service) => (
                      <span key={service} className="case-study-card__tag">
                        {service}
                      </span>
                    ))}
                  </div>
                  <h3>{study.title}</h3>
                  <p className="case-study-card__outcome">{study.outcome}</p>
                  <span className="case-study-card__link">
                    View case study
                    <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </section>

        <Footer />
      </main>
    </>
  );
}

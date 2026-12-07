import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import Navbar, { PillButton } from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import Reveal from "@/components/Reveal";
import { getCaseStudyBySlug, getCaseStudies, getAdjacentStudies } from "@/data/case-studies";
import { coverImageProps, coverShareImage } from "@/lib/images";
import { SITE_URL } from "@/lib/site";

type PageProps = {
  params: Promise<{ slug: string }>;
};

// Generate static paths for all case studies
export async function generateStaticParams() {
  const studies = getCaseStudies();
  return studies.map((study) => ({ slug: study.slug }));
}

// Generate metadata for each case study
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    return { title: "Case Study Not Found" };
  }

  return {
    title: study.seoTitle,
    description: study.seoDescription,
    keywords: [study.primaryKeyword, ...study.secondaryKeywords].join(", "),
    openGraph: {
      title: study.seoTitle,
      description: study.seoDescription,
      type: "article",
      url: `/case-studies/${study.slug}`,
      images: [
        {
          url: coverShareImage(study.coverImage),
          alt: study.coverImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: study.seoTitle,
      description: study.seoDescription,
      images: [coverShareImage(study.coverImage)],
    },
    alternates: {
      canonical: `/case-studies/${study.slug}`,
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    notFound();
  }

  const { prev, next } = getAdjacentStudies(slug);

  // JSON-LD structured data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: study.title,
    description: study.seoDescription,
    image: coverShareImage(study.coverImage),
    author: {
      "@type": "Person",
      name: "Ghulam Saqlain",
    },
    publisher: {
      "@type": "Person",
      name: "Ghulam Saqlain",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/case-studies/${study.slug}`,
    },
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
        {
          "@type": "ListItem",
          position: 3,
          name: study.title,
          item: `${SITE_URL}/case-studies/${study.slug}`,
        },
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main id="main-content" tabIndex={-1} className="case-study-detail">
        <div className="page-banner">
          <Navbar />
        </div>
        {/* Hero section */}
        <section className="case-study-hero">
          <div className="case-study-hero__inner">
            <Reveal>
              <nav className="case-study-hero__breadcrumb" aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <span aria-hidden="true">/</span>
                <Link href="/case-studies">Case Studies</Link>
                <span aria-hidden="true">/</span>
                <span aria-current="page">{study.title}</span>
              </nav>
            </Reveal>

            <Reveal delay={60}>
              <h1>{study.title}</h1>
              <p className="case-study-hero__outcome">{study.outcome}</p>
            </Reveal>

            <Reveal delay={100}>
              <dl className="case-study-hero__meta">
                <div className="case-study-meta-item">
                  <dt>Client</dt>
                  <dd>{study.client}</dd>
                </div>
                <div className="case-study-meta-item">
                  <dt>My Role</dt>
                  <dd>
                    {study.role}
                    {study.company && ` at ${study.company}`}
                  </dd>
                </div>
                <div className="case-study-meta-item">
                  <dt>Industry</dt>
                  <dd>{study.industry}</dd>
                </div>
                <div className="case-study-meta-item">
                  <dt>Services</dt>
                  <dd>{study.services.join(", ")}</dd>
                </div>
                <div className="case-study-meta-item">
                  <dt>Timeline</dt>
                  <dd>{study.timeline}</dd>
                </div>
                <div className="case-study-meta-item">
                  <dt>Tech Stack</dt>
                  <dd>{study.techStack.join(", ")}</dd>
                </div>
              </dl>
            </Reveal>

            {study.liveUrl && (
              <Reveal delay={140}>
                <div className="case-study-hero__cta">
                  <a
                    href={study.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pill-btn pill-btn--green"
                  >
                    <span>View live project</span>
                    <span className="pill-btn__icon" aria-hidden="true">
                      <ExternalLink className="h-3.5 w-3.5" />
                    </span>
                  </a>
                </div>
              </Reveal>
            )}
          </div>

          {/* Cover image */}
          <Reveal delay={180} className="case-study-hero__cover">
            <img
              src={study.coverImage}
              {...coverImageProps(study.coverImage)}
              sizes="(min-width: 1440px) 1360px, 100vw"
              fetchPriority="high"
              alt={study.coverImageAlt}
              className="case-study-hero__image"
            />
          </Reveal>
        </section>

        {/* The Problem */}
        <section className="case-study-section">
          <div className="case-study-section__inner">
            <Reveal>
              <h2>The Problem</h2>
              <p>{study.problem}</p>
            </Reveal>
          </div>
        </section>

        {/* Our Approach */}
        <section className="case-study-section">
          <div className="case-study-section__inner">
            <Reveal>
              <h2>Our Approach</h2>
              <p>{study.approach}</p>
            </Reveal>
          </div>
        </section>

        {/* The Solution */}
        <section className="case-study-section">
          <div className="case-study-section__inner">
            <Reveal>
              <h2>The Solution</h2>
              <p>{study.solution}</p>
            </Reveal>

            {/* Key features */}
            <div className="case-study-features">
              {study.features.map((feature, index) => (
                <Reveal key={feature.title} delay={index * 60}>
                  <div className="case-study-feature">
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Screenshots if available */}
            {study.screenshots && study.screenshots.length > 0 && (
              <Reveal delay={180}>
                <div className="case-study-screenshots">
                  {study.screenshots.map((src, index) => (
                    <img
                      key={src}
                      src={src}
                      alt={`${study.title} screenshot ${index + 1}`}
                      loading="lazy"
                      width={600}
                      height={400}
                    />
                  ))}
                </div>
              </Reveal>
            )}
          </div>
        </section>

        {/* The Results */}
        <section className="case-study-section">
          <div className="case-study-section__inner">
            <Reveal>
              <h2>The Results</h2>
            </Reveal>

            <div className="case-study-results">
              {study.results.map((stat, index) => (
                <Reveal key={stat.label} delay={index * 60}>
                  <div className="case-study-stat">
                    <div className="case-study-stat__value">{stat.value}</div>
                    <div className="case-study-stat__label">{stat.label}</div>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Testimonial if available */}
            {study.testimonial && (
              <Reveal delay={180}>
                <blockquote className="case-study-testimonial">
                  <p className="case-study-testimonial__quote">"{study.testimonial.quote}"</p>
                  <footer className="case-study-testimonial__author">
                    <strong>{study.testimonial.author}</strong>
                    <span>
                      {study.testimonial.role}, {study.testimonial.company}
                    </span>
                  </footer>
                </blockquote>
              </Reveal>
            )}
          </div>
        </section>

        {/* Navigation to other case studies */}
        <section className="case-study-section">
          <div className="case-study-section__inner">
            <nav className="case-study-nav" aria-label="More case studies">
              {prev && (
                <Link href={`/case-studies/${prev.slug}`} className="case-study-nav__link">
                  <span className="case-study-nav__label">
                    <ArrowLeft size={12} style={{ display: "inline", marginRight: 4 }} />
                    Previous
                  </span>
                  <span className="case-study-nav__title">{prev.title}</span>
                </Link>
              )}
              {next && (
                <Link
                  href={`/case-studies/${next.slug}`}
                  className="case-study-nav__link case-study-nav__link--next"
                >
                  <span className="case-study-nav__label">
                    Next
                    <ArrowRight size={12} style={{ display: "inline", marginLeft: 4 }} />
                  </span>
                  <span className="case-study-nav__title">{next.title}</span>
                </Link>
              )}
            </nav>
          </div>
        </section>

        {/* CTA section */}
        <section className="case-study-cta">
          <div className="case-study-section__inner">
            <Reveal>
              <h2>Have a similar challenge?</h2>
              <p>Let's discuss how I can help solve your business problem.</p>
              <PillButton href="/contact" variant="green">
                Get in touch
              </PillButton>
            </Reveal>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
}

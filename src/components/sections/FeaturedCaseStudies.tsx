import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { getCaseStudies } from "@/data/case-studies";
import { coverImageProps } from "@/lib/images";

export default function FeaturedCaseStudies() {
  const featured = getCaseStudies({ featured: true, limit: 3 });

  if (featured.length === 0) return null;

  return (
    <section className="featured-case-studies" aria-labelledby="featured-case-studies-heading">
      <div className="featured-case-studies__inner">
        <Reveal>
          <div className="featured-case-studies__header">
            <div>
              <p className="label-xs">In-depth projects</p>
              <h2 id="featured-case-studies-heading">
                Case <span>studies</span>
              </h2>
            </div>
            <Link href="/case-studies" className="featured-case-studies__link">
              View all case studies
              <ArrowRight size={14} />
            </Link>
          </div>
        </Reveal>

        <div className="featured-case-studies__grid">
          {featured.map((study, index) => (
            <Reveal key={study.slug} delay={index * 60}>
              <Link href={`/case-studies/${study.slug}`} className="case-study-card">
                <div className="case-study-card__image">
                  <img
                    src={study.coverImage}
                    {...coverImageProps(study.coverImage)}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    alt={study.coverImageAlt}
                    loading={index === 0 ? "eager" : "lazy"}
                    decoding="async"
                    className="case-study-card__thumbnail"
                  />
                </div>
                <div className="case-study-card__content">
                  <div className="case-study-card__tags">
                    <span className="case-study-card__tag">{study.industry}</span>
                  </div>
                  <h3>{study.title}</h3>
                  <p className="case-study-card__outcome">{study.outcome}</p>
                  <span className="case-study-card__link">
                    Read case study
                    <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

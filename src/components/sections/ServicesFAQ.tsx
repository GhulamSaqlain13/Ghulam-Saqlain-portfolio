"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Reveal from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";

type FAQItem = {
  question: string;
  answer: string;
};

const SERVICES_FAQS: FAQItem[] = [
  {
    question: "What types of web applications do you build?",
    answer:
      "I build custom web applications using React, Next.js, and Node.js. This includes dashboards, customer portals, internal tools, SaaS products, and data-driven applications. Each project is tailored to your specific business workflow and requirements.",
  },
  {
    question: "How much does a website or web application cost?",
    answer:
      "Pricing depends on scope and complexity. A business website typically starts around $1,500-3,000. Web applications range from $5,000-15,000+ depending on features. I provide detailed estimates after understanding your requirements. [PLACEHOLDER: Update with your actual pricing]",
  },
  {
    question: "Do you build Shopify stores from scratch or customize existing ones?",
    answer:
      "Both. I can build a new Shopify store from scratch with custom theme development, or customize and optimize an existing store. This includes product setup, collection organization, checkout optimization, and mobile experience improvements.",
  },
  {
    question: "What is MVP development and who is it for?",
    answer:
      "MVP (Minimum Viable Product) development is for startups and entrepreneurs who want to launch quickly with core features. I help you identify the essential functionality, build a working product in 6-12 weeks, and prepare it for real user feedback before scaling.",
  },
  {
    question: "Can you maintain and update my website after launch?",
    answer:
      "Yes. I offer ongoing maintenance packages that include security updates, bug fixes, content updates, and feature additions. Many clients continue working with me long-term as their business evolves and requires new functionality.",
  },
  {
    question: "What technologies do you use for web development?",
    answer:
      "For frontend: React, Next.js, TypeScript, and Tailwind CSS. For backend: Node.js, Express, PostgreSQL, and MongoDB. For e-commerce: Shopify. I choose the right stack based on your project needs, scalability requirements, and budget.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: SERVICES_FAQS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

function FAQAccordion({ items }: { items: FAQItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="faq-list">
      {items.map((item, index) => (
        <Reveal key={index} delay={index * 40}>
          <div className={`faq-item ${openIndex === index ? "faq-item--open" : ""}`}>
            <button
              className="faq-item__trigger"
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              aria-expanded={openIndex === index}
            >
              <span>{item.question}</span>
              <ChevronDown
                size={20}
                className={`faq-item__icon ${openIndex === index ? "faq-item__icon--open" : ""}`}
                aria-hidden="true"
              />
            </button>
            <div
              className="faq-item__content"
              style={{
                maxHeight: openIndex === index ? "500px" : "0",
                opacity: openIndex === index ? 1 : 0,
              }}
            >
              <p>{item.answer}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export default function ServicesFAQ() {
  return (
    <>
      <JsonLd data={faqSchema} />
      <section id="services-faq" className="faq-section" aria-labelledby="services-faq-heading">
        <div className="faq-section__inner">
          <Reveal>
            <p className="label-xs">Common questions about services</p>
            <h2 id="services-faq-heading">
              Frequently asked
              <br />
              questions<span>.</span>
            </h2>
          </Reveal>
          <FAQAccordion items={SERVICES_FAQS} />
        </div>
      </section>
    </>
  );
}

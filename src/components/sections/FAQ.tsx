"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Reveal from "@/components/Reveal";
import { HOME_FAQS, type FAQItem } from "@/data/faq-data";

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

export default function FAQ() {
  return (
    <section id="faq" className="faq-section" aria-labelledby="faq-heading">
      <div className="faq-section__inner">
        <Reveal>
          <p className="label-xs">Common questions</p>
          <h2 id="faq-heading">
            Frequently asked
            <br />
            questions<span>.</span>
          </h2>
        </Reveal>
        <FAQAccordion items={HOME_FAQS} />
      </div>
    </section>
  );
}

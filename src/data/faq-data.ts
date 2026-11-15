// FAQ data - shared between server and client components

export type FAQItem = {
  question: string;
  answer: string;
};

export const HOME_FAQS: FAQItem[] = [
  {
    question: "What types of projects do you work on?",
    answer:
      "I specialize in building web applications, business websites, and e-commerce stores. This includes React and Next.js applications, custom web tools, Shopify storefronts, and MVP development for startups. Each project is built around your specific business needs.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "Timeline depends on scope. A business website typically takes 2-4 weeks. A web application with custom features takes 4-8 weeks. MVP development for startups usually runs 6-12 weeks. I provide a clear timeline estimate before we start.",
  },
  {
    question: "Do you work with clients outside Pakistan?",
    answer:
      "Yes, I work with clients worldwide. Most of my projects are remote collaborations with businesses in the US, Europe, and the Middle East. Communication happens via email, WhatsApp, or video calls in overlapping time zones.",
  },
  {
    question: "What is your development process?",
    answer:
      "I follow a structured approach: understand your requirements, define the scope, design and develop iteratively, then test and launch. You get regular updates and can provide feedback at each stage. No surprises.",
  },
  {
    question: "Do you provide ongoing support after launch?",
    answer:
      "Yes. I offer maintenance and support packages after launch. This includes bug fixes, updates, security patches, and feature additions. Many clients continue working with me as their business grows.",
  },
];

export function getFAQSchema(faqs: FAQItem[] = HOME_FAQS) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

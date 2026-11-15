"use client";

import { useState } from "react";

type CaseStudyFiltersProps = {
  services: string[];
  industries: string[];
};

export default function CaseStudyFilters({ services, industries }: CaseStudyFiltersProps) {
  const [activeFilter, setActiveFilter] = useState<string>("all");

  // Combine services and industries for filter chips
  const filters = [
    { label: "All", value: "all" },
    ...services.slice(0, 4).map((s) => ({ label: s, value: `service:${s}` })),
    ...industries.slice(0, 3).map((i) => ({ label: i, value: `industry:${i}` })),
  ];

  return (
    <div className="case-studies-filters" role="group" aria-label="Filter case studies">
      {filters.map((filter) => (
        <button
          key={filter.value}
          type="button"
          className={`filter-chip ${activeFilter === filter.value ? "filter-chip--active" : ""}`}
          onClick={() => setActiveFilter(filter.value)}
          aria-pressed={activeFilter === filter.value}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}

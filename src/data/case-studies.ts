/**
 * Case Study data store
 *
 * Each project follows the problem-solver format:
 * - The problem: what was broken or blocking the client
 * - Our approach: how we diagnosed and key decisions
 * - The solution: what we built
 * - The results: measurable outcomes
 *
 * To add a new case study:
 * 1. Add an entry to the CASE_STUDIES array below
 * 2. Create a cover image at public/case-studies/[slug].webp (recommended: 1200x630)
 * 3. Add screenshots to public/case-studies/[slug]/ folder
 */

export type CaseStudyStat = {
  value: string;
  label: string;
};

export type CaseStudyFeature = {
  title: string;
  description: string;
};

export type CaseStudy = {
  // URL slug - must be URL-safe
  slug: string;

  // Basic info
  title: string;
  client: string;
  role: string; // My role on the project
  company?: string; // Company I built it at (omit for independent work)
  industry: string;
  services: string[];
  techStack: string[];
  timeline: string;
  liveUrl?: string;

  // SEO (target one primary keyword and 2-3 secondary keywords)
  seoTitle: string; // Under 60 characters
  seoDescription: string; // Under 155 characters
  primaryKeyword: string;
  secondaryKeywords: string[];

  // Visual
  coverImage: string;
  coverImageAlt: string;
  screenshots?: string[];

  // Content
  outcome: string; // One-line outcome statement for hero
  problem: string; // What was broken or blocking the client
  approach: string; // How we diagnosed it and key decisions
  solution: string; // What we built
  features: CaseStudyFeature[]; // 3-5 key features

  // Results - real metrics
  results: CaseStudyStat[];

  // Testimonial (optional - only if client provided one)
  testimonial?: {
    quote: string;
    author: string;
    role: string;
    company: string;
  };

  // For filtering
  featured: boolean;
  order: number;
};

/**
 * Case Studies data
 * Replace [PLACEHOLDER] values with actual project information
 */
export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "viikko-nro",
    title: "Viikko Nro",
    client: "Webrise Solutions",
    role: "Full-Stack Developer",
    company: "Webrise Solutions",
    industry: "Productivity / Utilities",
    services: ["Web Application", "UX Design", "SEO"],
    techStack: ["React 19", "React Router 7", "Vite SSR", "Vercel"],
    timeline: "3 weeks",
    liveUrl: "https://viikkonro.fi/",

    seoTitle: "Finnish Week Number App Case Study",
    seoDescription:
      "How I built viikkonro.fi – a fast, SEO-optimised Finnish week number calculator with calendars, holidays, and JSON data feeds.",
    primaryKeyword: "Finnish week number calculator",
    secondaryKeywords: ["ISO 8601 week numbers", "Finnish calendar app", "React SSR application"],

    coverImage: "/case-studies/viikko-nro.webp",
    coverImageAlt: "Viikko Nro web application showing Finnish week numbers and calendar",
    screenshots: ["/case-studies/viikko-nro/home.webp", "/case-studies/viikko-nro/calendar.webp"],

    outcome:
      'A free Finnish utility site answering "what week is it?" with calendars, holidays, and open data feeds',
    problem:
      "Finnish users needed a simple, fast way to check ISO 8601 week numbers. Existing solutions were cluttered with ads, slow to load, and lacked useful features like printable calendars or API access for developers.",
    approach:
      "I focused on instant answers and progressive enhancement. The site needed to load fast, rank well in Finnish search results, and provide value beyond just showing a number. I built with React 19 and Vite SSR for SEO and performance.",
    solution:
      "A lightweight React SSR application deployed on Vercel with server-side rendering for SEO, printable PDF calendars, Finnish public holidays, day calculators, and open JSON data feeds for developers.",
    features: [
      {
        title: "ISO 8601 Week Numbers",
        description:
          "Accurate Finnish week numbers following the ISO 8601 standard used in Finland",
      },
      {
        title: "Printable PDF Calendars",
        description: "Generate and download week calendars as PDFs for offline use",
      },
      {
        title: "Public Holiday Data",
        description: "Complete Finnish public holidays integrated into calendars",
      },
      {
        title: "Open JSON API",
        description: "Free JSON data feeds for developers to integrate week number data",
      },
      {
        title: "Day Count Calculator",
        description: "Calculate days between dates and days until key dates",
      },
    ],

    results: [
      { value: "3 weeks", label: "Delivered in" },
      { value: "5", label: "Key features" },
      { value: "100%", label: "Mobile responsive" },
    ],

    featured: true,
    order: 1,
  },
  {
    slug: "kingdom-revival",
    title: "Kingdom Revival Ministries",
    client: "Kingdom Revival Ministries",
    role: "Full-Stack Developer",
    company: "Webrise Solutions",
    industry: "Non-profit / Religious",
    services: ["Website Design", "Web Development", "Donation System"],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    timeline: "6 weeks",
    liveUrl: "https://kingdomrevivalministries.com/",

    seoTitle: "Non-profit Website with Donation Flow",
    seoDescription:
      "Case study: Building a Christian ministry website with donation calculator, testimonies gallery, and impact tracking for Kingdom Revival Ministries.",
    primaryKeyword: "non-profit website development",
    secondaryKeywords: ["church website design", "donation system integration", "ministry website"],

    coverImage: "/case-studies/kingdom-revival.webp",
    coverImageAlt:
      "Kingdom Revival Ministries website showing donation calculator and impact figures",

    outcome: "A ministry website with donation flow, gift calculator, and impactful storytelling",
    problem:
      "Kingdom Revival Ministries in Faisalabad, Pakistan needed an online presence to reach global supporters, accept donations securely, and share their impact with brick kiln families, orphans, and widows they serve.",
    approach:
      "I worked closely with the ministry team to understand their audience and donation workflow needs. The focus was on building trust with potential donors through transparent impact reporting and easy giving options.",
    solution:
      "A modern, accessible website with integrated donation system featuring preset amounts and custom giving, a gift calculator showing real impact, photo/video galleries of ministry work, testimonies, and live impact statistics.",
    features: [
      {
        title: "Donation Flow & Calculator",
        description:
          "Streamlined donation process with preset amounts ($25, $50, $100, $250) and a gift calculator showing exactly how donations help",
      },
      {
        title: "Testimonies Section",
        description: "A dedicated area for sharing stories of transformation and impact",
      },
      {
        title: "Photo & Video Gallery",
        description: "Media galleries showcasing ministry activities and events",
      },
      {
        title: "Impact Figures",
        description: "Real-time display of ministry impact statistics and milestones",
      },
      {
        title: "Featured Projects",
        description: "Highlighted ongoing and completed ministry projects for supporters",
      },
    ],

    results: [
      { value: "6 weeks", label: "Delivered in" },
      { value: "5", label: "Key features" },
      { value: "100%", label: "Mobile responsive" },
    ],

    featured: true,
    order: 2,
  },
  {
    slug: "forge-nutrition",
    title: "Forge Nutrition",
    client: "Forge Nutrition",
    role: "Full-Stack Developer",
    company: "Webrise Solutions",
    industry: "E-Commerce / Health & Wellness",
    services: ["E-Commerce Development", "Shopify", "UX Design"],
    techStack: ["Shopify", "Liquid", "JavaScript", "Custom Theme"],
    timeline: "4 weeks",
    liveUrl: "https://www.forgenutrition.net/",

    seoTitle: "Shopify E-Commerce Store Case Study",
    seoDescription:
      "How I built an e-commerce Shopify store for Forge Nutrition with product collections organised around wellness goals.",
    primaryKeyword: "Shopify e-commerce development",
    secondaryKeywords: [
      "nutrition store website",
      "supplement e-commerce",
      "Shopify custom development",
    ],

    coverImage: "/case-studies/forge-nutrition.webp",
    coverImageAlt: "Forge Nutrition e-commerce store showing supplement product collections",

    outcome: "A Shopify store with goal-based product discovery and streamlined checkout",
    problem:
      "Forge Nutrition needed an online store that made product discovery intuitive for health-conscious customers. Their supplements needed to be organized by wellness goals, not just generic categories.",
    approach:
      "I designed the information architecture around wellness goals (performance, wellness, recovery) rather than generic categories. The design uses a premium dark green and gold color scheme that reflects the natural, science-backed positioning.",
    solution:
      "A custom Shopify theme with goal-based navigation, product collections organized by benefit (Omega-3, Multivitamin, Magnesium), mobile-optimized shopping experience, and a Knowledge Center for supplement education.",
    features: [
      {
        title: "Goal-Based Collections",
        description: "Products organised by wellness goals like muscle gain, energy, and recovery",
      },
      {
        title: "Quick Product Discovery",
        description: "Fast filtering and search to find the right supplements quickly",
      },
      {
        title: "Mobile-First Design",
        description: "Optimised for mobile shoppers with thumb-friendly navigation",
      },
      {
        title: "Knowledge Center",
        description: "Educational content helping customers make informed decisions",
      },
    ],

    results: [
      { value: "4 weeks", label: "Delivered in" },
      { value: "4", label: "Key features" },
      { value: "Shopify", label: "Platform" },
    ],

    featured: true,
    order: 3,
  },
  {
    slug: "numero-semanas",
    title: "Número Semanas",
    client: "Webrise Solutions",
    role: "Full-Stack Developer",
    company: "Webrise Solutions",
    industry: "Productivity / Utilities",
    services: ["Web Application", "UX Design", "SEO", "Localization"],
    techStack: ["React 19", "React Router 7", "Vite SSR", "Vercel"],
    timeline: "2 weeks",
    liveUrl: "https://numerosemanas.es/",

    seoTitle: "Spanish Week Number App Case Study",
    seoDescription:
      "How I built numerosemanas.es – a Spanish week number calculator with ISO 8601 support, holiday countdowns, and yearly calendars.",
    primaryKeyword: "Spanish week number calculator",
    secondaryKeywords: ["número de semana", "calendario semanal", "React SSR application"],

    coverImage: "/case-studies/numero-semanas.webp",
    coverImageAlt: "Número Semanas web application showing Spanish week numbers and calendar",

    outcome:
      "A Spanish-language week number site with holiday countdowns, year progress tracking, and monthly calendars",
    problem:
      "Spanish-speaking users needed a localized week number tool. While viikkonro.fi served Finnish users well, Spanish markets had no equivalent with proper localization, Spanish holidays, and culturally relevant features.",
    approach:
      "Building on the viikkonro.fi architecture, I adapted the application for Spanish-speaking audiences with full localization, Spanish public holidays, and region-specific features like Constitution Day countdown.",
    solution:
      "A fully localized Spanish week number application with ISO 8601 week numbers, monthly calendars, year progress visualization, upcoming holiday countdowns, and week-by-week navigation.",
    features: [
      {
        title: "Full Spanish Localization",
        description: "Complete Spanish language interface with proper date formatting",
      },
      {
        title: "Spanish Public Holidays",
        description: "Integrated Spanish holidays with countdown to next event",
      },
      {
        title: "Year Progress Tracker",
        description: "Visual indicator showing percentage of year elapsed",
      },
      {
        title: "Monthly Calendar View",
        description: "Interactive calendar with week numbers for each row",
      },
    ],

    results: [
      { value: "2 weeks", label: "Delivered in" },
      { value: "4", label: "Key features" },
      { value: "100%", label: "Mobile responsive" },
    ],

    featured: true,
    order: 4,
  },
  {
    slug: "weeknr-date",
    title: "Weeknr.date",
    client: "Webrise Solutions",
    role: "Full-Stack Developer",
    company: "Webrise Solutions",
    industry: "Productivity / Utilities",
    services: ["Web Application", "UX Design", "SEO", "Localization"],
    techStack: ["React 19", "React Router 7", "Vite SSR", "Vercel"],
    timeline: "2 weeks",
    liveUrl: "https://weeknr.date/",

    seoTitle: "Dutch Week Number App Case Study",
    seoDescription:
      "How I built weeknr.date – a Dutch week number calculator with ISO 8601 support, holiday countdowns, and yearly calendars.",
    primaryKeyword: "Dutch week number calculator",
    secondaryKeywords: ["weeknummer", "Nederlandse kalender", "React SSR application"],

    coverImage: "/case-studies/weeknr-date.webp",
    coverImageAlt: "Weeknr.date web application showing Dutch week numbers and calendar",

    outcome:
      "A Dutch-language week number site with live week display, holiday countdowns, and interactive calendars",
    problem:
      "Dutch users needed a localized week number tool with proper Dutch formatting, public holidays, and an intuitive interface. Existing solutions lacked modern design and comprehensive features.",
    approach:
      "Building on the proven architecture from viikkonro.fi and numerosemanas.es, I adapted the application for Dutch audiences with full localization, Dutch public holidays, and region-specific features.",
    solution:
      "A fully localized Dutch week number application with ISO 8601 week numbers, monthly calendars, year progress stats (day of year, percentage complete, days to weekend), and upcoming holiday countdowns.",
    features: [
      {
        title: "Live Week Display",
        description: "Real-time week number display with day and date in Dutch formatting",
      },
      {
        title: "Dutch Public Holidays",
        description: "Integrated Dutch holidays with countdown to next event (e.g., Eerste kerstdag)",
      },
      {
        title: "Year Progress Stats",
        description: "Day of year, percentage complete, days to weekend, and days to new year",
      },
      {
        title: "Interactive Calendar",
        description: "Monthly calendar view with week numbers and holiday highlighting",
      },
    ],

    results: [
      { value: "2 weeks", label: "Delivered in" },
      { value: "4", label: "Key features" },
      { value: "100%", label: "Mobile responsive" },
    ],

    featured: true,
    order: 5,
  },
  {
    slug: "quanto-prendo-netto",
    title: "Quanto Prendo Netto",
    client: "Webrise Solutions",
    role: "Full-Stack Developer",
    company: "Webrise Solutions",
    industry: "Finance / Utilities",
    services: ["Web Application", "UX Design", "SEO", "Financial Calculator"],
    techStack: ["React 19", "React Router 7", "Vite SSR", "Vercel"],
    timeline: "3 weeks",
    liveUrl: "https://quantoprendonetto.it/",

    seoTitle: "Italian Net Salary Calculator Case Study",
    seoDescription:
      "How I built quantoprendonetto.it – an Italian net salary calculator with 2026 IRPEF rates, INPS contributions, and regional tax calculations.",
    primaryKeyword: "Italian net salary calculator",
    secondaryKeywords: ["calcolo stipendio netto", "IRPEF 2026", "calcolatore RAL"],

    coverImage: "/case-studies/quanto-prendo-netto.webp",
    coverImageAlt: "Quanto Prendo Netto web application showing Italian salary calculator with breakdown",

    outcome:
      "An Italian net salary calculator that shows exact take-home pay with full tax breakdown in under a minute",
    problem:
      "Italian employees struggle to understand their actual take-home pay due to complex tax calculations including INPS contributions, IRPEF brackets, regional and municipal taxes, and various deductions.",
    approach:
      "I built a calculator that simplifies the complex Italian tax system into an intuitive interface. Users enter their RAL (gross annual salary) and instantly see their net monthly income with a complete breakdown.",
    solution:
      "A comprehensive Italian salary calculator with 2026 IRPEF rates, showing net salary, INPS contributions, IRPEF tax, and regional additions. Features a visual pie chart breakdown and monthly/yearly figures.",
    features: [
      {
        title: "2026 IRPEF Rates",
        description: "Updated tax calculations using the latest Italian IRPEF brackets and rates",
      },
      {
        title: "Complete Tax Breakdown",
        description: "Shows INPS contributions, IRPEF, and additional regional/municipal taxes",
      },
      {
        title: "Visual Salary Chart",
        description: "Pie chart showing percentage of gross salary as net vs. deductions",
      },
      {
        title: "Monthly & Annual View",
        description: "Displays both monthly take-home (13 months) and annual net figures",
      },
    ],

    results: [
      { value: "3 weeks", label: "Delivered in" },
      { value: "4", label: "Key features" },
      { value: "100%", label: "Mobile responsive" },
    ],

    featured: true,
    order: 6,
  },
  {
    slug: "health-maker",
    title: "Health Maker",
    client: "Health Maker",
    role: "Full-Stack Developer",
    industry: "E-Commerce / Health & Wellness",
    services: ["E-Commerce Development", "Shopify", "UX Design"],
    techStack: ["Shopify", "Liquid", "JavaScript", "Custom Theme"],
    timeline: "3 weeks",
    liveUrl: "https://healthmaker.net/",

    seoTitle: "Shopify Wellness Store Case Study",
    seoDescription:
      "How I built a Shopify e-commerce store for Health Maker with supplement collections, product filtering, and mobile-optimized shopping.",
    primaryKeyword: "Shopify wellness store",
    secondaryKeywords: [
      "health supplements e-commerce",
      "Shopify store development",
      "wellness brand website",
    ],

    coverImage: "/case-studies/health-maker.svg",
    coverImageAlt: "Health Maker e-commerce store showing wellness supplements and products",

    outcome: "A Shopify wellness store with intuitive product discovery and seamless checkout",
    problem:
      "Health Maker needed an online store to sell their wellness supplements. They wanted a clean, trustworthy design that would appeal to health-conscious customers and make it easy to browse their product range.",
    approach:
      "I focused on building trust through clean design and clear product information. The store needed to feel premium while remaining accessible, with easy navigation between supplement categories.",
    solution:
      "A custom Shopify store with organized product collections, detailed product pages with supplement facts, mobile-first responsive design, and streamlined checkout process.",
    features: [
      {
        title: "Product Collections",
        description: "Supplements organized by category for easy browsing and discovery",
      },
      {
        title: "Mobile Shopping",
        description: "Fully responsive design optimized for mobile shoppers",
      },
      {
        title: "Quick Checkout",
        description: "Streamlined purchase flow to reduce cart abandonment",
      },
    ],

    results: [
      { value: "3 weeks", label: "Delivered in" },
      { value: "3", label: "Key features" },
      { value: "Shopify", label: "Platform" },
    ],

    featured: true,
    order: 7,
  },
  {
    slug: "fiverr-scam-detector",
    title: "Fiverr Scam Detector",
    client: "Webrise Solutions",
    role: "Full-Stack Developer",
    company: "Webrise Solutions",
    industry: "Productivity / Security",
    services: ["Chrome Extension", "Product Development", "UX Design"],
    techStack: ["Manifest V3", "TypeScript", "Next.js", "Playwright"],
    timeline: "4 weeks",
    liveUrl:
      "https://chromewebstore.google.com/detail/scam-finder-for-fiverr/ahiblloihlolenidljpaophgfmbbjfjn",

    seoTitle: "Chrome Extension Development Case Study",
    seoDescription:
      "How I built a Chrome extension to help Fiverr freelancers identify potential scam messages with local analysis and privacy-first design.",
    primaryKeyword: "Chrome extension development",
    secondaryKeywords: [
      "Manifest V3 extension",
      "Fiverr scam protection",
      "browser extension TypeScript",
    ],

    coverImage: "/case-studies/fiverr-scam-detector.svg",
    coverImageAlt: "Fiverr Scam Detector Chrome extension showing scam warning interface",

    outcome:
      "A privacy-first Chrome extension that helps freelancers identify potential scam messages on Fiverr",
    problem:
      "Fiverr freelancers frequently receive scam messages that waste time and can lead to account issues. There was no easy way to quickly identify suspicious messages without manually analyzing each one.",
    approach:
      "I designed a privacy-first solution that analyzes messages locally without sending data to any server. The extension needed to be lightweight, non-intrusive, and provide clear, actionable warnings.",
    solution:
      "A Manifest V3 Chrome extension that scores chat messages using rule-based checks, shows dismissible inline warnings, and stores only risk metadata—never message content. Published on the Chrome Web Store.",
    features: [
      {
        title: "Local Analysis",
        description:
          "All message scanning happens locally in the browser—no data sent to external servers",
      },
      {
        title: "Risk Scoring",
        description: "Rule-based checks that score messages and highlight potential red flags",
      },
      {
        title: "Inline Warnings",
        description: "Non-intrusive, dismissible warnings shown directly in the Fiverr interface",
      },
      {
        title: "Privacy First",
        description: "Stores only risk metadata, never actual message content",
      },
    ],

    results: [
      { value: "4 weeks", label: "Delivered in" },
      { value: "4", label: "Key features" },
      { value: "Chrome Store", label: "Published on" },
    ],

    featured: true,
    order: 8,
  },
  {
    slug: "blogging-website",
    title: "Blogging Website",
    client: "Personal Project",
    role: "Full-Stack Developer",
    industry: "Content / Publishing",
    services: ["Full-Stack Development", "API Development", "Authentication"],
    techStack: ["MongoDB", "Express.js", "React", "Node.js", "Redux Toolkit", "Cloudinary"],
    timeline: "6 weeks",

    seoTitle: "MERN Stack Blogging Platform Case Study",
    seoDescription:
      "How I built a full-stack blogging platform with user authentication, rich text editing, role-based access control, and image uploads using the MERN stack.",
    primaryKeyword: "MERN stack blog platform",
    secondaryKeywords: [
      "full-stack blogging website",
      "React Node.js blog",
      "MongoDB Express blog",
    ],

    coverImage: "/case-studies/blogging-website.svg",
    coverImageAlt: "Blogging website showing posts list and rich text editor interface",

    outcome:
      "A full-featured blogging platform with user authentication, rich text editing, and admin moderation",
    problem:
      "Content creators needed a platform where they could register, write and manage blog posts with a modern editing experience. The platform needed user roles, category filtering, and an admin panel for content moderation.",
    approach:
      "I designed a full-stack architecture with separate concerns: a React frontend with Redux for state management, an Express.js API with JWT authentication, MongoDB for flexible content storage, and Cloudinary for image uploads.",
    solution:
      "A complete MERN stack blogging platform featuring user registration and authentication, a rich text editor for post creation, category and tag filtering, profile picture uploads, User/Admin role separation, and an admin panel for content moderation.",
    features: [
      {
        title: "JWT Authentication",
        description:
          "Secure user registration and login with JSON Web Tokens and role-based access control",
      },
      {
        title: "Rich Text Editor",
        description: "Modern editor for creating and formatting blog posts with image embedding",
      },
      {
        title: "Admin Panel",
        description: "Dedicated interface for administrators to moderate content and manage users",
      },
      {
        title: "Image Uploads",
        description: "Profile pictures and post images handled via Cloudinary integration",
      },
    ],

    results: [
      { value: "6 weeks", label: "Delivered in" },
      { value: "MERN", label: "Tech stack" },
      { value: "4", label: "Key features" },
    ],

    featured: true,
    order: 9,
  },
  {
    slug: "mern-ecommerce",
    title: "MERN E-commerce Application",
    client: "Personal Project",
    role: "Full-Stack Developer",
    industry: "E-Commerce / Retail",
    services: ["Full-Stack Development", "API Development", "Payment Integration"],
    techStack: ["MongoDB", "Express.js", "React", "Node.js"],
    timeline: "8 weeks",

    seoTitle: "MERN Stack E-commerce Application Case Study",
    seoDescription:
      "How I built a full-stack e-commerce application with product catalog, shopping cart, user authentication, and order management using the MERN stack.",
    primaryKeyword: "MERN stack e-commerce",
    secondaryKeywords: [
      "full-stack online store",
      "React Node.js e-commerce",
      "MongoDB shopping cart",
    ],

    coverImage: "/case-studies/mern-ecommerce.svg",
    coverImageAlt: "E-commerce application showing product catalog and shopping cart",

    outcome:
      "A full-stack online store with product management, shopping cart, and order processing",
    problem:
      "Building a complete e-commerce solution required handling complex state management for shopping carts, secure user authentication, product catalog organization, and order processing workflows.",
    approach:
      "I architected the application with separate frontend and backend repositories for clean separation of concerns. The React frontend handles the shopping experience while the Express.js API manages products, users, and orders with MongoDB.",
    solution:
      "A complete MERN stack e-commerce application with product catalog, category filtering, shopping cart functionality, user authentication, and order management system.",
    features: [
      {
        title: "Product Catalog",
        description:
          "Browse products by category with search, filtering, and detailed product pages",
      },
      {
        title: "Shopping Cart",
        description: "Add to cart, update quantities, and persistent cart state across sessions",
      },
      {
        title: "User Authentication",
        description: "Secure registration, login, and user profile management",
      },
      {
        title: "Order Management",
        description: "Complete checkout flow with order history and status tracking",
      },
    ],

    results: [
      { value: "8 weeks", label: "Delivered in" },
      { value: "MERN", label: "Tech stack" },
      { value: "4", label: "Key features" },
    ],

    featured: true,
    order: 10,
  },
  {
    slug: "comfort-n-care",
    title: "Comfort N Care",
    client: "Comfort N Care",
    role: "Full-Stack Developer",
    company: "Webrise Solutions",
    industry: "Healthcare / Services",
    services: ["Full-Stack Development", "API Development", "Database Design"],
    techStack: ["MongoDB", "Express.js", "React", "Node.js"],
    timeline: "5 weeks",

    seoTitle: "Healthcare Services Platform Case Study",
    seoDescription:
      "How I built a full-stack healthcare services application using the MERN stack with service booking and user management features.",
    primaryKeyword: "MERN healthcare application",
    secondaryKeywords: [
      "full-stack healthcare platform",
      "React Node.js services app",
      "MongoDB service booking",
    ],

    coverImage: "/case-studies/comfort-n-care.svg",
    coverImageAlt: "Comfort N Care application showing healthcare services interface",

    outcome:
      "A healthcare services platform connecting care providers with those who need their services",
    problem:
      "Healthcare service providers needed a digital platform to showcase their services, manage bookings, and connect with clients seeking care services in their area.",
    approach:
      "I built a full-stack solution focusing on user experience for both service providers and clients. The MERN stack provided the flexibility needed for complex booking workflows and user management.",
    solution:
      "A MERN stack application featuring service listings, provider profiles, booking functionality, and user authentication for both care providers and clients.",
    features: [
      {
        title: "Service Listings",
        description: "Browse and search available healthcare and care services by category",
      },
      {
        title: "Provider Profiles",
        description: "Detailed profiles for care providers with qualifications and availability",
      },
      {
        title: "Booking System",
        description: "Schedule and manage service appointments with providers",
      },
      {
        title: "User Dashboard",
        description: "Separate dashboards for clients and providers to manage their activities",
      },
    ],

    results: [
      { value: "5 weeks", label: "Delivered in" },
      { value: "MERN", label: "Tech stack" },
      { value: "4", label: "Key features" },
    ],

    featured: true,
    order: 11,
  },
];

/**
 * Get all case studies, optionally filtered
 */
export function getCaseStudies(options?: {
  featured?: boolean;
  industry?: string;
  service?: string;
  limit?: number;
}): CaseStudy[] {
  let studies = [...CASE_STUDIES].sort((a, b) => a.order - b.order);

  if (options?.featured !== undefined) {
    studies = studies.filter((s) => s.featured === options.featured);
  }

  if (options?.industry) {
    studies = studies.filter((s) =>
      s.industry.toLowerCase().includes(options.industry!.toLowerCase()),
    );
  }

  if (options?.service) {
    studies = studies.filter((s) =>
      s.services.some((svc) => svc.toLowerCase().includes(options.service!.toLowerCase())),
    );
  }

  if (options?.limit) {
    studies = studies.slice(0, options.limit);
  }

  return studies;
}

/**
 * Get a single case study by slug
 */
export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((s) => s.slug === slug);
}

/**
 * Get unique industries for filtering
 */
export function getIndustries(): string[] {
  const industries = new Set(CASE_STUDIES.map((s) => s.industry));
  return Array.from(industries).sort();
}

/**
 * Get unique services for filtering
 */
export function getServices(): string[] {
  const services = new Set(CASE_STUDIES.flatMap((s) => s.services));
  return Array.from(services).sort();
}

/**
 * Get previous and next case studies for navigation
 */
export function getAdjacentStudies(slug: string): {
  prev: CaseStudy | undefined;
  next: CaseStudy | undefined;
} {
  const sorted = [...CASE_STUDIES].sort((a, b) => a.order - b.order);
  const index = sorted.findIndex((s) => s.slug === slug);

  return {
    prev: index > 0 ? sorted[index - 1] : sorted[sorted.length - 1],
    next: index < sorted.length - 1 ? sorted[index + 1] : sorted[0],
  };
}

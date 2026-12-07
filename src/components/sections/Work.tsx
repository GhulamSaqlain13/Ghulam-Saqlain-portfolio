import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { PillButton } from "@/components/Navbar";
import { coverImageProps } from "@/lib/images";

type Project = {
  n: string;
  title: string;
  category: string;
  text: string;
  tech?: string;
  visual: "grid" | "lines" | "blocks" | "arc";
  live?: string;
  repo?: string;
  image?: string; // Real screenshot path
  company?: string; // Company I built it at (omit for independent work)
};

const ROLE = "Full-Stack Developer";

const PROJECTS: Project[] = [
  {
    n: "viikkonro",
    title: "Viikko Nro",
    category: "Web App / Finnish Week Numbers",
    text: 'A free Finnish site that answers "what week is it?" with ISO 8601 week numbers, week and yearly calendars, printable PDF calendars, public holidays, day-count calculators and open JSON data feeds.',
    tech: "React 19 · React Router 7 · Vite SSR · Vercel",
    visual: "grid",
    live: "https://viikkonro.fi/",
    repo: "https://github.com/link2dawood/Viikkonro",
    image: "/case-studies/viikko-nro.webp",
    company: "Webrise Solutions",
  },
  {
    n: "kingdom-revival",
    title: "Kingdom Revival Ministries",
    category: "Non-profit Website",
    text: "The official website of a Christian ministry in Faisalabad, Pakistan, with a donation flow and gift calculator, testimonies, a photo and video gallery, impact figures and featured project pages.",
    tech: "Next.js · TypeScript · Tailwind CSS · Supabase",
    visual: "arc",
    live: "https://kingdomrevivalministries.com/",
    repo: "https://github.com/link2dawood/kingdom_revival",
    image: "/case-studies/kingdom-revival.webp",
    company: "Webrise Solutions",
  },
  {
    n: "forge-nutrition",
    title: "Forge Nutrition",
    category: "E-Commerce / Shopify",
    text: "A Shopify store I built for a nutrition brand, with supplement collections and product discovery organized around wellness goals.",
    tech: "Shopify · Liquid · Custom Theme",
    visual: "blocks",
    live: "https://www.forgenutrition.net/",
    image: "/case-studies/forge-nutrition.webp",
    company: "Webrise Solutions",
  },
  {
    n: "numero-semanas",
    title: "Número Semanas",
    category: "Web App / Spanish Week Numbers",
    text: "A week number and calendar site for Spanish-speaking users with ISO 8601 week numbers, holiday countdowns, and yearly calendars.",
    tech: "React 19 · React Router 7 · Vite SSR · Vercel",
    visual: "lines",
    live: "https://numerosemanas.es/",
    repo: "https://github.com/link2dawood/numero-semanas",
    image: "/case-studies/numero-semanas.webp",
    company: "Webrise Solutions",
  },
  {
    n: "weeknr-date",
    title: "Weeknr.date",
    category: "Web App / Dutch Week Numbers",
    text: "A Dutch week number site with live week display, year progress stats, holiday countdowns, and interactive calendars.",
    tech: "React 19 · React Router 7 · Vite SSR · Vercel",
    visual: "grid",
    live: "https://weeknr.date/",
    image: "/case-studies/weeknr-date.webp",
    company: "Webrise Solutions",
  },
  {
    n: "quanto-prendo-netto",
    title: "Quanto Prendo Netto",
    category: "Web App / Italian Salary Calculator",
    text: "An Italian net salary calculator with 2026 IRPEF rates, showing exact take-home pay with INPS, IRPEF and regional tax breakdown.",
    tech: "React 19 · React Router 7 · Vite SSR · Vercel",
    visual: "blocks",
    live: "https://quantoprendonetto.it/",
    image: "/case-studies/quanto-prendo-netto.webp",
    company: "Webrise Solutions",
  },
  {
    n: "health-maker",
    title: "Health Maker",
    category: "E-Commerce / Shopify",
    text: "A Shopify e-commerce website I built for a wellness brand, featuring supplements, product collections, and online shopping.",
    visual: "arc",
    live: "https://healthmaker.net/",
  },
  {
    n: "fiverr-scam-detector",
    title: "Fiverr Scam Detector",
    category: "Chrome Extension",
    text: "A Chrome extension I built to help Fiverr users identify potential scams. It scores chat messages locally with rule-based checks, shows dismissible inline warnings, and stores only risk metadata, never message content.",
    tech: "Manifest V3 · TypeScript · Next.js · Playwright",
    visual: "grid",
    live: "https://chromewebstore.google.com/detail/scam-finder-for-fiverr/ahiblloihlolenidljpaophgfmbbjfjn?hl=en",
    repo: "https://github.com/Webrise-Solutions/scam-finder-fiverr",
    company: "Webrise Solutions",
  },
  {
    n: "smart-chat-assistant",
    title: "Smart Chat Assistant",
    category: "Chrome Extension / AI",
    text: "An AI chat assistance extension I built, available on the Chrome Web Store.",
    visual: "lines",
    live: "https://chromewebstore.google.com/detail/smart-chat-assistant-ai-w/njjbgnflfdchlnihjdcdkmgblmkgnppc",
  },
  {
    n: "viikkonro-extension",
    title: "Viikko Nro Extension",
    category: "Browser Extension",
    text: 'The browser extension for viikkonro.fi: the current ISO week number in the toolbar, a popup with week dates, holiday countdown and school holidays, and a "vk" address-bar keyword. No network requests or analytics.',
    tech: "WXT · TypeScript · Vitest · Chrome, Edge & Firefox",
    visual: "grid",
    repo: "https://github.com/link2dawood/viikkonro-extension",
  },
  {
    n: "webrise",
    title: "Webrise",
    category: "Agency Website / Next.js",
    text: "The website for Webrise Solutions, migrated from a static HTML/CSS/JS site to Next.js while keeping the original design.",
    tech: "Next.js · TypeScript · Tailwind CSS · Supabase",
    visual: "blocks",
    repo: "https://github.com/Webrise-Solutions/webrise",
    company: "Webrise Solutions",
  },
  {
    n: "blogging-website",
    title: "Blogging Website",
    category: "Full-Stack Application / MERN",
    text: "A blog platform where users register, write and manage posts with a rich text editor, filter by category and tag, and upload profile pictures, with JWT auth, User/Admin roles and an admin panel for moderation.",
    tech: "MongoDB · Express · React · Node · Redux Toolkit · Cloudinary",
    visual: "arc",
    repo: "https://github.com/GhulamSaqlain13/Blogging-Website",
  },
  {
    n: "mern-ecommerce",
    title: "MERN E-commerce Application",
    category: "Full-Stack Application / MERN",
    text: "A full-stack online store built with separate frontend and backend apps.",
    tech: "MongoDB · Express · React · Node",
    visual: "blocks",
    repo: "https://github.com/GhulamSaqlain13/Mern-Stack-Ecommerce-Application",
  },
  {
    n: "eets-travel",
    title: "EETS Travel",
    category: "Web Application / Laravel",
    text: "A travel management web application.",
    tech: "PHP · Laravel · DataTables · GitHub Actions",
    visual: "lines",
    repo: "https://github.com/link2dawood/dev-eetstravel",
  },
  {
    n: "comfort-n-care",
    title: "Comfort N Care",
    category: "Full-Stack Application / MERN",
    text: "A full-stack application I built using MongoDB, Express.js, React, and Node.js.",
    visual: "blocks",
    repo: "https://github.com/link2dawood/comfort-n-care",
    company: "Webrise Solutions",
  },
  {
    n: "ranklocal",
    title: "RankLocal",
    category: "Web Project",
    text: "RankLocal, a project I built.",
    visual: "grid",
  },
];

function Visual({ p }: { p: Project }) {
  // If project has a real screenshot, show clean image without device mockup
  if (p.image) {
    return (
      <div className="work-preview work-preview--screenshot" aria-hidden="true">
        <img
          src={p.image}
          {...coverImageProps(p.image)}
          sizes="(min-width: 768px) 40vw, 80vw"
          alt={`${p.title} screenshot`}
          loading="lazy"
          decoding="async"
          className="work-preview__image"
        />
      </div>
    );
  }

  // Fallback: device mockup for projects without screenshots
  return (
    <div className={`work-preview work-preview--${p.visual}`} aria-hidden="true">
      <span className="work-preview__word">{p.title.split(" ")[0]}</span>
      <div className="work-device">
        <div className="work-device__bar">
          <i />
          <i />
          <i />
          <span>
            {p.live ? new URL(p.live).hostname : `${p.title.toLowerCase().replaceAll(" ", "")}.app`}
          </span>
        </div>
        <div className="work-device__screen">
          <div className="work-mock-nav">
            <strong>{p.title}</strong>
            <span>Discover &nbsp; About &nbsp; Contact</span>
          </div>
          <div className="work-mock-body">
            <span className="work-mock-label">A BETTER DIGITAL EXPERIENCE</span>
            <strong>
              {p.visual === "grid"
                ? "Make every\nweek count."
                : p.visual === "lines"
                  ? "Your next chapter\nstarts here."
                  : p.visual === "blocks"
                    ? "Everything you need.\nAll in one place."
                    : "Stories worth\ngetting lost in."}
            </strong>
            <span className="work-mock-copy">Thoughtfully designed. Built around you.</span>
            <span className="work-mock-button">
              Explore now <ArrowUpRight size={10} />
            </span>
          </div>
          <div className="work-mock-art">
            <span />
            <span />
            <span />
          </div>
          <div className="work-mock-footer">
            <span>Simple by design.</span>
            <span>Made for what’s next ↗</span>
          </div>
        </div>
      </div>
      <span className="work-device__stand" />
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const href = project.live || project.repo || "/contact";
  const external = Boolean(project.live || project.repo);
  const action = project.live
    ? "View live project"
    : project.repo
      ? "View source code"
      : "Discuss this project";
  return (
    <article className="work-card group">
      <Link
        href={href}
        aria-label={`${action}: ${project.title}`}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className="work-card__link"
      >
        <Visual p={project} />
        <div className="work-card__heading">
          <h3>{project.title}</h3>
          <ArrowUpRight size={19} aria-hidden="true" />
        </div>
        <p>{project.text}</p>
        {project.tech && <p className="work-card__tech">{project.tech}</p>}
        <p className="work-card__tech">
          {ROLE}
          {project.company && ` · ${project.company}`}
        </p>
        <div className="work-card__meta">
          <span className="work-card__tag">{project.category}</span>
          <span className="work-card__action">
            {action}
            <ArrowUpRight size={13} aria-hidden="true" />
          </span>
        </div>
      </Link>
      {project.live && project.repo && (
        <a
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="work-card__repo"
          aria-label={`View source code: ${project.title}`}
        >
          View source on GitHub
          <ArrowUpRight size={13} aria-hidden="true" />
        </a>
      )}
    </article>
  );
}

export default function Work({
  limit,
  standalone = false,
}: {
  limit?: number;
  standalone?: boolean;
}) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section id="work" className="selected-work" aria-labelledby="work-heading">
      <div className="mx-auto mb-16 w-full max-w-[1080px] md:mb-24">
        <Reveal>
          <p className="label-xs">My portfolio</p>
          <Heading
            id="work-heading"
            className="mt-8 text-[clamp(2.6rem,8vw,7.5rem)] font-bold leading-[0.9] tracking-[-0.05em]"
          >
            Projects
          </Heading>
        </Reveal>
      </div>
      <div className="work-grid">
        <Reveal className="work-intro">
          <p className="work-eyebrow">
            <span /> Some recent projects
          </p>
          <p className="work-intro__statement">
            Selected work that
            <br />
            delivers results.
          </p>
        </Reveal>
        {PROJECTS.slice(0, limit).map((project, index) => (
          <Reveal
            key={project.n}
            className={`work-item work-item--${index + 1}`}
            delay={(index % 2) * 80}
          >
            <ProjectCard project={project} />
          </Reveal>
        ))}
        <Reveal className={`work-outro ${limit ? "work-outro--compact" : ""}`}>
          <p>
            Have something
            <br />
            great in mind?
          </p>
          <PillButton href={limit ? "/work" : "/contact"} variant="green">
            {limit ? "View all projects" : "Let us build it together"}
          </PillButton>
        </Reveal>
      </div>
    </section>
  );
}

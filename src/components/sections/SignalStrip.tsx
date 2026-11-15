import Reveal from "@/components/Reveal";
import { PillButton } from "@/components/SiteNavbar";
import { Check } from "lucide-react";

const CAPABILITIES = [
  {
    title: "Digital products",
    text: "Turn an idea into a clear, useful experience that people can understand and trust.",
  },
  {
    title: "Growth systems",
    text: "Build scalable websites and web apps around real workflows, users, and business goals.",
  },
  {
    title: "Data-driven decisions",
    text: "Connect the right technology to the problem so the final product supports better decisions.",
  },
] as const;

const STACK = [
  { label: "React", icon: "react", color: "#61DAFB" },
  { label: "Next.js", icon: "nextdotjs", color: "#FFFFFF" },
  { label: "Node.js", icon: "nodedotjs", color: "#5FA04E" },
  { label: "MongoDB", icon: "mongodb", color: "#47A248" },
  { label: "PostgreSQL", icon: "postgresql", color: "#4169E1" },
  { label: "Tailwind", icon: "tailwindcss", color: "#06B6D4" },
];

export default function SignalStrip({ compact = false }: { compact?: boolean }) {
  return (
    <>
      <div className="trust-panel">
        <div className="trust-panel__inner flex flex-col gap-8 px-6 py-12 md:flex-row md:items-center md:gap-12 md:px-10 md:py-14">
          <p className="shrink-0 text-sm font-medium leading-snug text-white">
            Built with tools
            <br />
            trusted worldwide
          </p>
          <ul className="trust-logos" aria-label="Core technologies">
            {STACK.map(({ label, icon, color }) => (
              <li key={label}>
                <span
                  className="technology-logo"
                  style={{
                    backgroundColor: color,
                    maskImage: `url(${process.env.NEXT_PUBLIC_BASE_PATH || ""}/icons/${icon}.svg)`,
                    WebkitMaskImage: `url(${process.env.NEXT_PUBLIC_BASE_PATH || ""}/icons/${icon}.svg)`,
                  }}
                  aria-hidden="true"
                />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {!compact && (
        <section className="approach-section py-24 md:py-32" aria-labelledby="approach-heading">
          <div className="approach-section__inner">
            <div className="approach-head">
              <Reveal>
                <p className="text-xl font-medium text-brand md:text-2xl">My Approach</p>
                <h2 id="approach-heading" className="approach-title">
                  Smart Strategy
                  <br />
                  Clean Code
                  <br />
                  <span className="approach-title__accent">Meaningful Growth</span>
                </h2>
              </Reveal>
              <Reveal delay={100} className="approach-head__aside">
                <p>
                  I combine product thinking, design, and full-stack engineering to help your
                  business grow sustainably.
                </p>
                <div className="approach-head__cta">
                  <span>Let&apos;s build your product together</span>
                  <PillButton href="/contact" variant="green">
                    Get in touch
                  </PillButton>
                </div>
              </Reveal>
            </div>

            <div className="approach-bento">
              <Reveal className="approach-bento__item approach-bento__item--main">
                <article className="approach-card approach-card--main">
                  <div className="approach-card__art" aria-hidden="true">
                    <div className="approach-app">
                      <div className="approach-app__bar">
                        <span />
                        <span />
                        <span />
                        <i />
                      </div>
                      <div className="approach-app__body">
                        <div className="approach-app__side">
                          <b />
                          <i />
                          <i />
                          <i />
                        </div>
                        <div className="approach-app__main">
                          <div className="approach-app__heading">
                            <span />
                            <i />
                          </div>
                          <div className="approach-app__tiles">
                            <span />
                            <span />
                            <span />
                          </div>
                          <div className="approach-app__rows">
                            <span />
                            <span />
                            <span />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="approach-toast">
                      <span className="approach-toast__check">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      <span className="approach-toast__lines">
                        <i />
                        <i />
                      </span>
                    </div>
                    <div className="approach-chip">
                      <span />
                      <span />
                      <span />
                    </div>
                  </div>
                  <CardText {...CAPABILITIES[0]} n="01" />
                </article>
              </Reveal>

              <Reveal className="approach-bento__item" delay={80}>
                <article className="approach-card">
                  <CardText {...CAPABILITIES[1]} n="02" />
                  <ol className="approach-steps" aria-label="Process">
                    {["Idea", "Build", "Launch", "Refine"].map((step) => (
                      <li key={step} className={step === "Build" ? "is-active" : undefined}>
                        {step}
                      </li>
                    ))}
                  </ol>
                </article>
              </Reveal>

              <Reveal className="approach-bento__item" delay={160}>
                <article className="approach-card">
                  <CardText {...CAPABILITIES[2]} n="03" />
                  <div className="approach-bars" aria-hidden="true">
                    {[30, 44, 38, 58, 54, 74, 68, 100].map((height, index) => (
                      <span key={index} style={{ height: `${height}%` }} />
                    ))}
                  </div>
                  <div className="approach-legend" aria-hidden="true">
                    <span>Measure</span>
                    <span>Improve</span>
                  </div>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      )}
    </>
  );
}

function CardText({ n, title, text }: { n: string; title: string; text: string }) {
  return (
    <div className="approach-card__text">
      <span className="approach-card__num">{n}</span>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

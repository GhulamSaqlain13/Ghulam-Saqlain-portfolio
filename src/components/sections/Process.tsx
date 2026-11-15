"use client";

import { useEffect, useRef, useState } from "react";
import { MessageSquare, Target, Code2, Sparkles, Rocket } from "lucide-react";
import Reveal from "@/components/Reveal";

const STAGES = [
  {
    n: "01",
    title: "Understand",
    text: "We start with a conversation. I learn about your business, your goals, and the problem you're trying to solve. No jargon, just clarity.",
    icon: MessageSquare,
    color: "from-emerald-500/20 to-emerald-500/5",
  },
  {
    n: "02",
    title: "Define",
    text: "Together we map out the scope, features, and timeline. You'll know exactly what we're building and how long it will take.",
    icon: Target,
    color: "from-cyan-500/20 to-cyan-500/5",
  },
  {
    n: "03",
    title: "Build",
    text: "I design and develop your product with regular updates. You see progress, give feedback, and stay involved throughout.",
    icon: Code2,
    color: "from-violet-500/20 to-violet-500/5",
  },
  {
    n: "04",
    title: "Refine",
    text: "We test everything thoroughly. I optimize for speed, fix edge cases, and polish the details until it feels right.",
    icon: Sparkles,
    color: "from-amber-500/20 to-amber-500/5",
  },
  {
    n: "05",
    title: "Launch",
    text: "Your product goes live. I handle deployment, make sure everything runs smoothly, and provide support as you grow.",
    icon: Rocket,
    color: "from-rose-500/20 to-rose-500/5",
  },
];

function useScrollProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = rect.height + vh * 0.6;
      const passed = vh * 0.8 - rect.top;
      setProgress(Math.min(1, Math.max(0, passed / total)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return { ref, progress };
}

export default function Process() {
  const { ref, progress } = useScrollProgress<HTMLDivElement>();

  return (
    <section id="process" className="border-t border-border py-24 md:py-40">
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-10">
        <div className="mb-16 text-center md:mb-20">
          <Reveal>
            <p className="label-xs">How we will work</p>
            <h2 className="mx-auto mt-8 max-w-[16ch] text-[clamp(2.2rem,5vw,4rem)] font-bold leading-[0.95] tracking-[-0.04em]">
              From problem to <span className="text-accent">product.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-muted-foreground md:text-lg">
              A clear, collaborative process that keeps you in the loop from day one to launch day.
            </p>
          </Reveal>
        </div>

        <div ref={ref} className="relative">
          {/* Progress indicator - hidden on mobile for cleaner look */}
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-border/30 md:block" />
          <div
            className="absolute left-1/2 top-0 hidden w-px origin-top -translate-x-1/2 bg-accent/50 md:block"
            style={{ height: `${progress * 100}%` }}
          />

          <ol className="space-y-12 md:space-y-16">
            {STAGES.map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal as="li" key={s.n} delay={i * 60}>
                  <div
                    className={`process-card group relative grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 rounded-2xl border border-border/50 bg-gradient-to-br ${s.color} p-6 backdrop-blur-sm transition-all duration-300 hover:border-border hover:shadow-lg md:grid-cols-[1fr_auto_1fr] md:gap-x-10 md:p-8 ${
                      i % 2 === 0 ? "" : "md:[&>*:first-child]:order-3 md:[&>*:last-child]:order-1"
                    }`}
                  >
                    {/* Number side */}
                    <div
                      className={`flex items-start gap-4 md:items-center ${i % 2 === 0 ? "md:justify-end" : "md:justify-start"}`}
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-border/50 bg-background/50 text-accent transition-transform duration-300 group-hover:scale-110 md:h-14 md:w-14">
                        <Icon size={24} strokeWidth={1.5} />
                      </div>
                      <span className="text-[clamp(2.5rem,6vw,4rem)] font-bold leading-none tracking-[-0.06em] text-outline md:hidden">
                        {s.n}
                      </span>
                    </div>

                    {/* Center number (desktop) */}
                    <div className="hidden items-center justify-center md:flex">
                      <span className="text-[clamp(3rem,5vw,4.5rem)] font-bold leading-none tracking-[-0.06em] text-outline">
                        {s.n}
                      </span>
                    </div>

                    {/* Content side */}
                    <div
                      className={`mt-4 md:mt-0 md:self-center ${i % 2 === 0 ? "" : "md:text-right"}`}
                    >
                      <h3 className="text-xl font-bold tracking-[-0.02em] md:text-2xl">
                        {s.title}
                      </h3>
                      <p
                        className={`mt-3 text-sm leading-relaxed text-muted-foreground md:text-base ${i % 2 === 0 ? "md:max-w-md" : "md:ml-auto md:max-w-md"}`}
                      >
                        {s.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

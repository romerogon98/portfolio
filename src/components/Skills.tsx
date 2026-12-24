"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Category = { name: string; items: string[] };

const CATEGORIES: Category[] = [
  {
    name: "Visual Design",
    items: ["Figma", "Brand Direction", "Illustration", "Adobe Photoshop", "Adobe Illustrator"],
  },
  {
    name: "UX / UI Design",
    items: [
      "User Research",
      "Usability Testing",
      "Information Architecture",
      "Wireframing",
      "Responsive UI",
    ],
  },
  {
    name: "Product Design",
    items: [
      "User Flows",
      "Design Systems & Tokens",
      "Interactive Prototypes",
      "Accessibility & Contrast",
      "Developer Handoff",
    ],
  },
  { name: "Motion & 3D", items: ["Motion Graphics", "After Effects", "3D basics"] },
  {
    name: "AI-Assisted Design",
    items: ["Claude", "Claude Code", "Cursor", "OpenAI", "v0", "Sora"],
  },
  {
    name: "Bringing It to Code",
    items: ["Framer", "Webflow", "WordPress (Elementor)", "HTML & CSS", "React / Next.js", "GitHub"],
  },
];

export default function Skills() {
  const scope = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".skills-row", {
        autoAlpha: 0,
        y: 24,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: scope.current, start: "top 70%" },
      });
      gsap.from(".skills-intro > *", {
        autoAlpha: 0,
        y: 24,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: scope.current, start: "top 70%" },
      });

      // Pinned panel with overscroll (GSAP demo): once the section's bottom
      // meets the viewport's, it pins and shrinks/fades while the Footer slides
      // up over it (pinSpacing false, so the Footer keeps scrolling).
      gsap
        .timeline({
          scrollTrigger: {
            trigger: scope.current,
            start: "bottom bottom",
            end: "bottom top",
            pin: true,
            pinSpacing: false,
            scrub: true,
          },
        })
        .fromTo(scope.current, { scale: 1, opacity: 1 }, { scale: 0.7, opacity: 0.5, duration: 0.9 })
        .to(scope.current, { opacity: 0, duration: 0.1 });
    }, scope);

    return () => ctx.revert();
  }, []);

  // The accordion changes the section's height (500ms grid transition), which
  // moves the pin start — re-measure once it settles.
  useEffect(() => {
    const id = setTimeout(() => ScrollTrigger.refresh(), 520);
    return () => clearTimeout(id);
  }, [open]);

  return (
    <section
      ref={scope}
      id="skills"
      className="bg-black px-6 py-28 text-white sm:px-10 md:py-40"
    >
      <div className="grid gap-16 md:grid-cols-2 md:gap-12">
        {/* Left — statement */}
        <div className="skills-intro flex flex-col">
          <span className="font-mono text-xs uppercase tracking-widest text-white/40">
            (Skills)
          </span>
          {/* text-pretty avoids a lone last word; nowrap keeps "8 years" and
              "UX/UI" from splitting across lines. */}
          <h2 className="mt-6 max-w-md text-pretty text-[clamp(1.5rem,3.5vw,2.5rem)] font-normal leading-[1.1] tracking-[-0.03em]">
            Designer with <span className="whitespace-nowrap">8 years</span> in digital, working
            across <span className="text-accent-400">visual</span>,{" "}
            <span className="whitespace-nowrap text-accent-400">UX/UI</span> and{" "}
            <span className="text-accent-400">product</span> design.
          </h2>

        </div>

        {/* Right — accordion */}
        <div>
          {CATEGORIES.map((cat, i) => {
            const isOpen = open === i;
            return (
              <div
                key={cat.name}
                className="skills-row border-b border-white/12"
              >
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="group flex w-full items-center justify-between py-6 text-left"
                >
                  <span className="text-2xl font-normal tracking-[-0.02em] transition-transform duration-300 ease-out group-hover:-translate-y-0.5 sm:text-3xl">
                    {cat.name}
                  </span>
                  <span className="text-2xl text-white/50">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                <div
                  className="grid overflow-hidden transition-[grid-template-rows] duration-500 ease-out"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="min-h-0">
                    <ul className="flex flex-wrap gap-x-6 gap-y-2 pb-6 text-base text-white/55">
                      {cat.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { fadeUp, riseIn, springSnappy, staggerContainer, viewportOnce } from "../lib/motion";
import RevealHeading from "./ui/RevealHeading";
import SpotlightCard from "./ui/SpotlightCard";
import Magnetic from "./ui/Magnetic";

export default function ProjectsSection() {
  // Personal projects only. Company work at Anarish Innovations, including the
  // Android app, belongs in the experience timeline instead.
  const builds: {
    name: string;
    subtitle: string;
    status: string;
    desc: string;
    highlights: string[];
    tags: string[];
    link?: string;
    source?: string;
  }[] = [
    {
      name: "AuraHRMS",
      subtitle: "Human Resource Management System",
      status: "Beta",
      desc: "An HR platform for small companies covering employees, attendance, leave and reports, with an AI assistant that answers policy questions. In beta, with a pilot under discussion.",
      highlights: [
        "AI assistant built on the Gemini API, answering from the company policies an admin uploads (PDF, DOCX or text) and the employee's own leave and attendance data.",
        "FastAPI and PostgreSQL backend with JWT auth, separate admin and employee access, rate limiting and audit logs.",
        "Geofenced clock-in with selfie verification, break tracking and leave approvals.",
        "Automated tests on the backend and frontend, packaged with Docker."
      ],
      tags: ["Python", "FastAPI", "Gemini API", "PostgreSQL", "SQLAlchemy", "Next.js", "TypeScript", "Docker"],
      link: "https://aura-hr-three.vercel.app/",
      source: "https://github.com/aniigupta/AURA_HR"
    },
    {
      name: "AtEats",
      subtitle: "Full Stack Food Ordering Platform",
      status: "Personal project",
      desc: "A full-stack food ordering app with JWT auth, email verification, and role-based admin/user access, wired to Stripe payments with webhook confirmation.",
      highlights: [
        "Stripe payments confirmed by webhook, tested with 200+ transactions.",
        "Admin panel with full CRUD for restaurants, menus and orders.",
        "Zustand for global state and Zod for end-to-end schema validation across 30+ API endpoints.",
        "Mobile-first Tailwind UI on a reusable component architecture, scoring 90+ on Lighthouse."
      ],
      tags: ["MERN Stack", "TypeScript", "Next.js", "Redux", "Zustand", "Zod", "Stripe", "JWT"]
    }
  ];

  return (
    <section id="projects">
      <div className="tile tile-light">
        <div className="tile-inner">
          <motion.div
            className="mx-auto mb-12 max-w-2xl text-center"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <span className="eyebrow mb-3">Selected work</span>
            <RevealHeading text="Products I built end to end." className="display-lg mb-4 text-[#1d1d1f]" />
            <p className="lead text-[#333333]">
              From database schema to deployment, including the APIs and the interface.
            </p>
          </motion.div>

          <motion.div
            className="grid gap-5 md:grid-cols-2"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            {builds.map((build) => (
              <SpotlightCard key={build.name} variants={riseIn} className="surface-card flex flex-col p-8">
                <div className="mb-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="tagline text-[#1d1d1f]">{build.name}</h3>
                    <p className="caption mt-1 text-[#6e6e73]">{build.subtitle}</p>
                  </div>
                  <span className="chip shrink-0 cursor-default py-1.5 text-[12px]">{build.status}</span>
                </div>

                <p className="caption mb-6 text-[#333333]">{build.desc}</p>

                <ul className="mb-7 space-y-3">
                  {build.highlights.map((point) => (
                    <li key={point} className="caption flex gap-3 text-[#333333]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0066cc]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap gap-2">
                  {build.tags.map((tag) => (
                    <span key={tag} className="chip cursor-default py-1.5 text-[12px]">
                      {tag}
                    </span>
                  ))}
                </div>

                {(build.link || build.source) && (
                  <div className="mt-7 flex flex-wrap gap-3">
                {build.link && (
                  <Magnetic className="w-fit" strength={0.4} max={11}>
                    <motion.a
                      href={build.link}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View the live ${build.name} demo`}
                      className="btn-primary"
                      whileTap={{ scale: 0.95 }}
                      transition={springSnappy}
                    >
                      Live demo
                    </motion.a>
                  </Magnetic>
                )}
                {build.source && (
                  <a
                    href={build.source}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View the ${build.name} source code on GitHub`}
                    className="btn-secondary"
                  >
                    Source code
                  </a>
                )}
                  </div>
                )}
              </SpotlightCard>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

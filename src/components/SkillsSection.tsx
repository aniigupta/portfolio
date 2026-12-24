"use client";
import { motion } from "framer-motion";
import { Brain, Database, Globe, Layout, Terminal, Wrench } from "lucide-react";
import { chipIn, fadeUp, riseIn, staggerChips, staggerContainer, viewportOnce } from "../lib/motion";
import RevealHeading from "./ui/RevealHeading";
import SpotlightCard from "./ui/SpotlightCard";

export default function SkillsSection() {
  const categories = [
    { label: "AI / LLM", icon: Brain, skills: ["OpenAI API", "Gemini API", "LangGraph", "LangChain", "RAG", "Prompt Engineering", "LLM Data Extraction"] },
    { label: "Frontend & Mobile", icon: Layout, skills: ["React.js", "Next.js", "Angular", "Android", "Jetpack Compose", "Tailwind CSS", "Redux", "Zustand", "Zod", "Styled-Components", "Figma"] },
    { label: "Backend", icon: Terminal, skills: ["FastAPI", "Node.js", "Express.js", "REST APIs", "Strapi CMS"] },
    { label: "Languages", icon: Globe, skills: ["Python", "TypeScript", "JavaScript", "SQL", "Kotlin", "C++"] },
    { label: "Databases", icon: Database, skills: ["PostgreSQL", "MongoDB", "MySQL", "Supabase", "Firebase"] },
    { label: "DevOps & Cloud", icon: Wrench, skills: ["Docker", "Contabo VPS", "Railway", "Render", "Git / GitHub", "Cloudinary", "CI/CD"] }
  ];

  return (
    <section className="tile tile-parchment">
      <div className="tile-inner">
        <motion.div
          className="mb-12 text-center"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <span className="eyebrow mb-3">Expertise</span>
          <RevealHeading text="Skills and tools." className="display-lg text-[#1d1d1f]" />
        </motion.div>

        <motion.div
          className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {categories.map((cat) => (
            <SpotlightCard key={cat.label} variants={riseIn} className="surface-card group p-6">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-[8px] bg-[#f5f5f7] text-[#1d1d1f] transition-transform duration-500 ease-out group-hover:scale-110">
                  <cat.icon className="h-[18px] w-[18px]" />
                </div>
                <h3 className="caption-strong text-[#1d1d1f]">{cat.label}</h3>
              </div>

              <motion.div
                className="flex flex-wrap gap-2"
                variants={staggerChips}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
              >
                {cat.skills.map((skill) => (
                  <motion.span key={skill} variants={chipIn} className="chip cursor-default py-1.5 font-mono text-[12px]">
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
            </SpotlightCard>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

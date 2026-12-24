"use client";
import { motion } from "framer-motion";
import { ArrowRight, Bot, Brain, Bug, Cpu, FileText, Layout, Search, Terminal, Workflow, Zap } from "lucide-react";
import { chipIn, fadeUp, riseIn, staggerChips, staggerContainer, viewportOnce } from "../lib/motion";
import RevealHeading from "./ui/RevealHeading";
import SpotlightCard from "./ui/SpotlightCard";

export default function AIWorkflowsSection() {
  const coreCapabilities = [
    {
      icon: Terminal,
      title: "Prompt Engineering",
      desc: "Writing prompts with the right context and examples, then checking the output against real cases."
    },
    {
      icon: Workflow,
      title: "Agentic Workflows",
      desc: "Using Cursor and Antigravity agents for debugging and first drafts of features."
    },
    {
      icon: Cpu,
      title: "MCP & RAG",
      desc: "Connecting LLMs to local repos and documentation so answers are based on the real code."
    }
  ];

  const usageItems = [
    { icon: Zap, label: "Rapid Prototyping", detail: "First versions of screens and features with v0." },
    { icon: Bug, label: "Agentic Debugging", detail: "Reading stack traces and narrowing down causes." },
    { icon: Search, label: "Deep Research", detail: "Comparing libraries and reading release notes." },
    { icon: Layout, label: "UI Inspiration", detail: "Exploring layouts before building a component." },
    { icon: FileText, label: "Auto-Docs", detail: "First drafts of READMEs and API docs." },
    { icon: Brain, label: "Design Validation", detail: "A second opinion on schemas and architecture." }
  ];

  const tools = [
    "Cursor", "Antigravity", "GitHub Copilot", "Codex", "Gemini", "GPT", "Grok", "v0", "Stitch", "MCP"
  ];

  const cycle = [
    "Gather context",
    "Draft with an agent",
    "Test edge cases",
    "Review it myself"
  ];

  return (
    <section id="ai-workflows" className="tile tile-dark">
      <div className="tile-inner">
        <motion.div
          className="mx-auto mb-14 max-w-3xl text-center"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <span className="eyebrow mb-3">How I use AI tools</span>
          <RevealHeading text="AI in my workflow." className="display-lg mb-5 text-white" />
          <p className="body-copy text-[#cccccc]">
            I use AI coding tools every day for drafting, debugging and research, so I can spend more time on
            architecture. I review and test everything before it ships.
          </p>
        </motion.div>

        <motion.div
          className="mb-16 grid gap-5 md:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {coreCapabilities.map((cap) => (
            <SpotlightCard key={cap.title} variants={riseIn} tone="dark" className="surface-card group p-8">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-[11px] bg-white/[0.08] text-white transition-colors duration-300 group-hover:bg-white/[0.14]">
                <cap.icon className="h-5 w-5" />
              </div>
              <h3 className="tagline mb-3 text-white">{cap.title}</h3>
              <p className="caption text-[#cccccc]">{cap.desc}</p>
            </SpotlightCard>
          ))}
        </motion.div>

        <div className="grid items-start gap-8 lg:grid-cols-12">
          <motion.div
            className="lg:col-span-7"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <h3 className="tagline mb-6 flex items-center gap-2.5 text-white">
              <Bot className="h-5 w-5 text-[#2997ff]" /> Where it helps
            </h3>

            <motion.div
              className="grid gap-4 sm:grid-cols-2"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              {usageItems.map((item) => (
                <SpotlightCard key={item.label} variants={riseIn} tone="dark" className="surface-card group p-6">
                  <div className="mb-2.5 flex items-center gap-2.5">
                    <item.icon className="h-4 w-4 text-[#2997ff] transition-transform duration-500 ease-out group-hover:scale-110" />
                    <span className="caption-strong text-white">{item.label}</span>
                  </div>
                  <p className="fine-print leading-relaxed text-[#cccccc]">{item.detail}</p>
                </SpotlightCard>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            className="lg:col-span-5"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <SpotlightCard tone="dark" className="surface-card p-8" lift={false}>
              <h3 className="tagline mb-5 flex items-center gap-2.5 text-white">
                <Zap className="h-5 w-5 text-[#2997ff]" /> Tools I use
              </h3>

              <motion.div
                className="mb-8 flex flex-wrap gap-2"
                variants={staggerChips}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
              >
                {tools.map((tool) => (
                  <motion.span key={tool} variants={chipIn} className="chip cursor-default py-1.5 text-[12px]">
                    {tool}
                  </motion.span>
                ))}
              </motion.div>

              <div className="rounded-[11px] bg-white/[0.04] p-6">
                <h4 className="caption-strong mb-5 flex items-center gap-2 text-[#cccccc]">
                  <Workflow className="h-3.5 w-3.5" /> AI workflow cycle
                </h4>

                <motion.ol
                  className="space-y-1"
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOnce}
                >
                  {cycle.map((step, i) => (
                    <motion.li
                      key={step}
                      variants={fadeUp}
                      className="group flex items-center gap-3 rounded-[8px] px-2 py-2 transition-colors hover:bg-white/[0.05]"
                    >
                      <span className="fine-print flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/20 text-white">
                        {i + 1}
                      </span>
                      <span className="caption text-[#cccccc]">{step}</span>
                      {i < cycle.length - 1 && (
                        <ArrowRight className="ml-auto h-3 w-3 shrink-0 text-white/30 transition-transform duration-300 group-hover:translate-x-0.5" />
                      )}
                    </motion.li>
                  ))}
                </motion.ol>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

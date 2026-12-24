"use client";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Code, Gauge, Image as ImageIcon, LineChart } from "lucide-react";
import { useEffect, useRef } from "react";
import { fadeUp, riseIn, staggerContainer, viewportOnce } from "../lib/motion";
import { SITE_URL } from "../lib/site";
import Counter from "./ui/Counter";
import RevealHeading from "./ui/RevealHeading";
import SpotlightCard from "./ui/SpotlightCard";

const RADIUS = 45;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

// Lighthouse 12, mobile, median of three runs on the live site, 24 December 2026.
// Re-measure before changing these: visitors can check them with the link below.
const SCORE = 90;
const OTHER_SCORES = [
  { label: "Accessibility", value: 100 },
  { label: "Best practices", value: 100 },
  { label: "SEO", value: 100 },
];

/**
 * Lighthouse gauge. Anime.js runs the arc sweep and the score count-up on one
 * timeline, so the number and the ring land on the score at exactly the same moment -
 * the reason this is worth a second animation library rather than two
 * independent tweens drifting apart.
 */
const LighthouseRing = () => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const arcRef = useRef<SVGCircleElement>(null);
  const scoreRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(wrapperRef, { once: true, margin: "-60px" });
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isInView) return;
    const arc = arcRef.current;
    const score = scoreRef.current;
    if (!arc || !score) return;

    const endOffset = CIRCUMFERENCE * (1 - SCORE / 100);

    if (prefersReducedMotion) {
      arc.style.strokeDashoffset = String(endOffset);
      score.textContent = String(SCORE);
      return;
    }

    let cancelled = false;
    const counter = { value: 0 };

    import("animejs").then(({ createTimeline, utils }) => {
      if (cancelled || !arcRef.current) return;

      createTimeline({ defaults: { duration: 2100, ease: "outExpo" } })
        .add(arcRef.current, { strokeDashoffset: [CIRCUMFERENCE, endOffset] }, 0)
        .add(
          counter,
          {
            value: SCORE,
            onUpdate: () => {
              if (scoreRef.current) scoreRef.current.textContent = String(utils.round(counter.value, 0));
            },
            onComplete: () => {
              if (scoreRef.current) scoreRef.current.textContent = String(SCORE);
            },
          },
          0
        );
    });

    return () => {
      cancelled = true;
    };
  }, [isInView, prefersReducedMotion]);

  return (
    <div ref={wrapperRef} className="relative flex h-44 w-44 items-center justify-center">
      <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r={RADIUS} fill="none" stroke="#f0f0f0" strokeWidth="6" />
        <circle
          ref={arcRef}
          cx="50"
          cy="50"
          r={RADIUS}
          fill="none"
          stroke="#0066cc"
          strokeWidth="6"
          strokeLinecap="round"
          style={{ strokeDasharray: CIRCUMFERENCE, strokeDashoffset: CIRCUMFERENCE }}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="hero-display text-[#1d1d1f]" aria-label={`Lighthouse performance score ${SCORE}`}>
          <span ref={scoreRef}>0</span>
        </span>
        <span className="caption mt-1 text-[#6e6e73]">Performance</span>
      </div>
    </div>
  );
};

export default function PerformanceSection() {
  const vectors = [
    { icon: Gauge, title: "Core Web Vitals", desc: "Measuring load, layout shift and input delay, then fixing the largest cause first." },
    { icon: ImageIcon, title: "Images", desc: "Correct sizes, modern formats and fixed dimensions with next/image and Cloudinary." },
    { icon: Code, title: "Code splitting", desc: "Loading sections and libraries only when they are needed." },
    { icon: LineChart, title: "Technical SEO", desc: "Page metadata, a sitemap and structured data that search engines can read." }
  ];

  return (
    <section id="performance" className="tile tile-light">
      <div className="tile-inner">
        <motion.div
          className="mx-auto mb-14 max-w-3xl text-center"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <span className="eyebrow mb-3">Performance</span>
          <RevealHeading text="How this site scores." className="display-lg mb-5 text-[#1d1d1f]" />
          <p className="lead text-[#333333]">
            These are this site&apos;s own Lighthouse scores on mobile, measured in December 2026.{" "}
            <a
              href={`https://pagespeed.web.dev/analysis?url=${encodeURIComponent(SITE_URL)}`}
              target="_blank"
              rel="noreferrer"
              className="text-[#0066cc] underline underline-offset-4"
            >
              Run the test yourself
            </a>
          </p>
        </motion.div>

        <motion.div
          className="mb-14 grid gap-5 lg:grid-cols-12"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <SpotlightCard
            variants={riseIn}
            lift={false}
            className="surface-card flex flex-col items-center justify-center p-10 text-center lg:col-span-5"
          >
            <LighthouseRing />
          </SpotlightCard>

          <div className="grid gap-5 sm:grid-cols-3 lg:col-span-7">
            {OTHER_SCORES.map(({ label, value }) => (
              <SpotlightCard
                key={label}
                variants={riseIn}
                className="surface-card flex flex-col items-center justify-center p-6 text-center"
              >
                <span className="hero-display mb-2 text-[#1d1d1f]">
                  <Counter value={value} />
                </span>
                <span className="caption-strong text-[#1d1d1f]">{label}</span>
              </SpotlightCard>
            ))}
          </div>
        </motion.div>

        <RevealHeading text="What I optimize." as="h3" className="display-md mb-10 text-center text-[#1d1d1f]" />

        <motion.div
          className="flex flex-wrap justify-center gap-5"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {vectors.map((vec) => (
            <SpotlightCard key={vec.title} variants={riseIn} className="surface-card group min-w-[17rem] flex-1 p-6">
              <vec.icon className="mb-4 h-5 w-5 text-[#0066cc] transition-transform duration-500 ease-out group-hover:scale-110" />
              <h4 className="caption-strong mb-2 text-[#1d1d1f]">{vec.title}</h4>
              <p className="caption text-[#333333]">{vec.desc}</p>
            </SpotlightCard>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

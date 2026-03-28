import { motion } from "motion/react";
import { PageTransition } from "../components/PageTransition";
import { ScrollReveal } from "../components/ScrollReveal";

const linkedInUrl = "https://www.linkedin.com/in/jeevangeorgejohn/";

const experiences = [
  {
    id: 1,
    date: "OCT 2025 — PRESENT",
    title: "Creative Content Lead",
    org: "GOOGLE DEVELOPER GROUPS",
    desc: "Leading the visual narrative and content strategy for the Google Developer Groups chapter, bridging tech with high-end aesthetic communication.",
    side: "right",
    highlight: true,
  },
  {
    id: 2,
    date: "NOV 2025 — JAN 2026",
    title: "AI Intern",
    org: "INFOSYS SPRINGBOARD",
    desc: "Diving deep into neural architectural and machine learning implementations, focused on high-performance model optimization.",
    side: "left",
    highlight: true,
  },
  {
    id: 3,
    date: "2024 — 2025",
    title: "Creative Content Team",
    org: "IEEE STUDENT BRANCH CEC",
    desc: "Collaborated in orchestrating tech events, creating visual identities that merge engineering precision with creative flair.",
    side: "right",
    highlight: false,
  },
  {
    id: 4,
    date: "2024-25",
    title: "Design Team",
    org: "ARC CEC",
    desc: "Redesigning professional networking through digital interface design and brand consistency across diverse institutional touchpoints.",
    side: "left",
    highlight: false,
  },
  {
    id: 5,
    date: "FOUNDATION",
    title: "School Captain",
    org: "KENDRIYA VIDYALAYA",
    desc: "Where leadership first began — Managing school dynamics, coordinating large-scale assemblies, and representing the student voice.",
    side: "right",
    highlight: false,
  },
];

const volunteering = [
  { title: "Huddle Global", org: "KERALA & STARTUP MISSION" },
  { title: "Agri/Next Summit", org: "KERALA & STARTUP MISSION" },
  { title: "IEDC Startup Summit", org: "INNOVATION & ENTREPRENEURSHIP" },
  { title: "GameCon", org: "CONTENT WRITER" },
];

export function Journey() {
  return (
    <PageTransition>
      {/* Header */}
      <section className="pt-28 pb-16 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex items-center gap-3 mb-6"
              >
                <span className="w-6 h-[1px] bg-[#00ff88]" />
                <span
                  style={{ fontFamily: "'Space Mono', monospace" }}
                  className="text-[#00ff88] text-[10px] tracking-[0.3em]"
                >
                  ARCHIVE 2023-2026
                </span>
              </motion.div>

              <motion.a
                href={linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="text-[clamp(40px,8vw,96px)] font-black text-white uppercase leading-[0.9] inline-block hover:text-[#00ff88] transition-colors"
              >
                JOURNEY &<br />
                PULSE.
              </motion.a>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="text-gray-400 text-sm leading-relaxed max-w-sm lg:pb-2"
            >
              Tracing the evolution of a creative technologist. A chronological map of leadership,
              engineering, and visual intelligence.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-12 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto relative">
          {/* Center line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-[#00ff88]/40 via-[#1a2e1a] to-transparent transform -translate-x-1/2" />

          <div className="flex flex-col gap-12 lg:gap-0">
            {experiences.map((exp, i) => (
              <ScrollReveal key={exp.id} delay={i * 0.1}>
                <div
                  className={`relative grid grid-cols-1 lg:grid-cols-2 lg:gap-8 ${
                    exp.side === "right" ? "" : ""
                  } mb-4 lg:mb-0`}
                >
                  {/* Left side */}
                  <div
                    className={`${
                      exp.side === "right" ? "lg:text-right lg:pr-12" : "lg:pl-12 lg:order-2"
                    } flex flex-col justify-center py-6 lg:py-10`}
                  >
                    {exp.side === "left" ? (
                      <>
                        <span
                          style={{ fontFamily: "'Space Mono', monospace" }}
                          className={`text-[10px] tracking-[0.3em] mb-2 ${
                            exp.highlight ? "text-[#00ff88]" : "text-gray-500"
                          }`}
                        >
                          {exp.date}
                        </span>
                        <h3 className="text-white font-bold text-lg mb-1">{exp.title}</h3>
                        <p
                          style={{ fontFamily: "'Space Mono', monospace" }}
                          className="text-gray-500 text-[9px] tracking-widest mb-3"
                        >
                          {exp.org}
                        </p>
                        <p className="text-gray-400 text-xs leading-relaxed">{exp.desc}</p>
                      </>
                    ) : (
                      <div className="hidden lg:flex justify-end items-center">
                        <span className="text-gray-600 text-xs tracking-wider" />
                      </div>
                    )}
                  </div>

                  {/* Timeline dot */}
                  <div className="hidden lg:flex absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
                    <motion.div
                      whileInView={{ scale: [0, 1.3, 1] }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4 }}
                      className={`w-3 h-3 rounded-full border-2 ${
                        exp.highlight
                          ? "bg-[#00ff88] border-[#00ff88]"
                          : "bg-[#070d07] border-[#1a2e1a]"
                      }`}
                    />
                  </div>

                  {/* Right side */}
                  <div
                    className={`${
                      exp.side === "right" ? "lg:pl-12" : "lg:order-1 lg:text-right lg:pr-12"
                    } flex flex-col justify-center py-6 lg:py-10`}
                  >
                    {exp.side === "right" ? (
                      <>
                        <span
                          style={{ fontFamily: "'Space Mono', monospace" }}
                          className={`text-[10px] tracking-[0.3em] mb-2 ${
                            exp.highlight ? "text-[#00ff88]" : "text-gray-500"
                          }`}
                        >
                          {exp.date}
                        </span>
                        <h3 className="text-white font-bold text-lg mb-1">{exp.title}</h3>
                        <p
                          style={{ fontFamily: "'Space Mono', monospace" }}
                          className="text-gray-500 text-[9px] tracking-widest mb-3"
                        >
                          {exp.org}
                        </p>
                        <p className="text-gray-400 text-xs leading-relaxed">{exp.desc}</p>
                      </>
                    ) : (
                      <div className="hidden lg:block" />
                    )}
                  </div>
                </div>

                {/* Mobile layout - show content regardless of side */}
                <div className="lg:hidden border-l-2 border-[#1a2e1a] pl-5 py-2 -mt-10">
                  <span
                    style={{ fontFamily: "'Space Mono', monospace" }}
                    className={`text-[10px] tracking-[0.3em] mb-1 block ${
                      exp.highlight ? "text-[#00ff88]" : "text-gray-500"
                    }`}
                  >
                    {exp.date}
                  </span>
                  <h3 className="text-white font-bold text-base mb-1">{exp.title}</h3>
                  <p
                    style={{ fontFamily: "'Space Mono', monospace" }}
                    className="text-gray-500 text-[9px] tracking-widest mb-2"
                  >
                    {exp.org}
                  </p>
                  <p className="text-gray-400 text-xs leading-relaxed">{exp.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Volunteering */}
      <section className="py-20 border-t border-[#1a2e1a]/60 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-[1px] bg-[#00ff88]" />
              <span
                style={{ fontFamily: "'Space Mono', monospace" }}
                className="text-[#00ff88] text-[10px] tracking-[0.3em]"
              >
                COMMUNITY IMPACT
              </span>
            </div>
            <h2 className="text-[clamp(28px,6vw,72px)] font-black text-[#00ff88] uppercase leading-tight mb-14">
              VOLUNTEERING &<br />
              COMMUNITY
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {volunteering.map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.1}>
                <motion.a
                  href={linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -4, borderColor: "rgba(0,255,136,0.4)" }}
                  transition={{ duration: 0.25 }}
                  className="border border-[#1a2e1a]/60 p-5 bg-[#0d170d]/40 block"
                >
                  <h4 className="text-white text-sm font-bold mb-2">{item.title}</h4>
                  <p
                    style={{ fontFamily: "'Space Mono', monospace" }}
                    className="text-gray-600 text-[9px] tracking-widest"
                  >
                    {item.org}
                  </p>
                </motion.a>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

import { motion, useInView } from "motion/react";
import { Link } from "react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { PageTransition } from "../components/PageTransition";
import { ScrollReveal } from "../components/ScrollReveal";

const stats = [
  { value: "500+", label: "HOURS OF CODING"},
  { value: "98.4%", label: "WORK PRECISION AVERAGE" },
  { value: "10+", label: "CORE PROJECT FRAMEWORKS" },
];

const projects = [
  {
    id: 1,
    tag: "MACHINE LEARNING",
    category: "COMPUTER VISION",
    title: "AI Transfer IQ",
    desc: "A real-time object detection and spatial awareness framework built for autonomous robotic systems, optimizing latency for edge computing.",
    img: "https://images.unsplash.com/photo-1677212004257-103cfa6b59d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600",
    href: "/projects",
  },
  {
    id: 2,
    tag: "PREDICTIVE AI",
    category: "FINANCE",
    title: "Neural Loan Predictor",
    desc: "Automated risk assessment system using ensemble methods and historical data mapping to predict approval rates with 98.4% precision.",
    img: "https://images.unsplash.com/photo-1647067517631-aa36cda58a17?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600",
    href: "/projects",
  },
];

const philosophy = [
  {
    num: "01",
    title: "Precision Control",
    desc: "Calibrating model architecture through rigorous testing and fine-tuning within foundational settings.",
  },
  {
    num: "02",
    title: "Visual Narrative",
    desc: "Translating complex neural processes into actionable visual data that informs decision-making.",
  },
  {
    num: "03",
    title: "Scalable Integrity",
    desc: "Building pipelines that maintain data fidelity and performance under resource-constrained environments.",
  },
];

const techStack = ["PYTORCH", "TENSORFLOW", "PYTHON", "OPENCV", "SCIKIT-LEARN", "FAST API"];

export function Home() {
  const statsRef = useRef(null);
  const statsInView = useInView(statsRef, { once: true, margin: "-100px" });

  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col justify-center px-6 lg:px-8 pt-20">
        <div className="max-w-7xl mx-auto w-full">
          {/* Tag */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center gap-3 mb-8 mt-4 lg:mt-6"
          >
            <span className="w-6 h-[1px] bg-[#00ff88]" />
            <span
              style={{ fontFamily: "'Space Mono', monospace" }}
              className="text-[#00ff88] text-[10px] tracking-[0.3em]"
            >
              ARTIFICIAL INTELLIGENCE ENGINEEER
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(60px,12vw,160px)] leading-[0.88] font-black text-white uppercase tracking-tight mb-8"
          >
            JEEVAN
            <br />
            GEORGE
            <br />
            JOHN
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="text-gray-400 text-sm max-w-xs mb-10 leading-relaxed"
          >
           A Computer Science Engineering student specializing in AI and Machine Learning, focused on building scalable, user-centric web applications and intelligent systems with a strong foundation in modern development frameworks and problem-solving.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap gap-4 mb-8"
          >
            <Link to="/projects">
              <motion.button
                whileHover={{ scale: 1.03, backgroundColor: "#00cc6e" }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 px-6 py-3 bg-[#00ff88] text-[#070d07] text-xs tracking-[0.2em] font-bold transition-all duration-200"
              >
                EXPLORE PROJECTS
                <ArrowRight size={12} />
              </motion.button>
            </Link>
            <Link to="/journey">
              <motion.button
                whileHover={{ scale: 1.03, borderColor: "#00ff88", color: "#00ff88" }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 px-6 py-3 border border-gray-600 text-gray-300 text-xs tracking-[0.2em] font-bold transition-all duration-200"
              >
                VIEW EXPERIENCE
              </motion.button>
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="w-[1px] h-10 bg-gradient-to-b from-[#00ff88] to-transparent"
          />
        </motion.div>
      </section>

      {/* Stats Section */}
      <section ref={statsRef} className="py-16 border-t border-[#1a2e1a]/60">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={statsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="flex flex-col gap-2"
              >
                <span className="text-[clamp(36px,5vw,56px)] font-black text-[#00ff88] leading-none">
                  {stat.value}
                </span>
                <span
                  style={{ fontFamily: "'Space Mono', monospace" }}
                  className="text-gray-500 text-[10px] tracking-[0.25em]"
                >
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Intelligence */}
      <section className="py-20 border-t border-[#1a2e1a]/60">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <ScrollReveal>
              <h2 className="text-[clamp(32px,5vw,56px)] font-black text-white leading-tight">
                Selected
                <br />
                Intelligence
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.1} direction="right">
              <Link
                to="/projects"
                className="hidden md:flex items-center gap-2 text-gray-500 text-[11px] tracking-widest hover:text-[#00ff88] transition-colors"
              >
                <span style={{ fontFamily: "'Space Mono', monospace" }}>EXPLORE ALL PROJECTS</span>
                <ArrowRight size={12} />
              </Link>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project, i) => (
              <ScrollReveal key={project.id} delay={i * 0.15}>
                <Link to={project.href}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.3 }}
                    className="group relative overflow-hidden border border-[#1a2e1a]/60 bg-[#0d170d]/60 h-72"
                  >
                    {/* Background image */}
                    <div
                      className="absolute inset-0 bg-cover bg-center opacity-30 group-hover:opacity-40 transition-opacity duration-500 group-hover:scale-105 transition-transform duration-700"
                      style={{ backgroundImage: `url(${project.img})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070d07] via-[#070d07]/60 to-transparent" />

                    {/* Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <div className="flex gap-2 mb-3">
                        <span
                          style={{ fontFamily: "'Space Mono', monospace" }}
                          className="text-[#00ff88] text-[9px] tracking-widest border border-[#00ff88]/30 px-2 py-0.5"
                        >
                          {project.tag}
                        </span>
                        <span
                          style={{ fontFamily: "'Space Mono', monospace" }}
                          className="text-gray-500 text-[9px] tracking-widest border border-gray-700 px-2 py-0.5"
                        >
                          {project.category}
                        </span>
                      </div>
                      <h3 className="text-white text-xl font-bold mb-2 group-hover:text-[#00ff88] transition-colors duration-300">
                        {project.title}
                      </h3>
                      <p className="text-gray-400 text-xs leading-relaxed line-clamp-2">
                        {project.desc}
                      </p>
                    </div>

                    {/* Arrow */}
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      whileHover={{ opacity: 1, x: 0 }}
                      className="absolute top-4 right-4"
                    >
                      <ArrowUpRight size={18} className="text-[#00ff88]" />
                    </motion.div>
                  </motion.div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Engineering Philosophy */}
      <section className="py-20 border-t border-[#1a2e1a]/60">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left */}
            <div>
              <ScrollReveal>
                <h2 className="text-[clamp(32px,5vw,52px)] font-black text-white leading-tight mb-12">
                  Engineering
                  <br />
                  Philosophy
                </h2>
              </ScrollReveal>

              <div className="flex flex-col gap-8">
                {philosophy.map((item, i) => (
                  <ScrollReveal key={item.num} delay={i * 0.1}>
                    <motion.div
                      whileHover={{ x: 6 }}
                      transition={{ duration: 0.25 }}
                      className="flex gap-6 group cursor-default"
                    >
                      <span
                        style={{ fontFamily: "'Space Mono', monospace" }}
                        className="text-[#00ff88]/40 text-xs pt-1 flex-shrink-0 group-hover:text-[#00ff88] transition-colors"
                      >
                        {item.num}
                      </span>
                      <div>
                        <h4 className="text-white text-sm font-semibold mb-1.5 group-hover:text-[#00ff88] transition-colors">
                          {item.title}
                        </h4>
                        <p className="text-gray-500 text-xs leading-relaxed">{item.desc}</p>
                      </div>
                    </motion.div>
                  </ScrollReveal>
                ))}
              </div>
            </div>

            {/* Right - Tech Stack */}
            <ScrollReveal direction="right" delay={0.2}>
              <div className="flex flex-col justify-center h-full">
                <span
                  style={{ fontFamily: "'Space Mono', monospace" }}
                  className="text-[#00ff88] text-[10px] tracking-[0.3em] mb-6"
                >
                  TECH STACK
                </span>
                <div className="flex flex-wrap gap-2">
                  {techStack.map((tech, i) => (
                    <motion.span
                      key={tech}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.07 }}
                      whileHover={{ borderColor: "#00ff88", color: "#00ff88" }}
                      style={{ fontFamily: "'Space Mono', monospace" }}
                      className="px-3 py-1.5 border border-[#1a2e1a] text-gray-400 text-[10px] tracking-widest cursor-default transition-colors duration-200"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>

                {/* Visual element */}
                <div className="mt-12 relative h-40 overflow-hidden border border-[#1a2e1a]/60">
                  <div
                    className="absolute inset-0 bg-cover bg-center opacity-20"
                    style={{
                      backgroundImage: `url(https://images.unsplash.com/photo-1677212004257-103cfa6b59d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600)`,
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#070d07] via-transparent to-[#070d07]" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span
                      style={{ fontFamily: "'Space Mono', monospace" }}
                      className="text-[#00ff88]/30 text-[9px] tracking-[0.4em]"
                    >
                      NEURAL ARCHITECTURE VISUALIZATION
                    </span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-28 border-t border-[#1a2e1a]/60">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="text-[clamp(28px,6vw,72px)] font-black text-white leading-tight mb-4">
              Building the future of
              <br />
              <span className="text-[#00ff88]">Cinematic Intelligence</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <Link to="/contact">
              <motion.button
                whileHover={{ scale: 1.04, letterSpacing: "0.28em" }}
                whileTap={{ scale: 0.96 }}
                transition={{ duration: 0.25 }}
                style={{ fontFamily: "'Space Mono', monospace" }}
                className="mt-10 inline-flex items-center gap-3 px-8 py-4 border-b-2 border-[#00ff88] text-white text-[11px] tracking-[0.25em] font-bold hover:text-[#00ff88] transition-colors duration-300"
              >
                START A COLLABORATION
                <ArrowRight size={14} />
              </motion.button>
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  );
}

import { motion } from "motion/react";
import { Link } from "react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageTransition } from "../components/PageTransition";
import { ScrollReveal } from "../components/ScrollReveal";

const projectRepoUrl = "https://github.com/Jeevoski";

const featuredProject = {
  title: "AI Transfer IQ",
  tag: "FEATURED PROJECT",
  desc: "A state-of-the-art transfer learning optimization framework designed to reduce training latency and computational overhead in large language models.",
  img: "https://images.unsplash.com/photo-1677212004257-103cfa6b59d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200",
  href: projectRepoUrl,
  cta: "EXPLORE TECHNICAL BREAKDOWN",
};

const projects = [
  {
    id: 1,
    title: "Loan Approval Prediction",
    tags: ["MACHINE LEARNING", "FINANCE"],
    desc: "Machine learning classification model achieving 84% accuracy in financial risk assessment using ensemble learning techniques.",
    img: "https://images.unsplash.com/photo-1647067517631-aa36cda58a17?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600",
    size: "large",
  },
  {
    id: 2,
    title: "Hridhaya AI",
    tags: ["MEDICAL AI"],
    desc: "Intelligent cardiac health monitoring system using deep learning for early anomaly detection.",
    img: "https://unsplash.com/photos/ZmSsO0lpjZI/download?force=true&w=900",
    size: "small-top",
  },
  {
    id: 3,
    title: "Traffic Detection",
    tags: ["YOLO", "COMPUTED VISION"],
    desc: "YOLOv8-based vehicle and pedestrian detection system designed for smart city infrastructure with sub-30ms inference time.",
    img: "https://unsplash.com/photos/tv3LDDk-FH0/download?force=true&w=900",
    size: "small-bottom",
  },
  {
    id: 4,
    title: "Weather Globe",
    tags: ["GLOBAL PREDICTION SYSTEM"],
    desc: "A global weather forecasting system using LSTM networks trained on 10 years of atmospheric data.",
    img: "https://images.unsplash.com/photo-1627857526744-2fc00f387343?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600",
    size: "full-width",
  },
];

export function Projects() {
  return (
    <PageTransition>
      {/* Header */}
      <section className="pt-28 pb-16 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center gap-3 mb-8"
          >
            <span className="w-6 h-[1px] bg-[#00ff88]" />
            <span
              style={{ fontFamily: "'Space Mono', monospace" }}
              className="text-[#00ff88] text-[10px] tracking-[0.3em]"
            >
              SELECTED WORKS
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(48px,10vw,120px)] font-black text-white uppercase leading-[0.9]"
          >
            ENGINEERING
            <br />
            <span className="text-gray-600">INTELLIGENCE</span>
          </motion.h1>
        </div>
      </section>

      {/* Featured Project */}
      <section className="px-6 lg:px-8 pb-8">
        <div className="max-w-7xl mx-auto">
          <motion.a
            href={featuredProject.href}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative overflow-hidden group"
          >
            {/* Image */}
            <div className="relative h-[50vh] md:h-[60vh] overflow-hidden">
              <img
                src={featuredProject.img}
                alt={featuredProject.title}
                className="w-full h-full object-cover opacity-40 group-hover:opacity-55 group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070d07] via-[#070d07]/50 to-[#070d07]/20" />
            </div>

            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
              <div className="flex items-center gap-2 mb-4">
                <span
                  style={{ fontFamily: "'Space Mono', monospace" }}
                  className="text-[#00ff88] text-[9px] tracking-[0.3em] border border-[#00ff88]/40 px-2 py-0.5"
                >
                  {featuredProject.tag}
                </span>
                <motion.div
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="w-1.5 h-1.5 rounded-full bg-[#00ff88]"
                />
              </div>

              <h2 className="text-[clamp(28px,5vw,64px)] font-black text-white mb-4 leading-tight">
                {featuredProject.title}
              </h2>
              <p className="text-gray-400 text-sm max-w-lg mb-6 leading-relaxed">
                {featuredProject.desc}
              </p>

              <motion.a
                href={featuredProject.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ x: 6 }}
                transition={{ duration: 0.2 }}
                className="inline-flex items-center gap-2 text-[#00ff88] text-xs tracking-widest"
                style={{ fontFamily: "'Space Mono', monospace" }}
              >
                {featuredProject.cta} <ArrowRight size={12} />
              </motion.a>
            </div>
          </motion.a>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="px-6 lg:px-8 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Top row: large left + 2 stacked right */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            {/* Loan Approval - large */}
            <ScrollReveal>
              <motion.a
                href={projectRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
                className="relative overflow-hidden group border border-[#1a2e1a]/60 h-64 md:h-80 block"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-30 group-hover:opacity-50 group-hover:scale-105 transition-all duration-700"
                  style={{ backgroundImage: `url(${projects[0].img})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070d07] via-[#070d07]/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex flex-wrap gap-1 mb-2">
                    {projects[0].tags.map((tag) => (
                      <span
                        key={tag}
                        style={{ fontFamily: "'Space Mono', monospace" }}
                        className="text-gray-400 text-[8px] tracking-widest border border-gray-700 px-2 py-0.5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-white font-bold text-lg group-hover:text-[#00ff88] transition-colors">
                    {projects[0].title}
                  </h3>
                  <p className="text-gray-500 text-xs mt-1 leading-relaxed line-clamp-2">
                    {projects[0].desc}
                  </p>
                </div>
              </motion.a>
            </ScrollReveal>

            {/* Right column: Hridhaya + Traffic stacked */}
            <div className="flex flex-col gap-4">
              {/* Hridhaya AI */}
              <ScrollReveal delay={0.1}>
                <motion.a
                  href={projectRepoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.3 }}
                  className="relative border border-[#1a2e1a]/60 bg-[#0d170d]/60 h-[120px] md:h-[148px] p-6 group overflow-hidden block"
                >
                  <div
                    className="absolute inset-0 bg-cover bg-center opacity-28 group-hover:opacity-45 group-hover:scale-105 transition-all duration-700"
                    style={{ backgroundImage: `url(${projects[1].img})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#070d07]/85 via-[#070d07]/60 to-[#070d07]/75" />
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-[#00ff88]/5 to-transparent" />
                  <div className="relative z-10 flex flex-col justify-between h-full">
                    <span
                      style={{ fontFamily: "'Space Mono', monospace" }}
                      className="text-[#00ff88] text-[9px] tracking-[0.3em]"
                    >
                      {projects[1].tags[0]}
                    </span>
                    <div>
                      <h3 className="text-white font-bold text-base group-hover:text-[#00ff88] transition-colors mb-1">
                        {projects[1].title}
                      </h3>
                      <div className="flex gap-1">
                        <span className="w-1 h-1 rounded-full bg-[#00ff88]" />
                        <span className="w-1 h-1 rounded-full bg-[#00ff88]/40" />
                      </div>
                    </div>
                  </div>
                </motion.a>
              </ScrollReveal>

              {/* Traffic Detection */}
              <ScrollReveal delay={0.2}>
                <motion.a
                  href={projectRepoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.3 }}
                  className="relative border border-[#1a2e1a]/60 bg-[#0d170d]/60 h-[120px] md:h-[148px] p-6 group overflow-hidden block"
                >
                  <div
                    className="absolute inset-0 bg-cover bg-center opacity-28 group-hover:opacity-45 group-hover:scale-105 transition-all duration-700"
                    style={{ backgroundImage: `url(${projects[2].img})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#070d07]/85 via-[#070d07]/60 to-[#070d07]/75" />
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-[#00ff88]/5 to-transparent" />
                  <div className="relative z-10 flex flex-col justify-between h-full">
                    <h3 className="text-white font-bold text-base group-hover:text-[#00ff88] transition-colors">
                      {projects[2].title}
                    </h3>
                    <div>
                      <p className="text-gray-500 text-[11px] leading-relaxed mb-2 line-clamp-2">
                        {projects[2].desc}
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {projects[2].tags.map((tag) => (
                          <span
                            key={tag}
                            style={{ fontFamily: "'Space Mono', monospace" }}
                            className="text-[#00ff88] text-[8px] tracking-widest border border-[#00ff88]/30 px-2 py-0.5"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.a>
              </ScrollReveal>
            </div>
          </div>

          {/* Weather Globe - full width */}
          <ScrollReveal delay={0.1}>
            <motion.a
              href={projectRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -3 }}
              transition={{ duration: 0.3 }}
              className="relative overflow-hidden group border border-[#1a2e1a]/60 h-48 block"
            >
              <div
                className="absolute inset-0 bg-cover bg-center opacity-30 group-hover:opacity-50 group-hover:scale-105 transition-all duration-700"
                style={{ backgroundImage: `url(${projects[3].img})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#070d07] via-transparent to-[#070d07]/40" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070d07]/80 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-6 flex items-end justify-between">
                <div>
                  <h3 className="text-white font-bold text-lg group-hover:text-[#00ff88] transition-colors mb-1">
                    {projects[3].title}
                  </h3>
                  <span
                    style={{ fontFamily: "'Space Mono', monospace" }}
                    className="text-gray-500 text-[9px] tracking-widest"
                  >
                    {projects[3].tags[0]}
                  </span>
                </div>
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="w-8 h-8 border border-[#00ff88]/40 rounded-full flex items-center justify-center"
                >
                  <ArrowUpRight size={12} className="text-[#00ff88]" />
                </motion.div>
              </div>
            </motion.a>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 border-t border-[#1a2e1a]/60 mt-8">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <ScrollReveal>
            <Link to="/contact">
              <motion.h2
                whileHover={{ color: "#00ff88" }}
                transition={{ duration: 0.3 }}
                className="text-[clamp(32px,7vw,96px)] font-black text-white uppercase tracking-tight cursor-pointer leading-none"
              >
                LET'S WORK TOGETHER
              </motion.h2>
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* Mini footer */}
      <div className="px-6 lg:px-8 pb-4">
        <div className="max-w-7xl mx-auto" />
      </div>
    </PageTransition>
  );
}

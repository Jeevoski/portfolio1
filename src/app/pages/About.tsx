import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { PageTransition } from "../components/PageTransition";
import { ScrollReveal } from "../components/ScrollReveal";

const profileImg =
  "https://image2url.com/r2/default/images/1774720303698-a156988d-fe29-4fa0-abe6-3c2a987d3010.jpeg"

const skills = [
  { category: "ML / AI", items: ["PyTorch", "TensorFlow", "Scikit-learn", "OpenCV", "Hugging Face"] },
  { category: "LANGUAGES", items: ["Python", "C++", "JavaScript", "SQL"] },
  { category: "TOOLS", items: ["Git", "Docker", "FastAPI", "Streamlit", "Jupyter"] },
];

export function About() {
  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="min-h-screen pt-16 grid grid-cols-1 lg:grid-cols-2">
        {/* Left: Photo + info */}
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-[60vh] lg:h-full overflow-hidden"
          >
            <img
              src={profileImg}
              alt="Jeevan George John"
              className="w-full h-full object-cover object-center grayscale"
              style={{
                mixBlendMode: "lighten",
                filter: "grayscale(1) contrast(1.34) brightness(1.12)",
                opacity: 0.97,
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 0%, black 14%, black 68%, transparent 100%)",
                maskImage:
                  "linear-gradient(to right, transparent 0%, black 14%, black 68%, transparent 100%)",
                WebkitMaskRepeat: "no-repeat",
                maskRepeat: "no-repeat",
              }}
            />

            {/* Info overlay */}
            <div className="absolute bottom-8 left-8 flex flex-col gap-5">
              <div>
                <p
                  style={{ fontFamily: "'Space Mono', monospace" }}
                  className="text-[#00ff88] text-[9px] tracking-[0.3em] mb-1"
                >
                 INSTITUTION
                </p>
                <p
                  style={{ fontFamily: "'Space Mono', monospace" }}
                  className="text-white text-xs tracking-wider"
                >
                  COLLEGE OF ENGINEERING CHENGANNUR
                </p>
              </div>
              <div>
                <p
                  style={{ fontFamily: "'Space Mono', monospace" }}
                  className="text-[#00ff88] text-[9px] tracking-[0.3em] mb-1"
                >
                  ROLE
                </p>
                <p
                  style={{ fontFamily: "'Space Mono', monospace" }}
                  className="text-white text-xs tracking-wider"
                >
                  2ND YEAR CSE AI&ML STUDENT(2024-2028 BATCH)
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right: Bio */}
        <div className="flex flex-col justify-center px-8 lg:px-16 py-16">
          {/* Tag */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center gap-3 mb-8"
          >
            <span className="w-6 h-[1px] bg-[#00ff88]" />
            <span
              style={{ fontFamily: "'Space Mono', monospace" }}
              className="text-[#00ff88] text-[10px] tracking-[0.3em]"
            >
              ABOUT
            </span>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(32px,4vw,64px)] font-black text-white leading-[1.0] mb-8"
          >
            I build
            <br />
            intelligent
            <br />
            systems that
            <br />
            solve{" "}
            <span className="text-[#00ff88]">
              real-
              <br />
              world
            </span>
            <br />
            problems.
          </motion.h1>

          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="flex flex-col gap-5 border-l-2 border-[#1a2e1a] pl-5 mb-10"
          >
            <p className="text-gray-300 text-sm leading-relaxed">
              Computer Science Engineering student specializing in Artificial Intelligence and Machine
              Learning with a strong interest in predictive modeling, computer vision, and data-driven
              problem solving.
            </p>
            <p className="text-gray-400 text-sm leading-relaxed">
              Actively seeking AI/ML or software development internships and hands-on technical roles
              to push the boundaries of synthetic intelligence.
            </p>
          </motion.div>

          {/* Resume Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65 }}
          >
            <motion.a
              href="https://drive.google.com/file/d/1fdhnpduKQHbCtRXBZZJT4Wt7DAnPSDLs/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-3 group"
            >
              <span
                style={{ fontFamily: "'Space Mono', monospace" }}
                className="text-white text-xs tracking-[0.25em] font-bold group-hover:text-[#00ff88] transition-colors"
              >
                DOWNLOAD RESUME
              </span>
              <motion.div
                whileHover={{ rotate: 45 }}
                transition={{ duration: 0.2 }}
                className="w-8 h-8 border border-[#00ff88] flex items-center justify-center"
              >
                <ArrowUpRight size={14} className="text-[#00ff88]" />
              </motion.div>
            </motion.a>
          </motion.div>

          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="mt-auto pt-10 flex justify-end"
          >
            <div className="flex items-center gap-2 px-3 py-1.5 border border-[#1a2e1a] bg-[#0d170d]/60">
              <motion.div
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="w-1.5 h-1.5 rounded-full bg-[#00ff88]"
              />
              <span
                style={{ fontFamily: "'Space Mono', monospace" }}
                className="text-[#00ff88] text-[9px] tracking-widest"
              >
                SYSTEMS ACTIVE
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-24 border-t border-[#1a2e1a]/60">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="text-[clamp(28px,4vw,48px)] font-black text-white mb-16">
              Technical Arsenal
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {skills.map((skillGroup, i) => (
              <ScrollReveal key={skillGroup.category} delay={i * 0.12}>
                <div className="border border-[#1a2e1a]/60 p-6 bg-[#0d170d]/40 hover:border-[#00ff88]/30 transition-colors duration-300">
                  <h3
                    style={{ fontFamily: "'Space Mono', monospace" }}
                    className="text-[#00ff88] text-[10px] tracking-[0.3em] mb-5"
                  >
                    {skillGroup.category}
                  </h3>
                  <ul className="flex flex-col gap-3">
                    {skillGroup.items.map((item, j) => (
                      <motion.li
                        key={item}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: j * 0.07 }}
                        className="flex items-center gap-3 text-gray-300 text-sm"
                      >
                        <span className="w-1 h-1 rounded-full bg-[#00ff88]/60 flex-shrink-0" />
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Github, Linkedin, Lock, ExternalLink } from "lucide-react";
import { PageTransition } from "../components/PageTransition";
import { ScrollReveal } from "../components/ScrollReveal";

const circuitImg =
  "https://images.unsplash.com/photo-1636979648933-6d06b1ce9ad7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800";

const syncMailHref =
  "mailto:jeevangeorgejohn2@gmail.com?subject=Book%20a%20Sync%20-%2015min%20Consultation&body=Hi%20Jeevan%2C%0A%0AI%20would%20like%20to%20book%20a%2015-minute%20tech%20consultation.%0A%0AName%3A%0AEmail%3A%0APreferred%20date%2Ftime%3A%0ATopic%3A%0A%0AThanks.";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [sent, setSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch("https://formsubmit.co/ajax/jeevangeorgejohn2@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `Portfolio Query from ${formData.name}`,
          _template: "table",
          _captcha: "false",
        }),
      });

      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error("Submission failed");
      }

      setSent(true);
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setSent(false), 4000);
    } catch {
      setError("Signal failed. Please try again or email directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageTransition>
      {/* Header */}
      <section className="pt-28 pb-12 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(40px,9vw,112px)] font-black uppercase leading-[0.9] mb-6"
          >
            <span className="text-white">INITIATE </span>
            <span className="text-[#00ff88]">CONTACT</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-gray-400 text-sm max-w-md leading-relaxed"
          >
            Let’s collaborate, build impactful ideas, and push the boundaries of technology together feel free to connect.
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-8 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left: Form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              <form onSubmit={handleSubmit} className="flex flex-col gap-0">
                {/* Name */}
                <div className="border-t border-[#1a2e1a]/80 pt-3 pb-4">
                  <label
                    style={{ fontFamily: "'Space Mono', monospace" }}
                    className="block text-gray-600 text-[9px] tracking-[0.3em] mb-2"
                  >
                    FULL NAME
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-transparent text-white text-sm outline-none border-none placeholder-gray-700 focus:placeholder-gray-600 transition-colors pb-1"
                    placeholder="Enter your name"
                    required
                  />
                </div>

                {/* Email */}
                <div className="border-t border-[#1a2e1a]/80 pt-3 pb-4">
                  <label
                    style={{ fontFamily: "'Space Mono', monospace" }}
                    className="block text-gray-600 text-[9px] tracking-[0.3em] mb-2"
                  >
                    EMAIL ADDRESS
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-transparent text-white text-sm outline-none border-none placeholder-gray-700 focus:placeholder-gray-600 transition-colors pb-1"
                    placeholder="your@email.com"
                    required
                  />
                </div>

                {/* Message */}
                <div className="border-t border-[#1a2e1a]/80 pt-3 pb-4">
                  <label
                    style={{ fontFamily: "'Space Mono', monospace" }}
                    className="block text-gray-600 text-[9px] tracking-[0.3em] mb-2"
                  >
                    TRANSMISSION BRIEF
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={5}
                    className="w-full bg-transparent text-white text-sm outline-none border-none placeholder-gray-700 focus:placeholder-gray-600 transition-colors resize-none pb-1"
                    placeholder="Describe your project or inquiry..."
                    required
                  />
                </div>

                <div className="border-t border-[#1a2e1a]/80 pt-5 flex items-center gap-6">
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.03, backgroundColor: "#00cc6e" }}
                    whileTap={{ scale: 0.97 }}
                    disabled={isSubmitting}
                    className="flex items-center gap-2 px-6 py-3 bg-[#00ff88] text-[#070d07] text-[11px] tracking-[0.2em] font-bold transition-colors duration-200"
                  >
                    {isSubmitting ? "SENDING..." : sent ? "SIGNAL SENT ✓" : "SEND SIGNAL"}
                    {!sent && !isSubmitting && <ArrowRight size={12} />}
                  </motion.button>

                  <span
                    style={{ fontFamily: "'Space Mono', monospace" }}
                    className={`text-[10px] tracking-wider ${error ? "text-red-400" : "text-gray-600"}`}
                  >
                    {error || "AVG. RESPONSE: 1.2MS"}
                  </span>
                </div>
              </form>
            </motion.div>

            {/* Right: Contact Info */}
            <div className="flex flex-col gap-8">
              <ScrollReveal delay={0.2}>
                <div>
                  <span
                    style={{ fontFamily: "'Space Mono', monospace" }}
                    className="text-[#00ff88] text-[10px] tracking-[0.3em] block mb-5"
                  >
                    BASE COORDINATES
                  </span>

                  <div className="flex flex-col gap-5">
                    <div>
                      <p
                        style={{ fontFamily: "'Space Mono', monospace" }}
                        className="text-gray-600 text-[9px] tracking-widest mb-1"
                      >
                        DIRECT LINE
                      </p>
                      <a
                        href="mailto:jeevangeorgejohn2@gmail.com"
                        className="text-white text-base font-semibold hover:text-[#00ff88] transition-colors"
                      >
                        jeevangeorgejohn2@gmail.com
                      </a>
                    </div>

                    <div>
                      <p
                        style={{ fontFamily: "'Space Mono', monospace" }}
                        className="text-gray-600 text-[9px] tracking-widest mb-1"
                      >
                        SECURE COMMS
                      </p>
                      <a
                        href="tel:+919074105519"
                        className="text-white text-base font-semibold hover:text-[#00ff88] transition-colors"
                      >
                        +91 9074105519
                      </a>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.3}>
                <div>
                  <span
                    style={{ fontFamily: "'Space Mono', monospace" }}
                    className="text-[#00ff88] text-[10px] tracking-[0.3em] block mb-4"
                  >
                    NEURAL LINKS
                  </span>
                  <div className="flex gap-3">
                    {[
                      { label: "GITHUB", icon: Github, href: "https://github.com/Jeevoski" },
                      { label: "LINKEDIN", icon: Linkedin, href: "https://www.linkedin.com/in/jeevangeorgejohn/" },
                    ].map((link) => (
                      <motion.a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05, borderColor: "#00ff88", color: "#00ff88" }}
                        transition={{ duration: 0.2 }}
                        style={{ fontFamily: "'Space Mono', monospace" }}
                        className="flex items-center gap-2 px-3 py-1.5 border border-[#1a2e1a] text-gray-400 text-[10px] tracking-widest transition-all duration-200"
                      >
                        <link.icon size={10} />
                        {link.label}
                        <ExternalLink size={8} />
                      </motion.a>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              {/* Book a Sync */}
              <ScrollReveal delay={0.4}>
                <motion.a
                  href={syncMailHref}
                  whileHover={{ borderColor: "rgba(0,255,136,0.4)" }}
                  transition={{ duration: 0.3 }}
                  className="border border-[#1a2e1a] p-5 flex items-center justify-between bg-[#0d170d]/60 cursor-pointer"
                >
                  <div>
                    <h4 className="text-white font-bold text-sm mb-1">Book a Sync</h4>
                    <p
                      style={{ fontFamily: "'Space Mono', monospace" }}
                      className="text-gray-500 text-[9px] tracking-widest"
                    >
                      15MIN TECH CONSULTATION
                    </p>
                  </div>
                  <div className="w-8 h-8 border border-[#1a2e1a] flex items-center justify-center">
                    <Lock size={12} className="text-[#00ff88]" />
                  </div>
                </motion.a>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Global Connectivity Section */}
      <section className="py-16 px-6 lg:px-8 mt-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Circuit Image */}
            <ScrollReveal direction="left">
              <div className="relative overflow-hidden">
                <img
                  src={circuitImg}
                  alt="Neural Engine"
                  className="w-full h-64 object-cover opacity-70"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070d07]/80 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <p
                    style={{ fontFamily: "'Space Mono', monospace" }}
                    className="text-gray-500 text-[9px] tracking-[0.2em] mb-1"
                  >
                    SYSTEM STATUS
                  </p>
                  <div className="flex items-center gap-2">
                    <motion.div
                      animate={{ opacity: [1, 0.3, 1] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                      className="w-1.5 h-1.5 rounded-full bg-[#00ff88]"
                    />
                    <p
                      style={{ fontFamily: "'Space Mono', monospace" }}
                      className="text-white text-xs tracking-wider"
                    >
                      Neural Engine Online
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Global Connectivity */}
            <ScrollReveal direction="right" delay={0.1}>
              <div className="flex flex-col gap-4">
                {/* Icon */}
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <circle cx="16" cy="8" r="2" fill="#00ff88" />
                  <circle cx="8" cy="24" r="2" fill="#00ff88" />
                  <circle cx="24" cy="24" r="2" fill="#00ff88" />
                  <line x1="16" y1="8" x2="8" y2="24" stroke="#00ff88" strokeWidth="1" strokeOpacity="0.5" />
                  <line x1="16" y1="8" x2="24" y2="24" stroke="#00ff88" strokeWidth="1" strokeOpacity="0.5" />
                  <line x1="8" y1="24" x2="24" y2="24" stroke="#00ff88" strokeWidth="1" strokeOpacity="0.5" />
                </svg>

                <h3 className="text-white font-bold text-xl">Global Connectivity</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Operating from Kerala, India, serving the global intelligence community. Available
                  for remote consulting and collaborative architectural design.
                </p>

                {/* Status indicators */}
                <div className="flex gap-4 mt-2">
                  {["REMOTE OK", "ASYNC OK", "COLLAB OK"].map((status) => (
                    <div key={status} className="flex items-center gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-[#00ff88]" />
                      <span
                        style={{ fontFamily: "'Space Mono', monospace" }}
                        className="text-gray-500 text-[9px] tracking-widest"
                      >
                        {status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

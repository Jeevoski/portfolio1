import { Link } from "react-router";
import { motion } from "motion/react";

export function Footer() {
  return (
    <footer className="border-t border-[#1a2e1a]/60 bg-[#070d07]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Brand */}
          <Link to="/">
            <span
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              className="text-[#00ff88] tracking-[0.15em] text-xs font-bold"
            >
              JEEVAN GEORGE JOHN
            </span>
          </Link>

          {/* Social links */}
          <div className="flex items-center gap-6">
            {[
              { label: "GITHUB", href: "https://github.com/Jeevoski" },
              { label: "LINKEDIN", href: "https://www.linkedin.com/in/jeevangeorgejohn/" },
              { label: "INSTAGRAM", href: "https://www.instagram.com/jeevoski_on_air/" },
            ].map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ color: "#00ff88" }}
                style={{ fontFamily: "'Space Mono', monospace" }}
                className="text-gray-500 text-[10px] tracking-widest transition-colors duration-200"
              >
                {social.label}
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

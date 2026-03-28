import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Sun, Moon } from "lucide-react";

const navLinks = [
  { to: "/", label: "HOME", exact: true },
  { to: "/projects", label: "PROJECTS" },
  { to: "/journey", label: "JOURNEY" },
  { to: "/about", label: "ABOUT" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    // Ensure dark mode by default
    document.documentElement.classList.add("dark");
  }, []);

  const toggleDark = () => {
    setIsDark((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      return next;
    });
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#070d07]/90 backdrop-blur-md border-b border-[#1a2e1a]/60"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-18">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <span
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              className="text-white tracking-[0.15em] text-sm font-bold hover:text-[#00ff88] transition-colors duration-300"
            >
              JEEVAN.
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.exact}
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                className={({ isActive }) =>
                  `text-[11px] tracking-[0.2em] font-medium transition-colors duration-300 relative group ${
                    isActive ? "text-[#00ff88]" : "text-gray-400 hover:text-white"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute -bottom-1 left-0 right-0 h-[1px] bg-[#00ff88]"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Contact Button */}
          <div className="hidden md:flex items-center gap-4">
            <motion.button
              onClick={toggleDark}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="text-gray-400 hover:text-[#00ff88] transition-colors"
            >
              {isDark ? <Sun size={14} /> : <Moon size={14} />}
            </motion.button>
            <Link to="/contact">
              <motion.button
                whileHover={{ scale: 1.03, backgroundColor: "#00ff88", color: "#070d07" }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.2 }}
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                className="px-4 py-1.5 border border-[#00ff88] text-[#00ff88] text-[11px] tracking-[0.2em] font-semibold transition-all duration-200"
              >
                CONTACT
              </motion.button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-300 hover:text-[#00ff88] transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden bg-[#070d07]/95 backdrop-blur-md border-t border-[#1a2e1a]/60 overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-5">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <NavLink
                    to={link.to}
                    end={link.exact}
                    onClick={() => setMenuOpen(false)}
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    className={({ isActive }) =>
                      `block text-sm tracking-[0.2em] font-medium transition-colors ${
                        isActive ? "text-[#00ff88]" : "text-gray-400"
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}
              <Link
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className="mt-2 inline-block px-4 py-2 border border-[#00ff88] text-[#00ff88] text-xs tracking-[0.2em] font-semibold text-center"
              >
                CONTACT
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from 'react-router-dom';
import { Palette, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const NAV_OFFSET = 90; // adjust if your topbar+navbar height differs

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("features");
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  const navLinks = useMemo(
    () => [
      { label: "Features", href: "#features", id: "features" },
      { label: "How it works", href: "#how-it-works", id: "how-it-works" },
      { label: "Modules", href: "#modules", id: "modules" },
      { label: "Pricing", href: "#pricing", id: "pricing" },
      { label: "Contact", href: "#contact", id: "contact" },
    ],
    []
  );

  // Smooth scroll with offset
  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (!el) return;

    const y = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  const handleNavClick = (id) => {
    setActiveLink(id);
    setIsOpen(false);
    scrollToId(id);
  };

  const handleLogoClick = () => {
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Shadow / blur on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Auto-highlight active section
  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter(Boolean);

    if (!sections.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio || 0) - (a.intersectionRatio || 0))[0];

        if (visible?.target?.id) {
          setActiveLink(visible.target.id);
        }
      },
      { threshold: [0.2, 0.35, 0.5], rootMargin: "-20% 0px -60% 0px" }
    );

    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [navLinks]);

  return (
    <nav
      className={[
        "sticky top-0 z-50 w-full border-b border-slate-100 transition-all duration-300",
        scrolled
          ? "bg-white/80 backdrop-blur-xl shadow-[0_10px_30px_rgba(15,23,42,0.08)]"
          : "bg-white/95 backdrop-blur-sm",
      ].join(" ")}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <button
            onClick={handleLogoClick}
            className="group flex items-center gap-2 rounded-xl focus-visible:ring-2 focus-visible:ring-teal-500"
            aria-label="Go to top"
          >
            <div className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-teal-500 to-purple-600 shadow-lg transition-all duration-300 group-hover:-translate-y-0.5">
              <Palette size={18} className="text-white" />
              <div className="absolute inset-0 -z-10 rounded-xl opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-70 bg-gradient-to-br from-teal-400/60 to-purple-500/60" />
            </div>
            <span className="text-lg font-bold text-slate-900">
              Modern <span className="text-slate-700">Colours</span>
            </span>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeLink === link.id;

              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={[
                    "relative rounded-xl px-4 py-2 text-sm font-medium transition-all",
                    "hover:-translate-y-0.5 hover:bg-slate-50",
                    isActive ? "text-teal-700" : "text-slate-700 hover:text-slate-900",
                  ].join(" ")}
                >
                  {link.label}

                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute left-3 right-3 bottom-1 h-[2px] rounded-full bg-gradient-to-r from-teal-500 to-purple-500"
                      transition={{ type: "spring", stiffness: 500, damping: 35 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* CTA */}
          <div className="hidden md:flex">
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/signup')}
              className="relative overflow-hidden rounded-xl bg-gradient-to-r from-teal-500 to-teal-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg"
            >
              <span className="absolute -left-16 top-0 h-full w-14 rotate-12 bg-white/20 blur-sm animate-[shine_2.8s_ease-in-out_infinite]" />
              Sign up
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen((v) => !v)}
            className="md:hidden rounded-xl p-2 hover:bg-slate-100"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="md:hidden pb-4"
            >
              <div className="mt-2 rounded-2xl bg-white p-2 shadow-xl">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => handleNavClick(link.id)}
                    className="block w-full rounded-xl px-4 py-3 text-left text-sm hover:bg-slate-50"
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <style>{`
          @keyframes shine {
            0% { transform: translateX(-60px) rotate(12deg); opacity: 0; }
            30% { opacity: 0.35; }
            100% { transform: translateX(320px) rotate(12deg); opacity: 0; }
          }
        `}</style>
      </div>
    </nav>
  );
};

export default Navbar;

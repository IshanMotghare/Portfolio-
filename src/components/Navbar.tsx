"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Zap, Briefcase } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

const NAV_ITEMS = [
  { gba: "HOME",    pro: "Home",     href: "#home",     icon: "🏠" },
  { gba: "PROFILE", pro: "About",    href: "#about",    icon: "👤" },
  { gba: "SKILLS",  pro: "Skills",   href: "#skills",   icon: "⚔️" },
  { gba: "QUESTS",  pro: "Projects", href: "#projects", icon: "🗺️" },
  { gba: "JOURNEY", pro: "Journey",  href: "#timeline", icon: "📜" },
  { gba: "CONTACT", pro: "Contact",  href: "#contact",  icon: "💾" },
];

export default function Navbar() {
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActive]  = useState("home");
  const { theme, toggleTheme }      = useTheme();
  const isPro = theme === "pro";

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      let current = "home";
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.href.slice(1));
        if (el && el.getBoundingClientRect().top <= 140) current = item.href.slice(1);
      }
      setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b" : "bg-transparent"
      }`}
      style={scrolled ? {
        background: isPro ? "rgba(255,255,255,0.97)" : "rgba(10,10,15,0.95)",
        backdropFilter: "blur(14px)",
        borderBottomColor: isPro ? "#e2e8f0" : "var(--gba-border)",
      } : {}}
    >
      <div className="w-full px-6 sm:px-8">
        <div className="flex items-center justify-between h-[72px]">

          {/* Logo */}
          <a
            href="#home"
            className={`font-pixel text-xs sm:text-sm hover:opacity-80 transition-opacity tracking-wider flex-shrink-0 ${
              isPro ? "text-gba-text" : "text-gba-cyan glow-cyan"
            }`}
          >
            {isPro ? "Ishan Motghare" : "ISHAN.EXE"}
          </a>

          {/* Desktop nav + toggle */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  id={`nav-${item.gba.toLowerCase()}`}
                  className={`font-pixel text-[9px] lg:text-[10px] px-3.5 py-2.5 relative transition-colors duration-200 ${
                    isActive
                      ? isPro ? "text-gba-purple" : "text-gba-cyan"
                      : "text-gba-text-dim hover:text-gba-text"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 border"
                      style={isPro
                        ? { background: "rgba(37,99,235,0.07)", borderColor: "rgba(37,99,235,0.2)", borderRadius: "8px" }
                        : { background: "rgba(0,245,255,0.07)", borderColor: "rgba(0,245,255,0.25)" }}
                      transition={{ type: "spring", stiffness: 500, damping: 35 }}
                    />
                  )}
                  <span className="relative z-10">{isPro ? item.pro : item.gba}</span>
                </a>
              );
            })}

            {/* ── REALM TOGGLE BUTTON ── */}
            <button
              id="theme-toggle"
              onClick={toggleTheme}
              className={`theme-toggle-btn ml-3 font-pixel text-[9px] lg:text-[10px] ${isPro ? "pro-mode" : "gba-mode"}`}
              title={isPro ? "Switch to GBA mode" : "Switch to Professional mode"}
            >
              {isPro ? (
                <>
                  <Zap size={13} className="flex-shrink-0" />
                  <span>GBA REALM</span>
                </>
              ) : (
                <>
                  <Briefcase size={13} className="flex-shrink-0" />
                  <span>PRO REALM</span>
                </>
              )}
            </button>
          </div>

          {/* Mobile right side */}
          <div className="md:hidden flex items-center gap-3">
            <button
              id="theme-toggle-mobile"
              onClick={toggleTheme}
              className={`theme-toggle-btn ${isPro ? "pro-mode" : "gba-mode"}`}
              style={{ padding: "8px 12px", gap: "6px" }}
              title={isPro ? "Switch to GBA" : "Switch to Pro"}
            >
              {isPro ? <Zap size={13} /> : <Briefcase size={13} />}
              <span className="font-pixel text-[9px]">{isPro ? "GBA" : "PRO"}</span>
            </button>

            <button
              className="text-gba-cyan p-2.5 border border-gba-border bg-gba-dark"
              style={{ borderRadius: isPro ? "8px" : "0" }}
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Toggle mobile menu"
              id="mobile-menu-btn"
            >
              {mobileOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            style={
              isPro
                ? { background: "rgba(255,255,255,0.98)", borderBottom: "1px solid #cbd5e1" }
                : { background: "rgba(10,10,15,0.97)", borderBottom: "1px solid var(--gba-border)" }
            }
            className="md:hidden overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-2">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.href.slice(1);
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    id={`mobile-nav-${item.gba.toLowerCase()}`}
                    onClick={() => setMobileOpen(false)}
                    className={`font-pixel text-[10px] py-3.5 px-4 border flex items-center gap-4 transition-all ${
                      isActive
                        ? isPro ? "text-gba-purple border-blue-300" : "text-gba-cyan border-gba-cyan/30"
                        : "text-gba-text-dim border-transparent hover:text-gba-text hover:border-gba-border"
                    }`}
                    style={
                      isActive
                        ? isPro
                          ? { background: "rgba(37,99,235,0.08)", borderRadius: "8px" }
                          : { background: "rgba(0,245,255,0.05)" }
                        : isPro
                          ? { borderRadius: "8px" }
                          : {}
                    }
                  >
                    <span>{item.icon}</span>
                    <span>{isPro ? item.pro : item.gba}</span>
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

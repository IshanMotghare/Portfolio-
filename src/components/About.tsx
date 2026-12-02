"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useTheme } from "@/contexts/ThemeContext";
import FlipAvatar from "@/components/FlipAvatar";

const STATS = [
  { label: "REACT / NEXT.JS", pro: "React · Next.js · TS",   pct: 85, color: "var(--gba-cyan)" },
  { label: "PYTHON / ML",     pro: "Python · FastAPI · ML",  pct: 80, color: "var(--gba-purple-bright)" },
  { label: "NODE / EXPRESS",  pro: "Node.js · REST APIs",    pct: 76, color: "var(--gba-green)" },
  { label: "JAVA / C++ / OOD",pro: "Java · C/C++ · OOD",     pct: 82, color: "var(--gba-gold)" },
  { label: "SQL / MONGODB",   pro: "SQL · MongoDB · SQLite", pct: 76, color: "var(--gba-pink)" },
  { label: "AWS & CI/CD",     pro: "AWS Cloud · CI/CD",      pct: 72, color: "var(--gba-cyan)" },
];

const ACHIEVEMENTS = [
  { icon: "🛡️", title: "Built SafeWay (AegisNav) & News Atlas", sub: "Live geospatial React web apps with Overpass API, OSRM & RSS" },
  { icon: "🤖", title: "Shipped AI & ML full-stack systems",     sub: "Random Forest Incubation Framework & Gemini Student FAQ AI" },
  { icon: "☁️", title: "AWS Cross-Region Disaster Recovery",     sub: "S3, CloudFormation, Route 53 & Lambda — internship report" },
  { icon: "🤝", title: "Joint Secretary, Rotaract Club JDCOEM",  sub: "Led events, club operations & teamwork (2024–2026)" },
];

export default function About() {
  const { theme } = useTheme();
  const isPro = theme === "pro";
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0" style={{ background: "var(--gba-black)" }}>
        <div className="noise-overlay" />
        <div className="absolute top-0 left-0 pointer-events-none"
          style={{ width: "600px", height: "600px", background: "radial-gradient(circle, rgba(0,245,255,0.05) 0%, transparent 70%)" }} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10" ref={ref}>

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14 md:mb-16"
        >
          <span className="section-tag">{isPro ? "// ABOUT ME" : "// PLAYER PROFILE"}</span>
          <h2 className="font-pixel text-2xl sm:text-3xl md:text-4xl text-white mt-3">
            {isPro ? "MY " : "CHARACTER "}<span className="gradient-text-cyan-purple">{isPro ? "STORY" : "STATUS"}</span>
          </h2>
        </motion.div>

        {/* ── Two-column layout ── */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-start">

          {/* ── Left: Bio + Info + Achievements ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Avatar + bio card */}
            <div className="pixel-panel p-7 sm:p-8">
              <p className="font-pixel text-[11px] text-gba-cyan mb-6">
                {isPro ? "▸ BIO" : "▶ PLAYER BIO"}
              </p>
              <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start mb-6 text-center sm:text-left">
                <div className="flex-shrink-0">
                  <FlipAvatar size={88} />
                </div>
                <div>
                  <p className="font-pixel text-xs text-white mb-2">ISHAN MOTGHARE</p>
                  <p className="font-body text-base text-gba-text-dim">B.Tech CSE · JDCOEM, Nagpur 🇮🇳</p>
                  <p className="font-body text-base text-gba-text-dim">Software Engineer · Full-Stack &amp; AI</p>
                </div>
              </div>
              <p className="font-body text-base sm:text-[17px] leading-relaxed text-gba-text">
                I&apos;m a Computer Science Engineering student at JD College of Engineering and Management,
                Nagpur (Expected 2027) with a strong focus on Web Development and Software Engineering.
                Skilled in React.js, Next.js, JavaScript, Node.js, Python, MongoDB, and SQL, I love building
                responsive, real-world applications spanning AI/ML, geospatial maps, and AWS cloud systems.
              </p>
            </div>

            {/* Character info */}
            <div className="pixel-panel p-7 sm:p-8">
              <p className="font-pixel text-[11px] text-gba-gold mb-6">
                {isPro ? "▸ DETAILS" : "▶ PLAYER INFO"}
              </p>
              <div className="grid grid-cols-2 gap-x-6 gap-y-5">
                {[
                  { k: isPro ? "EDUCATION" : "CLASS",    v: "B.TECH CSE '27" },
                  { k: isPro ? "SEMESTER" : "LVL",       v: isPro ? "7TH SEM" : "3" },
                  { k: isPro ? "LOCATION" : "REGION",    v: "NAGPUR, INDIA" },
                  { k: isPro ? "FOCUS" : "GOAL",         v: "SWE / AI / CLOUD" },
                  { k: isPro ? "CORE STACK" : "LANG",    v: "JS / PYTHON / JAVA" },
                  { k: isPro ? "LEADERSHIP" : "GUILD",   v: "ROTARACT J.SEC" },
                ].map((row) => (
                  <div key={row.k} className="flex flex-col gap-1.5">
                    <span className="font-pixel text-[9px] text-gba-text-dim">{row.k}</span>
                    <span className="font-pixel text-[10px] sm:text-[11px] text-gba-cyan leading-snug">{row.v}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div className="pixel-panel p-7 sm:p-8">
              <p className="font-pixel text-[11px] text-gba-green mb-6">
                {isPro ? "▸ HIGHLIGHTS" : "▶ ACHIEVEMENTS UNLOCKED"}
              </p>
              <div className="space-y-5">
                {ACHIEVEMENTS.map((a) => (
                  <div key={a.title} className="flex gap-4 items-start">
                    <span className="text-2xl flex-shrink-0 mt-0.5">{a.icon}</span>
                    <div>
                      <p className="font-pixel text-[10px] sm:text-[11px] text-white leading-relaxed">{a.title}</p>
                      <p className="font-body text-sm sm:text-base text-gba-text-dim mt-1">{a.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* ── Right: Stat bars ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <div className="pixel-panel p-7 sm:p-8 sticky top-24">
              <p className="font-pixel text-[11px] text-gba-purple-bright mb-8">
                {isPro ? "▸ SKILL METRICS" : "▶ BASE STATS"}
              </p>

              <div className="space-y-7">
                {STATS.map((s, i) => (
                  <motion.div
                    key={s.label}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <div className="flex justify-between items-center mb-2.5 gap-3">
                      <span className="font-pixel text-[10px] sm:text-[11px] text-gba-text">{isPro ? s.pro : s.label}</span>
                      <span className="font-pixel text-[10px] sm:text-[11px] flex-shrink-0" style={{ color: s.color }}>{s.pct}%</span>
                    </div>
                    <div className="stat-bar-track">
                      <div
                        className="stat-bar-fill"
                        style={{
                          width: inView ? `${s.pct}%` : "0%",
                          background: `linear-gradient(90deg, ${s.color}, ${s.color}bb)`,
                          transition: `width 1.4s ${i * 0.1}s cubic-bezier(0.4, 0, 0.2, 1)`,
                        }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Quote */}
              <div className="mt-10 pt-8 border-t border-gba-border">
                <p className="font-body text-base sm:text-lg text-gba-text-dim italic leading-relaxed">
                  &ldquo;I don&apos;t wait for perfect conditions — I ship, learn, and improve.&rdquo;
                </p>
                <p className="font-pixel text-[10px] text-gba-cyan mt-3">— ISHAN MOTGHARE</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

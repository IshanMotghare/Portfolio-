"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "@/contexts/ThemeContext";

type Cat = "ALL" | "FRONTEND" | "BACKEND" | "DATABASE" | "TOOLS" | "AI/CLOUD";

interface Skill {
  name: string; icon: string; level: number; cat: Cat; desc: string;
}

const SKILLS: Skill[] = [
  { name:"React.js",         icon:"⚛️", level:85, cat:"FRONTEND",  desc:"Hooks · TypeScript · Vite · Component Architecture" },
  { name:"Next.js",          icon:"▲",  level:78, cat:"FRONTEND",  desc:"App Router · Static Export · SSR & Routing" },
  { name:"JavaScript / TS",  icon:"⚡", level:84, cat:"FRONTEND",  desc:"ES6+ · TypeScript · Async APIs · Leaflet Maps" },
  { name:"HTML5 & CSS3",     icon:"🎨", level:88, cat:"FRONTEND",  desc:"Tailwind CSS · Responsive Layouts · UI Design" },
  { name:"Python",           icon:"🐍", level:80, cat:"BACKEND",   desc:"FastAPI · Scikit-learn · Data Pipelines & ML" },
  { name:"Node.js",          icon:"🟢", level:75, cat:"BACKEND",   desc:"Express · REST APIs · RSS & Proxy Services" },
  { name:"Java",             icon:"☕", level:82, cat:"BACKEND",   desc:"OOP · Recursion · DSA & Problem Solving" },
  { name:"C & C++",          icon:"⚙️", level:74, cat:"BACKEND",   desc:"Object-Oriented Design · Memory & Core Systems" },
  { name:"SQL & MongoDB",    icon:"🗄️", level:76, cat:"DATABASE",  desc:"MySQL · SQLite · SQLAlchemy · NoSQL Document Stores" },
  { name:"AWS Cloud",        icon:"☁️", level:72, cat:"AI/CLOUD",  desc:"S3 Cross-Region Replication · CloudFormation · Lambda · Route 53" },
  { name:"Artificial Intel", icon:"🤖", level:76, cat:"AI/CLOUD",  desc:"Random Forest · Gemini API · Pathfinding (A* / BFS)" },
  { name:"Data Viz & BI",    icon:"📈", level:74, cat:"AI/CLOUD",  desc:"Power BI · Tableau · Recharts · Analytics" },
  { name:"Git & CI/CD",      icon:"🐙", level:82, cat:"TOOLS",     desc:"Git · GitHub · CI/CD Pipelines · Vercel" },
  { name:"Microsoft Office", icon:"📊", level:85, cat:"TOOLS",     desc:"Word · Excel · PowerPoint — Documentation & Reports" },
];

const CATS: { id: Cat; label: string }[] = [
  { id:"ALL",      label:"ALL" },
  { id:"FRONTEND", label:"FRONTEND" },
  { id:"BACKEND",  label:"BACKEND" },
  { id:"DATABASE", label:"DATABASE" },
  { id:"TOOLS",    label:"TOOLS" },
  { id:"AI/CLOUD", label:"AI & CLOUD" },
];

const CAT_COLOR: Record<Cat, string> = {
  "ALL":      "#2563eb",
  "FRONTEND": "#7c3aed",
  "BACKEND":  "#0369a1",
  "DATABASE": "#0f766e",
  "TOOLS":    "#92400e",
  "AI/CLOUD": "#be185d",
};

export default function Skills() {
  const { theme } = useTheme();
  const isPro = theme === "pro";
  const [active, setActive] = useState<Cat>("ALL");

  const filtered = active === "ALL"
    ? [...SKILLS]
    : SKILLS.filter((s) => s.cat === active);

  return (
    <section id="skills" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0" style={{ background: "var(--gba-dark)" }}>
        <div className="noise-overlay" />
        <div className="absolute bottom-0 right-0 pointer-events-none"
          style={{ width: "600px", height: "600px", background: "radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)" }} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10">

        {/* ── Section Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14 md:mb-16"
        >
          <span className="section-tag">{isPro ? "// TECHNICAL SKILLS" : "// INVENTORY"}</span>
          <h2 className="font-pixel text-2xl sm:text-3xl md:text-4xl text-white mt-3">
            {isPro ? "SKILLS & " : "SKILL "}<span className="gradient-text-cyan-purple">{isPro ? "EXPERTISE" : "LOADOUT"}</span>
          </h2>
          <p className="font-body text-base sm:text-lg text-gba-text-dim mt-5 max-w-xl mx-auto">
            {isPro
              ? "Technologies, tools, and frameworks I work with — organized by category."
              : "Select a category to filter your inventory. Hover an item to inspect stats."}
          </p>
        </motion.div>

        {/* ── Category Filter ── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {CATS.map((c) => (
            <button
              key={c.id}
              id={`skill-filter-${c.id.toLowerCase().replace("/","")}`}
              onClick={() => setActive(c.id)}
              className={`font-pixel text-[10px] sm:text-[11px] px-5 py-3 border transition-all duration-200 cursor-pointer ${
                active === c.id
                  ? "border-gba-cyan text-gba-cyan"
                  : "border-gba-border text-gba-text-dim hover:border-gba-purple hover:text-gba-text"
              }`}
              style={{
                background: active === c.id
                  ? isPro ? `${CAT_COLOR[c.id]}15` : "rgba(0,245,255,0.08)"
                  : isPro ? "#ffffff" : "transparent",
                borderColor: active === c.id
                  ? isPro ? CAT_COLOR[c.id] : undefined
                  : isPro ? "#94a3b8" : undefined,
                color: active === c.id
                  ? isPro ? CAT_COLOR[c.id] : undefined
                  : isPro ? "#475569" : undefined,
                borderRadius: isPro ? "8px" : "0",
                boxShadow: isPro ? "0 1px 4px rgba(0,0,0,0.08)" : "none",
              }}
            >
              {c.label}
            </button>
          ))}
        </motion.div>

        {/* ── Skills Grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="inventory-item group relative h-full"
              style={isPro ? {
                borderLeft: `4px solid ${CAT_COLOR[skill.cat]}`,
                background: "#ffffff",
              } : {}}
            >
              <div className="p-6 flex flex-col items-center justify-between text-center h-full">
                <div className="w-full flex flex-col items-center">
                  {/* Icon */}
                  <div className="text-4xl mb-4">{skill.icon}</div>

                  {/* Name */}
                  <p className="font-pixel text-[11px] sm:text-xs text-white mb-2 leading-snug"
                    style={isPro ? { color: "#0f172a" } : {}}>
                    {skill.name}
                  </p>

                  {/* Category chip — pro mode only */}
                  {isPro && (
                    <span
                      className="mb-3 font-pixel text-[9px] px-2.5 py-0.5"
                      style={{
                        background: `${CAT_COLOR[skill.cat]}15`,
                        color: CAT_COLOR[skill.cat],
                        borderRadius: "4px",
                        border: `1px solid ${CAT_COLOR[skill.cat]}40`,
                      }}
                    >
                      {skill.cat}
                    </span>
                  )}
                </div>

                <div className="w-full mt-2">
                  {/* Level bar */}
                  <div className="flex items-center gap-3 w-full mb-3">
                    <div className="flex-1 stat-bar-track" style={{ height: "7px" }}>
                      <div
                        className="stat-bar-fill"
                        style={{
                          width: `${skill.level}%`,
                          background: isPro
                            ? `linear-gradient(90deg, ${CAT_COLOR[skill.cat]}, ${CAT_COLOR[skill.cat]}bb)`
                            : "linear-gradient(90deg, var(--gba-cyan), var(--gba-purple))",
                        }}
                      />
                    </div>
                    <span
                      className="font-pixel text-[9px] sm:text-[10px] text-gba-text-dim flex-shrink-0"
                      style={isPro ? { color: "#475569", fontWeight: 700 } : {}}
                    >
                      {skill.level}%
                    </span>
                  </div>

                  {/* Desc */}
                  <p className="font-body text-sm text-gba-text-dim leading-relaxed text-center"
                    style={isPro ? { color: "#475569" } : {}}>
                    {skill.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Pro mode: skills summary row ── */}
        {isPro && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-12 p-7 rounded-2xl text-center"
            style={{ background: "#ffffff", border: "1px solid #94a3b8", boxShadow: "0 4px 16px rgba(0,0,0,0.08)" }}
          >
            <p className="font-pixel text-xs mb-2" style={{ color: "#1d4ed8", textAlign: "center" }}>
              ACTIVELY LEARNING &amp; GROWING
            </p>
            <p className="font-body text-base" style={{ color: "#475569", textAlign: "center" }}>
              Fast learner with a project-first approach — every skill above was applied in at least one real project.
              Currently expanding into AI/ML, cloud computing, and system design.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}

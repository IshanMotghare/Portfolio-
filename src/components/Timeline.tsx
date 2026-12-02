"use client";

import { motion } from "framer-motion";
import { useTheme } from "@/contexts/ThemeContext";

type QuestStatus = "completed" | "active" | "locked";
interface Milestone { year: string; title: string; proTitle: string; desc: string; tags: string[]; status: QuestStatus; icon: string; }

const MILESTONES: Milestone[] = [
  {
    year: "2020–2022", icon: "🎓",
    title: "ORIGIN STORY", proTitle: "SCHOOLING & SCIENCE",
    desc: "Completed 10th Boards at Yashwant English Medium School, Armori (2020) and 12th Science at NH Junior College, Brahmapuri (2022), laying the analytical groundwork for Computer Science.",
    tags: ["10TH BOARDS", "12TH SCIENCE", "FOUNDATIONS"],
    status: "completed",
  },
  {
    year: "2023", icon: "☕",
    title: "CS DEGREE & CORE LOGIC", proTitle: "B.TECH CSE @ JDCOEM",
    desc: "Started B.Tech in Computer Science at JD College of Engineering and Management, Nagpur. Mastered C, C++, Java, Object-Oriented Design, and SQL fundamentals.",
    tags: ["JDCOEM NAGPUR", "JAVA", "C / C++", "OOD & SQL"],
    status: "completed",
  },
  {
    year: "2024", icon: "🤝",
    title: "ROTARACT & WEB FRONTIER", proTitle: "ROTARACT MEMBER & WEB DEV",
    desc: "Joined Rotaract Club of JDCOEM (2024–2025) to organize events and social initiatives while expanding into HTML5, CSS3, JavaScript, React.js, and Node.js.",
    tags: ["ROTARACT MEMBER", "REACT.JS", "NODE.JS", "MONGODB"],
    status: "completed",
  },
  {
    year: "2025", icon: "🔥",
    title: "JOINT SECRETARY & CLOUD/AI", proTitle: "LEADERSHIP, AWS & FULL-STACK",
    desc: "Elected Joint Secretary of Rotaract Club of JDCOEM (2025–2026). Explored AWS Cloud (S3, CloudFormation, Route 53, Lambda) and built full-stack data and AI systems.",
    tags: ["JOINT SECRETARY", "AWS CLOUD", "PYTHON", "POWER BI & TABLEAU"],
    status: "completed",
  },
  {
    year: "2026", icon: "⚡",
    title: "SHIPPING REAL-WORLD SYSTEMS", proTitle: "CURRENT — 7TH SEMESTER",
    desc: "Built and shipped SafeWay (AegisNav), Business Incubation Framework (Random Forest + FastAPI), Student FAQ AI (Gemini), India State News Atlas, AI Evacuation System (IEEE paper), and this GBA Portfolio.",
    tags: ["SAFEWAY", "ML / GEMINI AI", "NEXT.JS", "CI/CD & GITHUB"],
    status: "active",
  },
  {
    year: "2027", icon: "🏆",
    title: "GRADUATION & SWE QUEST", proTitle: "B.TECH GRADUATION & SWE ROLE",
    desc: "Graduating B.Tech CSE in July 2027 and targeting Software Engineering, Full-Stack, AI/ML, or Cloud roles where I can ship impactful products.",
    tags: ["EXPECTED JUL 2027", "SOFTWARE ENGINEER", "FULL-STACK", "AI / CLOUD"],
    status: "locked",
  },
];

export default function Timeline() {
  const { theme } = useTheme();
  const isPro = theme === "pro";

  return (
    <section id="timeline" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0" style={{ background: "var(--gba-black)" }}>
        <div className="noise-overlay" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
          style={{ width: "700px", height: "700px", background: "radial-gradient(circle, rgba(139,92,246,0.04) 0%, transparent 70%)" }} />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14 md:mb-16"
        >
          <span className="section-tag">{isPro ? "// EXPERIENCE" : "// QUEST LOG"}</span>
          <h2 className="font-pixel text-2xl sm:text-3xl md:text-4xl text-white mt-3">
            {isPro ? "MY " : "JOURNEY "}<span className="gradient-text-cyan-purple">{isPro ? "JOURNEY" : "PROGRESS"}</span>
          </h2>
          <p className="font-body text-base sm:text-lg text-gba-text-dim mt-5 max-w-xl mx-auto">
            {isPro
              ? "A timeline of skills built, projects shipped, and milestones reached."
              : "A chronicle of quests completed, skills unlocked, and milestones reached on the road to becoming a professional developer."}
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Track line (center at x = 24px) */}
          <div className="absolute top-0 bottom-0"
            style={{ left: "23px", width: "2px", background: "linear-gradient(180deg, transparent, var(--gba-border) 5%, var(--gba-border) 95%, transparent)" }} />
          {/* Animated fill */}
          <motion.div
            className="absolute top-0 bottom-0"
            style={{ left: "23px", width: "2px", background: "linear-gradient(180deg, var(--gba-cyan), var(--gba-purple) 70%, transparent)", originY: 0 }}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2.2, ease: [0.4, 0, 0.2, 1] }}
          />

          {/* Items (pl-16 = 64px; 18px dot at left -49px => 64-49 = 15px => center 24px) */}
          <div className="space-y-8 pl-16">
            {MILESTONES.map((m, i) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.6 }}
                className="relative"
              >
                {/* Dot */}
                <div className="absolute" style={{ left: "-49px", top: "24px" }}>
                  <div className={`quest-dot ${m.status}`} />
                </div>

                {/* Card */}
                <div
                  className="pixel-panel p-7 sm:p-8"
                  style={
                    m.status === "active"
                      ? { borderColor: "var(--gba-cyan)", boxShadow: "0 0 20px rgba(0,245,255,0.15), 0 0 50px rgba(0,245,255,0.05)" }
                      : m.status === "locked" ? { opacity: 0.72 } : {}
                  }
                >
                  {/* Top row */}
                  <div className="flex items-start justify-between gap-4 mb-4 flex-wrap">
                    <div>
                      <div className="flex items-center gap-3 mb-2.5 flex-wrap">
                        <span className="text-2xl leading-none">{m.icon}</span>
                        <span className="font-pixel text-[10px] text-gba-text-dim">{m.year}</span>
                        {m.status === "active" && (
                          <span className="font-pixel text-[9px] text-gba-cyan border border-gba-cyan/40 px-2.5 py-1 press-start-blink"
                            style={{ background: "rgba(0,245,255,0.08)", borderRadius: isPro ? "6px" : "0" }}>
                            {isPro ? "CURRENT" : "NOW PLAYING"}
                          </span>
                        )}
                        {m.status === "locked" && (
                          <span className="font-pixel text-[9px] text-gba-text-dim border border-gba-border px-2.5 py-1"
                            style={{ borderRadius: isPro ? "6px" : "0" }}>
                            🔒 {isPro ? "UPCOMING" : "LOCKED"}
                          </span>
                        )}
                      </div>
                      <h3 className="font-pixel text-xs sm:text-sm text-white leading-relaxed">
                        {isPro ? m.proTitle : m.title}
                      </h3>
                    </div>
                    {m.status === "completed" && (
                      <span className="font-pixel text-[9px] text-gba-green border border-gba-green/40 px-3 py-1.5 whitespace-nowrap flex-shrink-0"
                        style={{ background: "rgba(57,255,20,0.08)", borderRadius: isPro ? "6px" : "0" }}>
                        ✓ {isPro ? "COMPLETE" : "DONE"}
                      </span>
                    )}
                  </div>

                  <p className="font-body text-base sm:text-[17px] text-gba-text leading-relaxed mb-5">{m.desc}</p>

                  <div className="flex flex-wrap gap-2">
                    {m.tags.map((tag) => (
                      <span key={tag} className="font-pixel text-[9px] px-3 py-1.5 border border-gba-border text-gba-text-dim bg-gba-dark"
                        style={{ borderRadius: isPro ? "6px" : "0" }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

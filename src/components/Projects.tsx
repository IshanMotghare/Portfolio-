"use client";

import { motion } from "framer-motion";
import { ExternalLink, GitBranch, Lock } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

type Status = "COMPLETED" | "IN_PROGRESS" | "LOCKED";

interface Project {
  id: string; name: string; subtitle: string; status: Status;
  difficulty: string; description: string; tech: string[];
  github: string | null; live: string | null; locked: boolean; featured: boolean;
}

const PROJECTS: Project[] = [
  {
    id: "safeway-aegisnav",
    name: "SAFEWAY (AEGISNAV)",
    subtitle: "Mission Alpha — Safety-First Navigation for Women",
    status: "COMPLETED",
    difficulty: "★★★★★",
    description:
      "Safety-first navigation web app with a 7-factor weighted safety scoring engine that ranks routes by safety rather than speed. Integrates real-time discovery of nearby police stations, hospitals, pharmacies, and fire stations via OpenStreetMap Overpass API sorted by Haversine distance, plus OSRM/FastAPI route deduplication and community incident reporting.",
    tech: ["REACT", "LEAFLET", "OVERPASS API", "OSRM", "FASTAPI"],
    github: "https://github.com/IshanMotghare/safeway-map-for-women-app",
    live: "https://safeway-map-for-women-app.vercel.app",
    locked: false,
    featured: true,
  },
  {
    id: "business-incubation",
    name: "BUSINESS INCUBATION FRAMEWORK",
    subtitle: "Mission Beta — ML Startup Evaluation System",
    status: "COMPLETED",
    difficulty: "★★★★★",
    description:
      "Full-stack ML platform (4-member team) that ingests CSV data and scores startup viability (0–100) using a Random Forest classifier (200 estimators, 78.3% test accuracy on a 300-record synthetic dataset) with top-3 feature attribution. Includes a constrained greedy resource allocator with a 30% Tier-A sector cap, risk downgrades, and human-in-the-loop overrides.",
    tech: ["PYTHON", "FASTAPI", "SCIKIT-LEARN", "REACT", "SQLITE"],
    github: "https://github.com/IshanMotghare/Shawarma-project",
    live: null,
    locked: false,
    featured: true,
  },
  {
    id: "india-news-app",
    name: "INDIA STATE NEWS ATLAS",
    subtitle: "Mission Gamma — Interactive Regional News Map",
    status: "COMPLETED",
    difficulty: "★★★★☆",
    description:
      "Interactive SVG map of India covering all states and union territories that displays the top 5 recent news stories per region. Powered by a Node.js/Express proxy over Google News RSS with 30-day article filtering and state, capital, and city keyword ranking.",
    tech: ["REACT", "TYPESCRIPT", "VITE", "NODE / EXPRESS", "RSS"],
    github: "https://github.com/IshanMotghare/IndiaNewsApp",
    live: "https://india-news-app-theta.vercel.app",
    locked: false,
    featured: false,
  },
  {
    id: "student-faq-ai",
    name: "STUDENT FAQ AI",
    subtitle: "Mission Delta — Academic Counselor Chatbot",
    status: "COMPLETED",
    difficulty: "★★★★☆",
    description:
      "Multi-turn campus guide and academic counseling chatbot built with Google Gemini chat sessions, persistent conversation history, custom system instructions, a quick-prompt sidebar, and GitHub-Flavored Markdown response rendering.",
    tech: ["TYPESCRIPT", "REACT", "TAILWIND v4", "GEMINI API", "MARKDOWN"],
    github: "https://github.com/IshanMotghare/AI-based-Student-FAQ-Website",
    live: null,
    locked: false,
    featured: false,
  },
  {
    id: "human-evacuation-ai",
    name: "AI HUMAN EVACUATION SYSTEM",
    subtitle: "Mission Epsilon — Dynamic Pathfinding & IoT",
    status: "COMPLETED",
    difficulty: "★★★★★",
    description:
      "Emergency evacuation guidance system built in a four-member team (with an IEEE-style research paper) that routes people to safety using dynamic A* pathfinding with a Multi-Source BFS shelter-in-place fallback, fed by real-time ESP32 sensor telemetry.",
    tech: ["NEXT.JS", "TYPESCRIPT", "A* / BFS", "ESP32 IOT", "IEEE PAPER"],
    github: "https://github.com/IshanMotghare/Ai-Based-Human-Evacuation-System",
    live: null,
    locked: false,
    featured: false,
  },
  {
    id: "aws-disaster-recovery",
    name: "AWS DISASTER RECOVERY",
    subtitle: "Mission Zeta — Cross-Region Cloud Replication",
    status: "COMPLETED",
    difficulty: "★★★★☆",
    description:
      "Implemented an AWS disaster recovery architecture using cross-region replication with infrastructure defined as code in CloudFormation, Route 53 failover routing, and Lambda automation, documented in an internship report.",
    tech: ["AWS S3", "CLOUDFORMATION", "ROUTE 53", "LAMBDA", "DR"],
    github: "https://github.com/IshanMotghare/Disaster-Recovery-System-in-AWS-Cloud-using-Cross-region-Replication-",
    live: null,
    locked: false,
    featured: false,
  },
  {
    id: "portfolio-site",
    name: "PORTFOLIO.EXE",
    subtitle: "Mission Omega — GBA-Inspired Developer Portfolio",
    status: "COMPLETED",
    difficulty: "★★★★☆",
    description:
      "This very portfolio! An interactive retro Game Boy Advance–themed developer showcase with dual GBA & Professional modes, CRT scanline effects, pixel-art styling, and Framer Motion animations.",
    tech: ["NEXT.JS 16", "REACT 19", "TYPESCRIPT", "TAILWIND v4", "FRAMER MOTION"],
    github: "https://github.com/IshanMotghare/Portfolio-",
    live: "#home",
    locked: false,
    featured: false,
  },
];

const STATUS_CONFIG: Record<Status, { color: string; label: string; proLabel: string }> = {
  COMPLETED:   { color: "#39ff14", label: "✓ COMPLETED",  proLabel: "✓ COMPLETED" },
  IN_PROGRESS: { color: "#ffd700", label: "⟳ IN PROGRESS", proLabel: "⟳ IN PROGRESS" },
  LOCKED:      { color: "#444466", label: "🔒 LOCKED",    proLabel: "🔒 COMING SOON" },
};

export default function Projects() {
  const { theme } = useTheme();
  const isPro = theme === "pro";

  return (
    <section id="projects" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0" style={{ background: "var(--gba-dark)" }}>
        <div className="noise-overlay" />
        <div className="absolute top-1/2 right-0 -translate-y-1/2 rounded-full pointer-events-none"
          style={{ width: "500px", height: "500px", background: "radial-gradient(circle, rgba(139,92,246,0.07) 0%, transparent 70%)" }} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14 md:mb-16"
        >
          <span className="section-tag">{isPro ? "// PROJECTS" : "// MISSION SELECT"}</span>
          <h2 className="font-pixel text-2xl sm:text-3xl md:text-4xl text-white mt-3">
            {isPro ? "FEATURED " : "ACTIVE "}<span className="gradient-text-cyan-purple">{isPro ? "WORK" : "QUESTS"}</span>
          </h2>
          <p className="font-body text-base sm:text-lg text-gba-text-dim mt-5 max-w-xl mx-auto">
            {isPro
              ? "Projects across full-stack web, AI/ML, geospatial routing, and AWS cloud. More on GitHub."
              : "Select a mission to inspect architecture, tech stack, and live deployments."}
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          {PROJECTS.map((project, i) => {
            const sc = STATUS_CONFIG[project.status];
            const isFullWidth = PROJECTS.length % 2 === 1 && i === PROJECTS.length - 1;
            const isExternalLive = Boolean(project.live && project.live.startsWith("http"));
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.6 }}
                className={`mission-card relative flex flex-col ${isFullWidth ? "md:col-span-2" : ""}`}
                style={project.featured ? { borderColor: "var(--gba-purple)" } : {}}
              >
                {/* Featured badge */}
                {project.featured && (
                  <div
                    className="absolute -top-3.5 left-7 font-pixel text-[9px] text-gba-gold border border-gba-gold px-3.5 py-1 z-10"
                    style={{ background: "var(--gba-black)", borderRadius: isPro ? "6px" : "0" }}
                  >
                    ★ {isPro ? "FEATURED" : "FEATURED MISSION"}
                  </div>
                )}

                <div className="p-7 sm:p-8 flex-1 flex flex-col">
                  {/* Status + difficulty */}
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span
                      className="font-pixel text-[9px] px-3 py-1.5 border"
                      style={{
                        color: sc.color,
                        borderColor: `${sc.color}50`,
                        background: `${sc.color}10`,
                        borderRadius: isPro ? "6px" : "0",
                      }}
                    >
                      {isPro ? sc.proLabel : sc.label}
                    </span>
                    <span className="font-pixel text-xs text-gba-gold">{project.difficulty}</span>
                  </div>

                  {/* Title */}
                  <h3 className="font-pixel text-xs sm:text-sm text-white mb-2 leading-relaxed">{project.name}</h3>
                  <p className="font-body text-sm sm:text-base text-gba-text-dim mb-5 font-medium">{project.subtitle}</p>

                  {/* Description */}
                  <p
                    className="font-body leading-relaxed mb-6 flex-1"
                    style={{
                      color: project.locked ? "var(--gba-text-dim)" : "var(--gba-text)",
                      fontFamily: project.locked ? "var(--font-pixel), 'Press Start 2P', monospace" : "var(--font-body), 'Outfit', sans-serif",
                      fontSize: project.locked ? "10px" : "16px",
                      letterSpacing: project.locked ? "1px" : "normal",
                    }}
                  >
                    {project.description}
                  </p>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((t, ti) => (
                      <span key={`${t}-${ti}`} className="tech-tag"
                        style={project.locked ? { borderColor: "#333355", color: "#444466" } : {}}>
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Buttons */}
                  {!project.locked && (
                    <div className="flex gap-4 flex-wrap mt-auto pt-2">
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noopener noreferrer"
                          id={`project-${project.id}-github`}
                          className="pixel-btn pixel-btn-purple flex items-center gap-2"
                          style={{ fontSize: "10px", padding: "11px 18px" }}>
                          <GitBranch size={13} /> {isPro ? "SOURCE CODE" : "SOURCE"}
                        </a>
                      )}
                      {project.live && (
                        <a
                          href={project.live}
                          target={isExternalLive ? "_blank" : undefined}
                          rel={isExternalLive ? "noopener noreferrer" : undefined}
                          id={`project-${project.id}-live`}
                          className="pixel-btn flex items-center gap-2"
                          style={{ fontSize: "10px", padding: "11px 18px" }}>
                          <ExternalLink size={13} /> {isPro ? "LIVE DEMO" : "DEMO"}
                        </a>
                      )}
                    </div>
                  )}
                </div>

                {/* Locked overlay */}
                {project.locked && (
                  <div className="locked-overlay">
                    <div className="text-center p-8">
                      <Lock className="mx-auto mb-4 opacity-30 text-gba-text-dim" style={{ width: "48px", height: "48px" }} />
                      <p className="font-pixel text-[10px] text-gba-text-dim">COMING SOON</p>
                      <p className="font-pixel text-[9px] mt-2" style={{ color: "var(--gba-text-dim)", opacity: 0.5 }}>
                        {isPro ? "PROJECT IN DEVELOPMENT" : "EARN MORE XP TO UNLOCK"}
                      </p>
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-14 text-center"
        >
          <a href="https://github.com/IshanMotghare" target="_blank" rel="noopener noreferrer"
            id="view-all-github"
            className="pixel-btn pixel-btn-purple inline-flex items-center gap-3 px-10 py-4">
            <GitBranch size={15} />
            {isPro ? "MORE PROJECTS ON GITHUB" : "VIEW ALL ON GITHUB"}
          </a>
        </motion.div>
      </div>
    </section>
  );
}

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ExternalLink, Github, Sparkles, Boxes, HeartPulse, Film, Bike, type LucideIcon } from "lucide-react";
import type { MouseEvent } from "react";
import { useRef } from "react";
import { SectionHeader } from "./about";

type Project = {
  title: string;
  tagline: string;
  description: string;
  tech: string[];
  live?: string;
  code?: string;
  icon: LucideIcon;
  accent: "purple" | "blue" | "green" | "pink" | "orange";
  preview: "chart" | "chain" | "map" | "movie" | "bike";
};

const projects: Project[] = [
  {
    title: "WasteWise AI",
    tagline: "Food Waste Prediction System",
    description: "ML-powered platform that predicts surplus food and helps cafeterias cut waste in real time.",
    tech: ["Python", "ML", "React", "FastAPI"],
    live: "https://tanstack-start-app.db7445471.workers.dev",
    code: "https://github.com/debasish90-d",
    icon: Sparkles,
    accent: "green",
    preview: "chart",
  },
  {
    title: "AgriChain",
    tagline: "Blockchain Supply Chain",
    description: "Transparent farmer-to-buyer tracking using smart contracts for tamper-proof provenance.",
    tech: ["Solidity", "Web3", "React", "Node"],
    code: "https://github.com/debasish90-d",
    icon: Boxes,
    accent: "purple",
    preview: "chain",
  },
  {
    title: "MedHelp",
    tagline: "Healthcare Assistance",
    description: "Find medicines and nearby healthcare services with intelligent location-based search.",
    tech: ["React", "Node", "Maps API", "MongoDB"],
    code: "https://github.com/debasish90-d",
    icon: HeartPulse,
    accent: "pink",
    preview: "map",
  },
  {
    title: "Debs Review",
    tagline: "Movie Discovery Platform",
    description: "Netflix-style movie search and review experience powered by external APIs.",
    tech: ["React", "TMDB API", "Tailwind"],
    code: "https://github.com/debasish90-d",
    icon: Film,
    accent: "blue",
    preview: "movie",
  },
  {
    title: "BikeHub",
    tagline: "Bike Marketplace",
    description: "Buy and sell bikes with smart filtering, listings, and a frictionless browsing experience.",
    tech: ["React", "AWS S3", "Node", "MongoDB"],
    live: "http://bike-marketplace-raja-frontend-5728.s3-website.ap-south-1.amazonaws.com",
    code: "https://github.com/debasish90-d",
    icon: Bike,
    accent: "orange",
    preview: "bike",
  },
];

const accentMap = {
  purple: { glow: "shadow-[0_0_60px_-15px_oklch(0.7_0.22_295/0.6)]", text: "text-brand-purple", bg: "bg-brand-purple/10" },
  blue:   { glow: "shadow-[0_0_60px_-15px_oklch(0.72_0.2_240/0.6)]", text: "text-brand-blue",   bg: "bg-brand-blue/10" },
  green:  { glow: "shadow-[0_0_60px_-15px_oklch(0.78_0.18_160/0.6)]",text: "text-brand-green",  bg: "bg-brand-green/10" },
  pink:   { glow: "shadow-[0_0_60px_-15px_oklch(0.7_0.22_350/0.6)]", text: "text-[oklch(0.72_0.22_350)]", bg: "bg-[oklch(0.72_0.22_350/0.1)]" },
  orange: { glow: "shadow-[0_0_60px_-15px_oklch(0.75_0.2_45/0.6)]",  text: "text-[oklch(0.75_0.2_45)]",   bg: "bg-[oklch(0.75_0.2_45/0.1)]" },
};

function PreviewChart() {
  const bars = [40, 65, 35, 80, 55, 90, 70];
  return (
    <div className="absolute inset-0 flex items-end gap-1.5 p-6">
      {bars.map((h, i) => (
        <motion.div
          key={i}
          initial={{ height: 0 }} whileInView={{ height: `${h}%` }} viewport={{ once: true }}
          transition={{ delay: i * 0.08, duration: 0.7, ease: "easeOut" }}
          className="flex-1 rounded-t-md gradient-bg opacity-80"
        />
      ))}
    </div>
  );
}
function PreviewChain() {
  return (
    <div className="absolute inset-0 flex items-center justify-around px-6">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="flex items-center">
          <motion.div
            initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
            transition={{ delay: i * 0.15, type: "spring" }}
            className="w-10 h-10 rounded-lg glass grid place-items-center text-xs font-mono font-bold gradient-text"
          >0x{i}</motion.div>
          {i < 3 && <div className="w-6 h-px bg-gradient-to-r from-brand-purple to-brand-blue mx-1" />}
        </div>
      ))}
    </div>
  );
}
function PreviewMap() {
  return (
    <div className="absolute inset-0 grid-pattern opacity-60">
      <div className="absolute top-1/3 left-1/4 w-3 h-3 rounded-full bg-brand-green animate-ping" />
      <div className="absolute top-1/3 left-1/4 w-3 h-3 rounded-full bg-brand-green" />
      <div className="absolute bottom-1/3 right-1/3 w-3 h-3 rounded-full bg-brand-purple animate-ping" />
      <div className="absolute bottom-1/3 right-1/3 w-3 h-3 rounded-full bg-brand-purple" />
      <div className="absolute top-1/2 left-1/2 w-3 h-3 rounded-full bg-brand-blue animate-ping" />
      <div className="absolute top-1/2 left-1/2 w-3 h-3 rounded-full bg-brand-blue" />
    </div>
  );
}
function PreviewMovie() {
  return (
    <div className="absolute inset-0 flex gap-2 p-4 items-center">
      {[1, 2, 3, 4].map((i) => (
        <motion.div
          key={i}
          initial={{ x: 30, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className="flex-1 aspect-[2/3] rounded-md bg-gradient-to-br from-brand-purple/40 to-brand-blue/40"
        />
      ))}
    </div>
  );
}
function PreviewBike() {
  return (
    <div className="absolute inset-0 grid grid-cols-2 gap-2 p-4">
      {[1, 2, 3, 4].map((i) => (
        <motion.div
          key={i}
          initial={{ scale: 0.8, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }}
          transition={{ delay: i * 0.08 }}
          className="rounded-lg bg-gradient-to-br from-brand-green/30 to-brand-blue/30 grid place-items-center"
        >
          <Bike className="w-6 h-6 text-foreground/60" />
        </motion.div>
      ))}
    </div>
  );
}

const previewMap = { chart: PreviewChart, chain: PreviewChain, map: PreviewMap, movie: PreviewMovie, bike: PreviewBike };

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 20 });

  const handleMouse = (e: MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const handleLeave = () => { x.set(0); y.set(0); };

  const accent = accentMap[project.accent];
  const Preview = previewMap[project.preview];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.1 }}
      className="group h-full"
      style={{ perspective: 1200 }}
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMouse}
        onMouseLeave={handleLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className={`relative h-full glass rounded-3xl p-6 overflow-hidden transition-shadow duration-500 hover:${accent.glow}`}
      >
        {/* Preview area */}
        <div className="relative h-44 rounded-2xl overflow-hidden bg-gradient-to-br from-secondary/80 to-card/40 border border-border/50">
          <Preview />
          <div className={`absolute top-3 right-3 w-9 h-9 rounded-lg ${accent.bg} ${accent.text} grid place-items-center backdrop-blur-md`}>
            <project.icon className="w-4 h-4" />
          </div>
        </div>

        <div className="mt-5">
          <p className={`text-xs font-medium ${accent.text} uppercase tracking-wider`}>{project.tagline}</p>
          <h3 className="mt-1 text-xl font-display font-bold">{project.title}</h3>
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-2">{project.description}</p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <span key={t} className="text-[11px] px-2 py-0.5 rounded-md bg-secondary/80 text-foreground/80 font-medium">
                {t}
              </span>
            ))}
          </div>

          <div className="mt-5 flex gap-2">
            {project.live && (
              <a
                href={project.live} target="_blank" rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg gradient-bg text-white text-sm font-medium hover:shadow-lg hover:shadow-brand-purple/30 transition-shadow"
              >
                <ExternalLink className="w-3.5 h-3.5" /> Live
              </a>
            )}
            {project.code && (
              <a
                href={project.code} target="_blank" rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-border bg-secondary/40 text-sm font-medium hover:bg-secondary transition-colors"
              >
                <Github className="w-3.5 h-3.5" /> Code
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="relative py-28 px-6">
      <div className="absolute inset-0 mesh-bg opacity-40 pointer-events-none" />
      <div className="relative max-w-7xl mx-auto">
        <SectionHeader eyebrow="Projects" title="Things I've built" subtitle="A handful of products spanning AI, blockchain, healthcare, and consumer apps." />
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => <ProjectCard key={p.title} project={p} index={i} />)}
        </div>
      </div>
    </section>
  );
}

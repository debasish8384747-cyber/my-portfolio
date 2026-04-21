import { motion } from "framer-motion";
import { ArrowDown, Download, Github, Linkedin, Mail, Sparkles } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: 0.1 + i * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }
  }),
};

export function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16">
      {/* Animated mesh background */}
      <div className="absolute inset-0 mesh-bg" />
      <div className="absolute inset-0 grid-pattern opacity-40" />

      {/* Floating blobs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-brand-purple/30 blur-3xl animate-blob" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-brand-blue/30 blur-3xl animate-blob" style={{ animationDelay: "4s" }} />
      <div className="absolute top-1/2 left-1/3 w-72 h-72 rounded-full bg-brand-green/20 blur-3xl animate-blob" style={{ animationDelay: "8s" }} />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          variants={fadeUp} initial="hidden" animate="show" custom={0}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs font-medium mb-6"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-green opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-green" />
          </span>
          Available for opportunities
          <Sparkles className="w-3 h-3 text-brand-purple" />
        </motion.div>

        <motion.h1
          variants={fadeUp} initial="hidden" animate="show" custom={1}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.05] tracking-tight"
        >
          Debasish <span className="gradient-text">Behera</span>
        </motion.h1>

        <motion.p
          variants={fadeUp} initial="hidden" animate="show" custom={2}
          className="mt-5 text-base sm:text-lg md:text-xl font-medium text-muted-foreground"
        >
          Full Stack Developer <span className="text-brand-purple">·</span> AI &amp; Computer Vision Enthusiast
        </motion.p>

        <motion.p
          variants={fadeUp} initial="hidden" animate="show" custom={3}
          className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-muted-foreground/80"
        >
          Building real-world systems in <span className="text-foreground font-medium">blockchain</span>,{" "}
          <span className="text-foreground font-medium">healthcare</span>, and{" "}
          <span className="text-foreground font-medium">AI</span> to solve impactful problems.
        </motion.p>

        <motion.div
          variants={fadeUp} initial="hidden" animate="show" custom={4}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#projects"
            className="group relative inline-flex items-center gap-2 px-6 py-3 rounded-xl gradient-bg text-white font-medium shadow-lg shadow-brand-purple/30 hover:shadow-brand-purple/50 hover:-translate-y-0.5 transition-all"
          >
            View Projects
            <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
          </a>
          <a
            href="/resume.pdf"
            download
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass font-medium hover:-translate-y-0.5 transition-all"
          >
            <Download className="w-4 h-4" />
            Download Resume
          </a>
        </motion.div>

        <motion.div
          variants={fadeUp} initial="hidden" animate="show" custom={5}
          className="mt-10 flex items-center justify-center gap-3"
        >
          {[
            { icon: Github, href: "https://github.com/debasish90-d", label: "GitHub" },
            { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
            { icon: Mail, href: "mailto:debasishbehera488@gmail.com", label: "Email" },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
              className="grid place-items-center w-11 h-11 rounded-xl glass hover:scale-110 hover:text-brand-purple transition-all"
            >
              <Icon className="w-4 h-4" />
            </a>
          ))}
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}
          className="flex flex-col items-center gap-1 text-xs"
        >
          <span>Scroll</span>
          <ArrowDown className="w-3 h-3" />
        </motion.div>
      </motion.div>
    </section>
  );
}

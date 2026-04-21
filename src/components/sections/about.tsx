import { motion, useInView, useMotionValue, animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { GraduationCap, Code2, Brain, Trophy, Rocket } from "lucide-react";

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const mv = useMotionValue(0);
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(mv, to, { duration: 2, ease: "easeOut", onUpdate: (v) => setVal(Math.floor(v)) });
    return () => controls.stop();
  }, [inView, to, mv]);

  return <span ref={ref}>{val}{suffix}</span>;
}

const cards = [
  { icon: GraduationCap, label: "Education", value: "B.Tech CSE", sub: "GCE Kalahandi", color: "brand-purple" },
  { icon: Code2, label: "Stack", value: "MERN", sub: "React · Node · Mongo", color: "brand-blue" },
  { icon: Brain, label: "AI Tools", value: "OpenCV", sub: "MediaPipe · ML", color: "brand-green" },
];

const stats = [
  { icon: Trophy, value: 100, suffix: "+", label: "LeetCode Problems" },
  { icon: Rocket, value: 4, suffix: "+", label: "Projects Built" },
  { icon: Brain, value: 3, suffix: "+", label: "AI Experiments" },
  { icon: Code2, value: 15, suffix: "k+", label: "Lines of Code" },
];

export function About() {
  return (
    <section id="about" className="relative py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader eyebrow="About" title="Crafting impact through code" />

        <div className="mt-14 grid lg:grid-cols-5 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 glass rounded-3xl p-8 md:p-10"
          >
            <p className="text-lg leading-relaxed text-foreground/90">
              I'm a Computer Science undergrad passionate about building products that{" "}
              <span className="gradient-text font-semibold">solve real problems</span>.
              From blockchain-backed supply chains to AI-powered healthcare assistants,
              I love turning ambitious ideas into shipped software.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              When I'm not shipping code, I'm grinding LeetCode, exploring computer vision with OpenCV &amp; MediaPipe,
              or experimenting with the latest in AI tooling.
            </p>

            <div className="mt-8 grid sm:grid-cols-3 gap-4">
              {cards.map((c, i) => (
                <motion.div
                  key={c.label}
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  whileHover={{ y: -4 }}
                  className="rounded-2xl border border-border/60 bg-card/50 p-5 hover:border-primary/40 transition-colors"
                >
                  <c.icon className={`w-5 h-5 text-${c.color}`} />
                  <p className="mt-3 text-xs uppercase tracking-wider text-muted-foreground">{c.label}</p>
                  <p className="text-lg font-display font-semibold mt-1">{c.value}</p>
                  <p className="text-xs text-muted-foreground">{c.sub}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2 grid grid-cols-2 gap-4"
          >
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                whileHover={{ scale: 1.03 }}
                initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="glass rounded-2xl p-5 flex flex-col justify-between min-h-[140px]"
              >
                <s.icon className="w-5 h-5 text-brand-purple" />
                <div>
                  <p className="text-3xl font-display font-bold gradient-text">
                    <Counter to={s.value} suffix={s.suffix} />
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function SectionHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-center max-w-2xl mx-auto"
    >
      <span className="inline-block px-3 py-1 text-xs font-medium tracking-widest uppercase text-brand-purple bg-brand-purple/10 rounded-full">
        {eyebrow}
      </span>
      <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight">{title}</h2>
      {subtitle && <p className="mt-3 text-muted-foreground">{subtitle}</p>}
    </motion.div>
  );
}

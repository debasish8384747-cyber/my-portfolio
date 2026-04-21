import { motion, useInView, useMotionValue, animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Activity, GitCommit, Trophy, Zap } from "lucide-react";
import { SectionHeader } from "./about";

function StatCounter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const mv = useMotionValue(0);
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(mv, to, { duration: 2.2, ease: "easeOut", onUpdate: (v) => setVal(Math.floor(v)) });
    return () => c.stop();
  }, [inView, to, mv]);
  return <span ref={ref}>{val}{suffix}</span>;
}

// 7x20 grid heatmap
const heatmap = Array.from({ length: 7 * 20 }, (_, i) => {
  const seed = (i * 9301 + 49297) % 233280 / 233280;
  return Math.floor(seed * 5);
});

const stats = [
  { icon: Trophy, label: "LeetCode Solved", value: 100, suffix: "+", color: "brand-green" },
  { icon: GitCommit, label: "Commits This Year", value: 420, suffix: "", color: "brand-purple" },
  { icon: Zap, label: "Projects Shipped", value: 5, suffix: "", color: "brand-blue" },
  { icon: Activity, label: "Active Streak", value: 28, suffix: "d", color: "brand-purple" },
];

export function Dashboard() {
  return (
    <section id="dashboard" className="relative py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader eyebrow="Live Dashboard" title="Stats that move" subtitle="A snapshot of recent activity, commits, and problem-solving streaks." />

        <div className="mt-14 grid lg:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 glass rounded-3xl p-7"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Contribution Activity</p>
                <h3 className="text-xl font-display font-semibold mt-1">Last 20 weeks</h3>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <span>Less</span>
                {[0, 1, 2, 3, 4].map((l) => (
                  <div key={l} className="w-2.5 h-2.5 rounded-sm" style={{
                    background: l === 0 ? "var(--secondary)" :
                      `oklch(${0.4 + l * 0.08} ${0.15 + l * 0.02} 280 / ${0.3 + l * 0.18})`
                  }} />
                ))}
                <span>More</span>
              </div>
            </div>
            <div className="grid grid-flow-col grid-rows-7 gap-1">
              {heatmap.map((level, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
                  transition={{ delay: i * 0.003, duration: 0.3 }}
                  className="aspect-square rounded-sm"
                  style={{
                    background: level === 0 ? "var(--secondary)" :
                      `oklch(${0.4 + level * 0.08} ${0.15 + level * 0.02} 280 / ${0.3 + level * 0.18})`
                  }}
                />
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                whileHover={{ y: -4 }}
                className="glass rounded-2xl p-5 flex flex-col justify-between min-h-[150px]"
              >
                <div className={`w-9 h-9 rounded-lg bg-${s.color}/15 grid place-items-center`}>
                  <s.icon className={`w-4 h-4 text-${s.color}`} />
                </div>
                <div>
                  <p className="text-2xl font-display font-bold gradient-text">
                    <StatCounter to={s.value} suffix={s.suffix} />
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">{s.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

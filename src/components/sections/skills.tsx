import { motion } from "framer-motion";
import { Layout, Server, Database, Brain } from "lucide-react";
import { SectionHeader } from "./about";

const groups = [
  {
    icon: Layout, title: "Frontend", color: "brand-purple",
    skills: [
      { name: "React", level: 92 },
      { name: "Tailwind CSS", level: 95 },
      { name: "TypeScript", level: 80 },
      { name: "HTML / CSS", level: 95 },
    ],
  },
  {
    icon: Server, title: "Backend", color: "brand-blue",
    skills: [
      { name: "Node.js", level: 85 },
      { name: "Express", level: 82 },
      { name: "REST APIs", level: 88 },
    ],
  },
  {
    icon: Database, title: "Databases", color: "brand-green",
    skills: [
      { name: "MongoDB", level: 85 },
      { name: "MySQL", level: 78 },
      { name: "Firebase", level: 75 },
    ],
  },
  {
    icon: Brain, title: "AI / ML", color: "brand-purple",
    skills: [
      { name: "OpenCV", level: 80 },
      { name: "MediaPipe", level: 75 },
      { name: "Python", level: 82 },
    ],
  },
];

export function Skills() {
  return (
    <section id="skills" className="relative py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader eyebrow="Skills" title="Tools of the trade" />
        <div className="mt-14 grid md:grid-cols-2 gap-6">
          {groups.map((g, gi) => (
            <motion.div
              key={g.title}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: gi * 0.1 }}
              className="glass rounded-3xl p-7 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-10 h-10 rounded-xl bg-${g.color}/15 grid place-items-center`}>
                  <g.icon className={`w-5 h-5 text-${g.color}`} />
                </div>
                <h3 className="text-lg font-display font-semibold">{g.title}</h3>
              </div>
              <div className="space-y-4">
                {g.skills.map((s, i) => (
                  <div key={s.name}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="font-medium">{s.name}</span>
                      <span className="text-muted-foreground tabular-nums">{s.level}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-secondary/80 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }} whileInView={{ width: `${s.level}%` }} viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: i * 0.1, ease: "easeOut" }}
                        className="h-full gradient-bg rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

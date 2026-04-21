import { motion } from "framer-motion";
import { Award, Briefcase, GraduationCap, Brain } from "lucide-react";
import { SectionHeader } from "./about";

const items = [
  { icon: Brain, year: "2024", title: "AI / ML Course", org: "Online Certification", desc: "Hands-on with neural networks, computer vision, and model deployment.", color: "brand-purple" },
  { icon: Briefcase, year: "2024", title: "Data Analytics Simulation", org: "Forage Virtual Internship", desc: "Real-world data exploration and visualization workflows.", color: "brand-blue" },
  { icon: Briefcase, year: "2023", title: "Software Internship", org: "Industry Experience", desc: "Built production features in a fast-moving team environment.", color: "brand-green" },
  { icon: GraduationCap, year: "2022 – Present", title: "B.Tech CSE", org: "GCE Kalahandi", desc: "Specialising in algorithms, systems, and applied AI.", color: "brand-purple" },
];

export function Experience() {
  return (
    <section id="experience" className="relative py-28 px-6">
      <div className="max-w-4xl mx-auto">
        <SectionHeader eyebrow="Journey" title="Experience & learning" />

        <div className="relative mt-16">
          <div className="absolute left-4 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-border to-transparent" />

          <div className="space-y-10">
            {items.map((it, i) => {
              const left = i % 2 === 0;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: left ? -30 : 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6 }}
                  className={`relative flex md:items-center ${left ? "md:flex-row" : "md:flex-row-reverse"}`}
                >
                  <div className="md:w-1/2 pl-12 md:px-8">
                    <div className="glass rounded-2xl p-5 hover:scale-[1.02] transition-transform">
                      <div className="flex items-center gap-2 mb-2">
                        <Award className="w-3.5 h-3.5 text-brand-purple" />
                        <span className="text-xs font-mono text-muted-foreground">{it.year}</span>
                      </div>
                      <h3 className="font-display font-semibold text-lg">{it.title}</h3>
                      <p className="text-xs text-brand-purple font-medium mt-0.5">{it.org}</p>
                      <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{it.desc}</p>
                    </div>
                  </div>

                  <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 -translate-y-0">
                    <div className={`w-8 h-8 rounded-full glass grid place-items-center bg-${it.color}/20`}>
                      <it.icon className={`w-3.5 h-3.5 text-${it.color}`} />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

import { motion } from "motion/react";

const education = [
  {
    degree: "MA in Digital Experience Design",
    school: "Royal College of Art",
    year: "2022 — 2024"
  },
  {
    degree: "BFA in Graphic Design",
    school: "Parsons School of Design",
    year: "2018 — 2022"
  }
];

const experience = [
  {
    role: "Senior Creative Designer",
    company: "Nebula Studios",
    period: "2024 — Present",
    desc: "Leading the visual direction for high-end digital products and immersive web experiences."
  },
  {
    role: "UI/UX Designer",
    company: "Future Logic",
    period: "2022 — 2024",
    desc: "Developed complex design systems and interactive prototypes for fintech startups."
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-32 relative">
      <div className="container mx-auto px-8 md:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-32">
          {/* Education - Aligned Left */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            id="education"
          >
            <h2 className="text-4xl md:text-6xl font-serif mb-16 text-glow-cyan uppercase tracking-widest">Education</h2>
            <div className="space-y-12">
              {education.map((item, i) => (
                <div key={i} className="relative pl-8 border-l border-electric-cyan/30">
                  <div className="absolute top-0 left-[-4px] w-2 h-2 bg-electric-cyan rounded-full bloom" />
                  <h3 className="text-xl font-bold mb-2">{item.degree}</h3>
                  <p className="text-white/60 text-sm mb-1">{item.school}</p>
                  <p className="text-electric-cyan/80 text-xs font-mono tracking-widest">{item.year}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Experience - Aligned Right/Center */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-4xl md:text-6xl font-serif mb-16 text-glow-cyan uppercase tracking-widest lg:text-right">Experience</h2>
            <div className="space-y-12">
              {experience.map((item, i) => (
                <div key={i} className="glass p-8 relative group hover:border-electric-cyan/50 transition-all duration-500">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-4">
                    <h3 className="text-xl font-bold group-hover:text-electric-cyan transition-colors">{item.role}</h3>
                    <span className="text-xs font-mono bg-white/10 px-3 py-1 rounded-full text-white/60">{item.period}</span>
                  </div>
                  <p className="text-white/80 text-sm font-serif italic mb-4">{item.company}</p>
                  <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
                  
                  {/* Decorative Sparkle */}
                  <div className="sparkle absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

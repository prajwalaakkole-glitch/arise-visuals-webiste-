import { motion } from "motion/react";
import { Cpu, Layout, PenTool, Terminal, Zap, Globe } from "lucide-react";

const designTools = [
  { name: "Photoshop", icon: PenTool },
  { name: "Illustrator", icon: Layout },
  { name: "After Effects", icon: Zap },
  { name: "Figma", icon: Globe }
];

const aiTools = [
  { name: "ChatGPT", icon: Terminal },
  { name: "Midjourney", icon: Cpu },
  { name: "Stable Diffusion", icon: Zap },
  { name: "Claude", icon: Terminal }
];

export default function Skills() {
  return (
    <section id="skills" className="py-32 relative bg-white/5">
      <div className="container mx-auto px-8 md:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Design Tools */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-serif mb-12 text-glow-cyan">Design Tools</h2>
            <div className="grid grid-cols-2 gap-6">
              {designTools.map((tool, i) => (
                <div key={i} className="glass p-6 flex items-center gap-4 group hover:bg-white/10 transition-all">
                  <tool.icon className="w-6 h-6 text-electric-cyan bloom group-hover:scale-110 transition-transform" />
                  <span className="text-sm font-medium tracking-widest uppercase">{tool.name}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* AI Tools */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-serif mb-12 text-glow-cyan">AI Tools</h2>
            <div className="grid grid-cols-2 gap-6">
              {aiTools.map((tool, i) => (
                <div key={i} className="glass p-6 flex items-center gap-4 group hover:bg-white/10 transition-all">
                  <tool.icon className="w-6 h-6 text-ultraviolet group-hover:scale-110 transition-transform" />
                  <span className="text-sm font-mono tracking-widest text-white/80">{tool.name}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

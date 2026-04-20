import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

const projects = [
  {
    title: "Aura Magazine",
    category: "Print / Editorial",
    image: "https://picsum.photos/seed/aura/1200/800",
    description: "A high-gloss fashion editorial exploring the intersection of light and fabric."
  },
  {
    title: "Cyber Tote",
    category: "Brand Identity",
    image: "https://picsum.photos/seed/tote/1200/800",
    description: "Minimalist brand identity for a sustainable futurist accessories label."
  },
  {
    title: "Neon Grid",
    category: "Social Media",
    image: "https://picsum.photos/seed/grid/1200/800",
    description: "A comprehensive social media strategy for a high-end tech startup."
  }
];

interface ProjectItemProps {
  key?: string | number;
  project: {
    title: string;
    category: string;
    image: string;
    description: string;
  };
  index: number;
}

function ProjectItem({ project, index }: ProjectItemProps) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const isEven = index % 2 === 0;

  return (
    <div ref={ref} className={`flex flex-col ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"} items-center gap-20 mb-40`}>
      {/* Image Side (60%) */}
      <motion.div 
        className="w-full lg:w-[60%] aspect-[3/2] overflow-hidden glass group relative"
        whileHover={{ scale: 0.98 }}
        transition={{ duration: 0.5 }}
      >
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-midnight/20 group-hover:bg-transparent transition-colors duration-500" />
      </motion.div>

      {/* Text Side (40%) */}
      <motion.div 
        style={{ y }}
        className="w-full lg:w-[40%] text-center lg:text-left"
      >
        <span className="text-xs font-bold tracking-[0.5em] uppercase text-electric-cyan mb-4 block">
          {project.category}
        </span>
        <h3 className="text-5xl md:text-7xl mb-8 leading-tight font-serif">
          {project.title.split(' ')[0]} <span className="italic font-light">{project.title.split(' ')[1]}</span>
        </h3>
        <p className="text-white/60 text-lg leading-relaxed mb-10 font-sans">
          {project.description}
        </p>
        <button className="px-8 py-3 border border-white/20 hover:border-electric-cyan hover:text-electric-cyan transition-all duration-300 uppercase tracking-widest text-xs font-bold font-sans">
          View Project
        </button>
      </motion.div>
    </div>
  );
}

export default function Gallery() {
  return (
    <section id="work" className="py-32 relative">
      <div className="container mx-auto px-8 md:px-20">
        <div className="mb-32 flex justify-between items-end">
          <div>
            <h2 className="text-4xl md:text-6xl mb-4 text-glow-cyan">Selected <span className="italic">Works</span></h2>
            <div className="w-20 h-[1px] bg-electric-cyan bloom" />
          </div>
          <span className="hidden md:block text-[10px] tracking-[0.5em] uppercase text-white/30 font-bold">
            NEBULA ARCHIVE — VOL. 01
          </span>
        </div>

        <div>
          {projects.map((project, index) => (
            <ProjectItem key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

import { motion } from "motion/react";

export default function Navigation() {
  const navItems = ["Hero", "About", "Education", "Experience", "Skills", "Contact"];

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "circOut" }}
      className="fixed top-0 left-0 right-0 z-50 glass h-20 flex items-center justify-center"
    >
      <div className="container mx-auto px-8 flex items-center justify-between">
        <div className="text-xl font-serif tracking-[0.2em] text-glow-cyan">NEBULA 2026</div>
        <div className="flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-xs font-medium tracking-widest uppercase text-white/70 hover:text-electric-cyan transition-all duration-300 relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-electric-cyan group-hover:w-full transition-all duration-300 shadow-[0_0_8px_var(--color-electric-cyan)]" />
            </a>
          ))}
        </div>
      </div>
    </motion.nav>
  );
}


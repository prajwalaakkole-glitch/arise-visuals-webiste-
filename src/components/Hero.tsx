import { motion } from "motion/react";

export default function Hero() {
  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Floating Prisms / Stars */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div 
            key={i}
            className="sparkle animate-twinkle"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              transform: `scale(${0.5 + Math.random()})`
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative inline-block"
        >
          {/* Glass Texture Overlay Title */}
          <div className="relative">
            <h1 className="text-[14vw] md:text-[10vw] leading-none font-serif uppercase tracking-[0.2em] text-white mix-blend-difference">
              Portfolio
            </h1>
            <div className="absolute inset-0 bg-white/5 backdrop-blur-[2px] pointer-events-none rounded-lg" />
          </div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1.5 }}
            className="mt-4 flex items-center justify-center gap-4"
          >
            <div className="h-[1px] w-12 bg-electric-cyan bloom" />
            <span className="text-2xl md:text-4xl font-serif italic tracking-widest text-prismatic-white">2026</span>
            <div className="h-[1px] w-12 bg-electric-cyan bloom" />
          </motion.div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-12 text-sm md:text-base font-sans tracking-[0.4em] uppercase text-white/50"
        >
          Deep Nebula Futurism / Digital Interface
        </motion.p>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase text-white/30">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-electric-cyan to-transparent" />
      </motion.div>
    </section>
  );
}


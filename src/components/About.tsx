import { motion } from "motion/react";

export default function About() {
  return (
    <section id="about" className="py-32 relative">
      <div className="container mx-auto px-8 md:px-20">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          {/* Profile Image with Soft Glow Border */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="absolute -inset-4 rounded-full border border-electric-cyan/30 bloom animate-pulse" />
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-2 border-white/10 relative z-10">
              <img
                src="https://picsum.photos/seed/nebula-designer/800/800"
                alt="Profile"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Sparkle Decoration */}
            <div className="sparkle absolute -top-4 -right-4 w-6 h-6 animate-twinkle" />
            <div className="sparkle absolute -bottom-4 -left-4 w-4 h-4 animate-twinkle" style={{ animationDelay: "1s" }} />
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="flex-1"
          >
            <h2 className="text-7xl md:text-9xl font-serif mb-8 text-glow-cyan">Hello.</h2>
            <p className="text-lg md:text-xl text-white/80 leading-relaxed font-sans mb-8">
              I am a Creative Developer & UI Designer obsessed with the intersection of high-tech elegance and human-centric design. My work explores the boundaries of digital interfaces, blending Y2K nostalgia with futuristic precision.
            </p>
            <p className="text-base text-white/60 leading-relaxed max-w-2xl">
              Based in the digital ether, I craft premium experiences for high-end creative agencies, tech startups, and editorial clients who demand a cutting-edge perspective.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}


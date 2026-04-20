import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Gallery from "./components/Gallery";
import Footer from "./components/Footer";
import { motion, useScroll, useSpring } from "motion/react";

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative min-h-screen selection:bg-electric-cyan selection:text-royal">
      {/* Starfield Background */}
      <div className="starfield" />
      
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-electric-cyan to-ultraviolet z-[100] origin-left"
        style={{ scaleX }}
      />

      <Navigation />
      
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Gallery />
      </main>

      <Footer />
    </div>
  );
}


import { motion } from "motion/react";
import { Phone, MapPin, Mail, Instagram, Twitter, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="relative pt-32 pb-12 overflow-hidden border-t border-white/10">
      {/* Background Sparkles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <div 
            key={i}
            className="sparkle animate-twinkle"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`
            }}
          />
        ))}
      </div>
      
      <div className="container mx-auto px-8 md:px-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-20 mb-32">
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-xs font-bold tracking-[0.4em] uppercase text-electric-cyan mb-10">Contact</h3>
            <div className="space-y-8">
              <a href="tel:+1234567890" className="flex items-center gap-6 text-white/60 hover:text-white transition-colors group">
                <div className="w-10 h-10 glass rounded-full flex items-center justify-center group-hover:border-electric-cyan transition-colors">
                  <Phone size={16} />
                </div>
                <span className="text-sm tracking-widest">+1 (234) 567-890</span>
              </a>
              <a href="mailto:hello@nebula2026.com" className="flex items-center gap-6 text-white/60 hover:text-white transition-colors group">
                <div className="w-10 h-10 glass rounded-full flex items-center justify-center group-hover:border-ultraviolet transition-colors">
                  <Mail size={16} />
                </div>
                <span className="text-sm tracking-widest">hello@nebula2026.com</span>
              </a>
              <div className="flex items-center gap-6 text-white/60">
                <div className="w-10 h-10 glass rounded-full flex items-center justify-center">
                  <MapPin size={16} />
                </div>
                <span className="text-sm tracking-widest">Digital Ether / NYC</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center">
            <h3 className="text-xs font-bold tracking-[0.4em] uppercase text-white/40 mb-10">Connect</h3>
            <div className="flex gap-6">
              {[Instagram, Twitter, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-14 h-14 glass rounded-full flex items-center justify-center hover:bg-electric-cyan hover:text-royal transition-all duration-500 group">
                  <Icon size={20} className="group-hover:scale-110 transition-transform" />
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center md:items-end">
            <h3 className="text-xs font-bold tracking-[0.4em] uppercase text-ultraviolet mb-10">Newsletter</h3>
            <div className="w-full max-w-xs">
              <div className="relative">
                <input 
                  type="email" 
                  placeholder="ENTER EMAIL" 
                  className="w-full bg-transparent border-b border-white/20 py-3 px-2 text-xs tracking-[0.3em] focus:outline-none focus:border-electric-cyan transition-colors"
                />
                <button className="absolute right-0 bottom-3 text-[10px] font-bold tracking-[0.2em] text-white/40 hover:text-electric-cyan transition-colors">SUBMIT</button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] tracking-[0.4em] uppercase text-white/20 font-bold border-t border-white/5 pt-12">
          <span>© 2026 NEBULA PORTFOLIO. ALL RIGHTS RESERVED.</span>
          <div className="flex gap-12">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}


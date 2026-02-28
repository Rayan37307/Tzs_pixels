import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bot, Code, Palette, Film, Activity, Shield, Video, TrendingUp, ShoppingCart,
  ChevronDown, ArrowRight, Terminal, Zap, Eye, Lock, Menu, X, Globe
} from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-40 transition-all duration-300 ${scrolled ? 'bg-bg-dark/80 backdrop-blur-md border-b border-white/5 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <div className="font-display font-bold text-xl tracking-widest text-white">
          TZS <span className="text-gold">PIXELS.</span>
        </div>
        
        <div className="hidden md:flex items-center space-x-8">
          {['Home', 'About', 'Services', 'Demo'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-mono text-white/70 hover:text-gold transition-colors uppercase tracking-wider">
              {item}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <button className="px-6 py-2.5 bg-gold text-bg-dark font-bold font-mono text-sm uppercase tracking-wider hover:bg-gold-light transition-colors rounded-sm cursor-pointer">
            Let's Build
          </button>
        </div>

        <button className="md:hidden text-white cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-bg-dark border-b border-white/10 py-4 px-6 flex flex-col space-y-4 md:hidden"
          >
            {['Home', 'About', 'Services', 'Demo'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsOpen(false)} className="text-sm font-mono text-white/70 hover:text-gold transition-colors uppercase tracking-wider">
                {item}
              </a>
            ))}
            <button className="w-full py-3 bg-gold text-bg-dark font-bold font-mono text-sm uppercase tracking-wider hover:bg-gold-light transition-colors rounded-sm mt-4 cursor-pointer">
              Let's Build
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40"></div>
      
      {/* Glowing orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-cyan/5 rounded-full blur-[100px] pointer-events-none mix-blend-screen"></div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-2 glass-panel px-4 py-1.5 rounded-full mb-8"
        >
          <div className="w-2 h-2 rounded-full bg-cyan animate-pulse"></div>
          <span className="font-mono text-xs text-cyan tracking-widest uppercase">System Status: Indefatigable</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[1.1] mb-6"
        >
          FROM THOUGHT <br className="hidden md:block" />
          <span className="text-gradient-gold">TO THRILL.</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10 font-light leading-relaxed"
        >
          Tzs Pixels delivers high-performance web systems and cinematic digital identities for the next generation of SaaS.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6"
        >
          <button className="w-full sm:w-auto px-8 py-4 bg-gold text-bg-dark font-bold font-mono text-sm uppercase tracking-wider hover:bg-gold-light transition-all rounded-sm flex items-center justify-center group cursor-pointer">
            Explore Artifacts
            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="w-full sm:w-auto px-8 py-4 glass-panel text-white font-bold font-mono text-sm uppercase tracking-wider hover:bg-white/10 transition-all rounded-sm cursor-pointer">
            View Services
          </button>
        </motion.div>
      </div>
    </section>
  );
};

const Foundation = () => {
  const values = [
    { title: "Precision & Excellence", desc: "Pixel-perfect execution with uncompromising standards." },
    { title: "Innovation & Creativity", desc: "Pushing boundaries to craft unique digital experiences." },
    { title: "Unity", desc: "Seamless collaboration between design, code, and strategy." },
    { title: "Sustainability", desc: "Building scalable, future-proof architectures." }
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-16 md:w-2/3">
          <h2 className="font-mono text-gold text-sm tracking-widest uppercase mb-4">Our Foundation</h2>
          <p className="text-3xl md:text-4xl font-display font-bold leading-tight">
            Who We Are: A collective of digital architects and cinematic designers building the future of web experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((val, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-panel p-8 rounded-xl pulse-hover"
            >
              <div className="text-gold font-mono text-xs mb-4 opacity-70">0{idx + 1} //</div>
              <h3 className="text-xl font-bold mb-3">{val.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{val.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Metrics = () => {
  const stats = [
    { value: "150+", label: "Projects Delivered" },
    { value: "2+", label: "Years Active" },
    { value: "5+", label: "Countries Reached" },
    { value: "97%", label: "Client Satisfaction" }
  ];

  return (
    <section className="py-20 border-y border-white/5 bg-white/[0.01]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center">
          {stats.map((stat, idx) => (
            <div key={idx} className="space-y-2">
              <div className="text-4xl md:text-5xl font-display font-black text-gradient-gold">{stat.value}</div>
              <div className="font-mono text-xs text-white/50 uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    { icon: <Bot />, title: "AI Automation", desc: "Intelligent workflows and smart integrations." },
    { icon: <Code />, title: "Web Development", desc: "High-performance, scalable web applications." },
    { icon: <Palette />, title: "Visual Design", desc: "Cinematic UI/UX and brand identities." },
    { icon: <Film />, title: "VFX & Animation", desc: "Immersive visual effects and 3D elements." },
    { icon: <Activity />, title: "Motion Graphics", desc: "Dynamic animations that tell a story." },
    { icon: <Shield />, title: "Cybersecurity", desc: "Fortified digital assets and secure architectures." },
    { icon: <Video />, title: "Video Editing", desc: "Professional post-production and grading." },
    { icon: <TrendingUp />, title: "Digital Marketing", desc: "Data-driven growth and conversion strategies." },
    { icon: <ShoppingCart />, title: "E-commerce Scaling", desc: "Optimized storefronts for maximum ROI." }
  ];

  return (
    <section id="services" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-20">
          <h2 className="font-mono text-cyan text-sm tracking-widest uppercase mb-4">The Grid</h2>
          <h3 className="text-4xl md:text-5xl font-display font-black">Service Modules</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="glass-panel p-8 rounded-xl pulse-hover-cyan group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                {React.cloneElement(svc.icon as React.ReactElement, { size: 64 })}
              </div>
              <div className="w-12 h-12 rounded-lg bg-cyan/10 flex items-center justify-center text-cyan mb-6 border border-cyan/20">
                {svc.icon}
              </div>
              <h4 className="text-xl font-bold mb-3">{svc.title}</h4>
              <p className="text-white/50 text-sm leading-relaxed">{svc.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Demo = () => {
  return (
    <section id="demo" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan/5 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 glass-panel px-4 py-1.5 rounded-full mb-6 border-cyan/30">
            <div className="w-2 h-2 rounded-full bg-cyan animate-pulse"></div>
            <span className="font-mono text-xs text-cyan tracking-widest uppercase">TZS INTERFACE | System Status: Active</span>
          </div>
          <h3 className="text-4xl md:text-5xl font-display font-black mb-6">Experience the Future Today.</h3>
        </div>

        <div className="glass-panel-gold rounded-2xl p-2 md:p-4 border border-white/10 shadow-2xl shadow-gold/10">
          <div className="bg-[#050505] rounded-xl overflow-hidden border border-white/5">
            {/* Mock Header */}
            <div className="flex items-center px-4 py-3 border-b border-white/5 bg-white/[0.02]">
              <div className="flex space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              </div>
              <div className="mx-auto font-mono text-xs text-white/30 flex items-center">
                <Lock className="w-3 h-3 mr-2" /> tzs-pixels.core
              </div>
            </div>
            
            {/* Mock Body */}
            <div className="p-6 md:p-12 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="col-span-1 md:col-span-2 space-y-6">
                <div className="font-mono text-sm text-cyan mb-2">&gt; INITIALIZING CORE MODULES...</div>
                <div className="h-4 w-3/4 bg-white/5 rounded overflow-hidden">
                  <motion.div 
                    initial={{ width: "0%" }}
                    whileInView={{ width: "100%" }}
                    transition={{ duration: 2, ease: "easeInOut" }}
                    className="h-full bg-gradient-to-r from-cyan to-gold"
                  ></motion.div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 pt-8">
                  <div className="p-4 border border-white/5 rounded-lg bg-white/[0.01]">
                    <Zap className="text-gold mb-2" />
                    <div className="font-bold text-lg">Lightning Performance</div>
                    <div className="text-xs text-white/40 mt-1 font-mono">Latency: &lt;12ms</div>
                  </div>
                  <div className="p-4 border border-white/5 rounded-lg bg-white/[0.01]">
                    <Eye className="text-cyan mb-2" />
                    <div className="font-bold text-lg">Immersive Visuals</div>
                    <div className="text-xs text-white/40 mt-1 font-mono">Render: WebGL Active</div>
                  </div>
                  <div className="p-4 border border-white/5 rounded-lg bg-white/[0.01] col-span-2">
                    <Shield className="text-white mb-2" />
                    <div className="font-bold text-lg">Advanced Security</div>
                    <div className="text-xs text-white/40 mt-1 font-mono">Encryption: AES-256-GCM | Status: Secured</div>
                  </div>
                </div>
              </div>
              
              <div className="col-span-1 border-l border-white/5 pl-8 hidden md:block">
                <div className="font-mono text-xs text-white/40 space-y-2">
                  <p>SYS.LOG v2.4.1</p>
                  <p className="text-green-400">[OK] Connection established</p>
                  <p className="text-green-400">[OK] Assets loaded</p>
                  <p className="text-green-400">[OK] Security protocols active</p>
                  <p className="text-cyan animate-pulse">&gt; Awaiting user input_</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const faqs = [
    { q: "What is your typical project timeline?", a: "Depending on complexity, projects range from 4 to 12 weeks. We prioritize quality and performance over rushed deliveries." },
    { q: "Do you work with startups or established enterprises?", a: "Both. We scale our cinematic digital identities to fit ambitious startups and established SaaS companies looking to rebrand." },
    { q: "What technologies do you use?", a: "We build on modern stacks: React, Next.js, WebGL, Tailwind CSS, and robust backend architectures tailored to your needs." },
    { q: "How do we start a project?", a: "Click 'Let's Build' to schedule an initial discovery call. We'll discuss your vision, technical requirements, and timeline." }
  ];

  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-32">
      <div className="max-w-3xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="font-mono text-gold text-sm tracking-widest uppercase mb-4">Support</h2>
          <h3 className="text-3xl md:text-4xl font-display font-black">Frequently Asked Questions</h3>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="glass-panel rounded-lg overflow-hidden border border-white/10">
              <button 
                className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none cursor-pointer"
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
              >
                <span className="font-bold text-lg">{faq.q}</span>
                <ChevronDown className={`transform transition-transform ${openIdx === idx ? 'rotate-180 text-gold' : 'text-white/50'}`} />
              </button>
              <AnimatePresence>
                {openIdx === idx && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-6 pb-5 text-white/60 text-sm leading-relaxed"
                  >
                    {faq.a}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-black pt-20 pb-10 relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-gold/5 blur-[100px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start mb-16">
          <div className="mb-8 md:mb-0 text-center md:text-left">
            <div className="font-display font-black text-3xl tracking-widest text-white mb-4">
              TZS <span className="text-gold">PIXELS.</span>
            </div>
            <p className="text-white/40 font-mono text-xs max-w-xs">
              Designing the future of web experiences. High-performance systems for visionary brands.
            </p>
          </div>
          
          <div className="flex space-x-12 text-center md:text-left">
            <div>
              <h4 className="font-bold mb-4 uppercase tracking-wider text-sm">Navigation</h4>
              <ul className="space-y-2 text-white/50 text-sm">
                <li><a href="#home" className="hover:text-gold transition-colors">Home</a></li>
                <li><a href="#about" className="hover:text-gold transition-colors">About</a></li>
                <li><a href="#services" className="hover:text-gold transition-colors">Services</a></li>
                <li><a href="#demo" className="hover:text-gold transition-colors">Demo</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 uppercase tracking-wider text-sm">Social</h4>
              <ul className="space-y-2 text-white/50 text-sm">
                <li><a href="#" className="hover:text-cyan transition-colors">Twitter</a></li>
                <li><a href="#" className="hover:text-cyan transition-colors">LinkedIn</a></li>
                <li><a href="#" className="hover:text-cyan transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-cyan transition-colors">GitHub</a></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs font-mono text-white/30">
          <p>© 2026 Tzs Pixels. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-gold selection:text-black">
      <div className="noise-bg"></div>
      <Navbar />
      <main>
        <Hero />
        <Foundation />
        <Metrics />
        <Services />
        <Demo />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}

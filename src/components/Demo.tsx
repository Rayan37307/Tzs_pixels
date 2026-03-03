import { motion } from 'motion/react';
import { Lock, Zap, Eye, Shield } from 'lucide-react';

const Demo = () => {
  return (
    <section id="demo" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan/5 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 glass-panel px-4 py-1.5 rounded-full mb-6 border-cyan/30">
            <div className="w-2 h-2 rounded-full bg-cyan animate-pulse"></div>
            <span className="font-mono text-xs text-cyan tracking-widest uppercase">Our Platform</span>
          </div>
          <h3 className="text-4xl md:text-5xl font-display font-black mb-6">Built for Performance & Impact.</h3>
        </div>

        <div className="glass-panel-gold rounded-2xl p-2 md:p-4 border border-white/10 shadow-2xl shadow-gold/10">
          <div className="bg-[#050505] rounded-xl overflow-hidden border border-white/5">
            <div className="flex items-center px-4 py-3 border-b border-white/5 bg-white/[0.02]">
              <div className="flex space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              </div>
              <div className="mx-auto font-mono text-xs text-white/30 flex items-center">
                <Lock className="w-3 h-3 mr-2" /> tzs-pixels.com
              </div>
            </div>
            
            <div className="p-6 md:p-12 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="col-span-1 md:col-span-2 space-y-6">
                <div className="font-mono text-sm text-cyan mb-2">&gt; Loading experience...</div>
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
                    <div className="font-bold text-lg">Lightning Fast</div>
                    <div className="text-xs text-white/40 mt-1 font-mono">Load time: Under 2 seconds</div>
                  </div>
                  <div className="p-4 border border-white/5 rounded-lg bg-white/[0.01]">
                    <Eye className="text-cyan mb-2" />
                    <div className="font-bold text-lg">Stunning Visuals</div>
                    <div className="text-xs text-white/40 mt-1 font-mono">Modern, engaging design</div>
                  </div>
                  <div className="p-4 border border-white/5 rounded-lg bg-white/[0.01] col-span-2">
                    <Shield className="text-white mb-2" />
                    <div className="font-bold text-lg">Secure & Reliable</div>
                    <div className="text-xs text-white/40 mt-1 font-mono">Enterprise-grade security</div>
                  </div>
                </div>
              </div>
              
              <div className="col-span-1 border-l border-white/5 pl-8 hidden md:block">
                <div className="font-mono text-xs text-white/40 space-y-2">
                  <p>LATEST PROJECT UPDATES</p>
                  <p className="text-green-400">[✓] Design completed</p>
                  <p className="text-green-400">[✓] Development in progress</p>
                  <p className="text-green-400">[✓] Quality assurance passed</p>
                  <p className="text-cyan animate-pulse">&gt; Ready for launch_</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Demo;

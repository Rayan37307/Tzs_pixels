import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ArrowRight, Sparkles, ChevronDown } from 'lucide-react';
import { useState, useEffect } from 'react';

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  // Parallax effect for background elements
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-gradient-to-b from-bg-dark via-bg-dark to-bg-dark/95"
    >
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0">
        {/* Grid overlay with animation */}
        <div className="absolute inset-0 grid-bg opacity-30" />
        
        {/* Animated gradient orbs */}
        <motion.div 
          animate={{
            x: mousePosition.x * 2,
            y: mousePosition.y * 2,
          }}
          transition={{ type: "spring", stiffness: 50, damping: 30 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-gold/10 via-transparent to-cyan/10 rounded-full blur-[120px] pointer-events-none"
        />
        
        {/* Floating particles */}
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              x: Math.random() * window.innerWidth, 
              y: Math.random() * window.innerHeight,
              scale: 0
            }}
            animate={{ 
              y: [null, -30, 30, -30],
              scale: [0, 1, 0.5, 0],
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
            className="absolute w-1 h-1 bg-gold/30 rounded-full"
          />
        ))}
        
        {/* Geometric shapes */}
        <motion.div 
          animate={{ 
            rotate: 360,
            x: mousePosition.x,
            y: mousePosition.y,
          }}
          transition={{ rotate: { duration: 60, repeat: Infinity, ease: "linear" } }}
          className="absolute top-20 left-10 w-64 h-64 border border-gold/10 rounded-lg -z-10"
        />
        <motion.div 
          animate={{ 
            rotate: -360,
            x: -mousePosition.x,
            y: -mousePosition.y,
          }}
          transition={{ rotate: { duration: 80, repeat: Infinity, ease: "linear" } }}
          className="absolute bottom-20 right-10 w-96 h-96 border border-cyan/10 rounded-full -z-10"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Enhanced Badge with sparkle effect */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          whileHover={{ scale: 1.05 }}
          className="inline-flex items-center space-x-2 glass-panel px-6 py-2 rounded-full mb-8 border border-white/10 group cursor-default"
        >
          <Sparkles className="w-4 h-4 text-gold" />
          <span className="font-mono text-sm text-white/80 tracking-widest uppercase">
            <span className="text-gold">✦</span> Trusted by Industry Leaders <span className="text-cyan">✦</span>
          </span>
          <div className="w-2 h-2 rounded-full bg-cyan animate-pulse" />
        </motion.div>

        {/* Main Heading with enhanced typography */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="font-display text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-[0.9] mb-6">
            <span className="relative inline-block">
              FROM IDEA
              <motion.span 
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1, delay: 0.8 }}
                className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-gold via-cyan to-gold origin-left"
              />
            </span>
            <br className="hidden md:block" />
            <span className="relative inline-block mt-2">
              <span className="text-gradient-gold">TO REALITY</span>
              <span className="text-white">.</span>
            </span>
          </h1>
        </motion.div>

        {/* Enhanced description with better readability */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto mb-12 font-light leading-relaxed"
        >
          Tzs Pixels crafts exceptional web experiences and powerful digital identities 
          for ambitious brands ready to stand out in the digital landscape.
        </motion.p>

        {/* Enhanced CTA Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative w-full sm:w-auto px-10 py-5 bg-gradient-to-r from-gold to-gold-light text-bg-dark font-bold font-mono text-sm uppercase tracking-wider rounded-sm overflow-hidden"
          >
            <span className="relative z-10 flex items-center justify-center">
              Explore Our Work
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </span>
            <motion.div 
              className="absolute inset-0 bg-gradient-to-r from-gold-light to-gold"
              initial={{ x: '-100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative w-full sm:w-auto px-10 py-5 glass-panel text-white font-bold font-mono text-sm uppercase tracking-wider rounded-sm overflow-hidden border border-white/10"
          >
            <span className="relative z-10">View Services</span>
            <motion.div 
              className="absolute inset-0 bg-white/5"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
            />
          </motion.button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center space-y-2 cursor-pointer"
            onClick={() => {
              document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <span className="text-xs font-mono text-white/40 uppercase tracking-widest">Scroll</span>
            <ChevronDown className="w-4 h-4 text-white/40" />
          </motion.div>
        </motion.div>
      </div>

      {/* Stats or Social Proof Bar */}
  
    </section>
  );
};

export default Hero;
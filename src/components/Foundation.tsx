import { motion, useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { Sparkles, Target, Zap, Users, Leaf, ArrowRight } from 'lucide-react';

const Foundation = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });
  
  const values = [
    { 
      icon: <Target className="w-6 h-6" />,
      title: "Precision & Excellence", 
      desc: "Every detail matters. We deliver outstanding quality in everything we create.",
      color: "from-gold/20 to-gold/5",
      accent: "gold"
    },
    { 
      icon: <Zap className="w-6 h-6" />,
      title: "Innovation & Creativity", 
      desc: "We push boundaries to build unique digital experiences that stand out.",
      color: "from-cyan/20 to-cyan/5",
      accent: "cyan"
    },
    { 
      icon: <Users className="w-6 h-6" />,
      title: "Collaboration", 
      desc: "Great work happens when we work together. We partner closely with you.",
      color: "from-gold/20 to-cyan/5",
      accent: "gold"
    },
    { 
      icon: <Leaf className="w-6 h-6" />,
      title: "Sustainability", 
      desc: "Building solutions that last and grow with your business.",
      color: "from-cyan/20 to-gold/5",
      accent: "cyan"
    }
  ];

  const stats = [
    { value: "5+", label: "Years of Excellence" },
    { value: "50+", label: "Projects Completed" },
    { value: "98%", label: "Client Satisfaction" },
    { value: "24/7", label: "Support" },
  ];

  return (
    <section 
      id="about" 
      ref={sectionRef}
      className="relative py-32 overflow-hidden"
    >
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0">
        {/* Gradient Orbs */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan/5 rounded-full blur-[120px]" />
        
        {/* Grid Pattern */}
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.05) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
        
        {/* Animated Lines */}
        <svg className="absolute inset-0 w-full h-full opacity-20">
          <motion.path
            d="M0,200 Q200,150 400,200 T800,200"
            stroke="url(#gradient)"
            strokeWidth="1"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: isInView ? 1 : 0, opacity: isInView ? 0.2 : 0 }}
            transition={{ duration: 2, delay: 0.5 }}
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#00FFFF" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        {/* Header Section with Enhanced Typography */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20 md:w-3/4"
        >
          <div className="flex items-center space-x-3 mb-6">
            <span className="font-mono text-gold text-sm tracking-widest uppercase">
              ✦ Who We Are
            </span>
            <motion.div 
              animate={{ width: [0, 60] }}
              transition={{ duration: 1, delay: 0.5 }}
              className="h-px bg-gradient-to-r from-gold to-cyan"
            />
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight">
            Crafting digital excellence{' '}
            <span className="relative inline-block">
              <span className="text-gradient-gold">with purpose</span>
              <motion.span 
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-gold to-cyan origin-left"
              />
            </span>
          </h2>
          
          <p className="text-xl text-white/60 mt-8 leading-relaxed max-w-3xl">
            We're a passionate team of designers and developers dedicated to creating 
            exceptional digital experiences for forward-thinking brands ready to make 
            their mark in the digital landscape.
          </p>
        </motion.div>

        {/* Values Grid with Enhanced Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          {values.map((val, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="group relative"
            >
              {/* Card Background with Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${val.color} rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300 opacity-50 group-hover:opacity-70`} />
              
              {/* Card Content */}
              <div className="relative glass-panel p-8 rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300">
                {/* Icon with Animation */}
                <motion.div 
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className={`w-12 h-12 mb-6 rounded-lg bg-gradient-to-br from-${val.accent}/20 to-${val.accent}/5 flex items-center justify-center text-${val.accent} border border-${val.accent}/20`}
                >
                  {val.icon}
                </motion.div>
                
                {/* Index */}
                <div className={`font-mono text-sm mb-4 text-${val.accent}/40`}>
                  / 0{idx + 1}
                </div>
                
                {/* Title */}
                <h3 className={`text-xl font-bold mb-3 group-hover:text-${val.accent} transition-colors`}>
                  {val.title}
                </h3>
                
                {/* Description */}
                <p className="text-white/50 text-sm leading-relaxed">
                  {val.desc}
                </p>
                
                {/* Hover Indicator */}
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  whileHover={{ opacity: 1, x: 0 }}
                  className="absolute bottom-6 right-6"
                >
                  <ArrowRight className={`w-4 h-4 text-${val.accent}`} />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ scale: 1.05 }}
              className="text-center p-6 glass-panel rounded-xl border border-white/5"
            >
              <div className="font-display text-3xl lg:text-4xl font-bold text-gold mb-2">
                {stat.value}
              </div>
              <div className="text-sm font-mono text-white/40 uppercase tracking-wider">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-24 text-center"
        >
          <div className="relative inline-block">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative px-8 py-4 bg-gradient-to-r from-gold to-cyan text-bg-dark font-bold font-mono text-sm uppercase tracking-wider rounded-full overflow-hidden"
            >
              <span className="relative z-10 flex items-center">
                Let's Build Something Great
                <Sparkles className="ml-2 w-4 h-4 group-hover:rotate-12 transition-transform" />
              </span>
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-cyan to-gold"
                initial={{ x: '100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
            </motion.button>
            
            {/* Decorative elements */}
            <motion.div 
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.5, 0.8, 0.5]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                repeatType: "reverse"
              }}
              className="absolute -inset-4 bg-gold/20 rounded-full blur-xl -z-10"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Foundation;
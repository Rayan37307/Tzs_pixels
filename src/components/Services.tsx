import React from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'motion/react';
import { 
  Bot, Code, Palette, Shield, Video, TrendingUp, 
  Sparkles, ArrowRight, Zap, Globe, CircuitBoard,
  Brush, Lock, Camera, LineChart
} from 'lucide-react';

const Services = () => {
  const services = [
    { 
      icon: <CircuitBoard className="w-6 h-6" />,
      title: "AI Automation", 
      desc: "Intelligent workflows and smart integrations that transform your business operations with cutting-edge AI technology.",
      color: "from-purple-500/20 to-cyan-500/20",
      accent: "cyan",
      features: ["Process Automation", "Smart Analytics", "Custom AI Models"],
      iconBg: "bg-gradient-to-br from-purple-500/20 to-cyan-500/20"
    },
    { 
      icon: <Code className="w-6 h-6" />,
      title: "Web Development", 
      desc: "Custom, scalable applications built with modern technologies that deliver exceptional performance and user experiences.",
      color: "from-blue-500/20 to-cyan-500/20",
      accent: "cyan",
      features: ["React/Next.js", "E-commerce", "Custom CMS"],
      iconBg: "bg-gradient-to-br from-blue-500/20 to-cyan-500/20"
    },
    { 
      icon: <Brush className="w-6 h-6" />,
      title: "Graphic Design", 
      desc: "Beautiful designs and memorable brand identities that capture attention and communicate your unique story.",
      color: "from-pink-500/20 to-gold/20",
      accent: "gold",
      features: ["Brand Identity", "UI/UX Design", "Print Design"],
      iconBg: "bg-gradient-to-br from-pink-500/20 to-gold/20"
    },
    { 
      icon: <Lock className="w-6 h-6" />,
      title: "Cybersecurity", 
      desc: "Protecting your digital assets with robust security solutions and proactive threat detection strategies.",
      color: "from-red-500/20 to-gold/20",
      accent: "gold",
      features: ["Threat Detection", "Data Protection", "Security Audits"],
      iconBg: "bg-gradient-to-br from-red-500/20 to-gold/20"
    },
    { 
      icon: <Camera className="w-6 h-6" />,
      title: "Video Editing", 
      desc: "Professional editing, color grading, and motion graphics that bring your visual stories to life.",
      color: "from-orange-500/20 to-cyan/20",
      accent: "cyan",
      features: ["Color Grading", "Motion Graphics", "Sound Design"],
      iconBg: "bg-gradient-to-br from-orange-500/20 to-cyan/20"
    },
    { 
      icon: <LineChart className="w-6 h-6" />,
      title: "Digital Marketing", 
      desc: "Growth strategies driven by data and proven results to expand your reach and maximize ROI.",
      color: "from-green-500/20 to-gold/20",
      accent: "gold",
      features: ["SEO/SEM", "Social Media", "Analytics"],
      iconBg: "bg-gradient-to-br from-green-500/20 to-gold/20"
    }
  ];

  // For interactive card tilt effect
  const InteractiveCard = ({ service, index }: { service: typeof services[0], index: number }) => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
      mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
    };

    const handleMouseLeave = () => {
      mouseX.set(0);
      mouseY.set(0);
    };

    return (
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        whileHover={{ y: -8 }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="group relative"
      >
        {/* Animated gradient background */}
        <motion.div 
          className="absolute -inset-0.5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"
          style={{
            background: `radial-gradient(120px circle at ${useMotionTemplate`${mouseX * 100 + 50}% ${mouseY * 100 + 50}%`}, ${service.accent === 'gold' ? '#D4AF37' : '#00FFFF'}, transparent 50%)`
          }}
        />
        
        {/* Main card */}
        <div className={`relative bg-gradient-to-br ${service.color} backdrop-blur-xl border border-white/10 rounded-2xl p-8 h-full overflow-hidden group-hover:border-white/20 transition-all duration-500`}>
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/5 to-transparent rounded-bl-full" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-white/5 to-transparent rounded-tr-full" />
          
          {/* Floating particles */}
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className={`absolute w-1 h-1 rounded-full bg-${service.accent}/30`}
              animate={{
                x: [Math.random() * 100, Math.random() * 200],
                y: [Math.random() * 100, Math.random() * 200],
                scale: [0, 1, 0],
              }}
              transition={{
                duration: 3 + i,
                repeat: Infinity,
                delay: i * 0.5,
              }}
            />
          ))}
          
          {/* Icon with animated background */}
          <motion.div 
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.5 }}
            className={`relative w-16 h-16 rounded-2xl ${service.iconBg} flex items-center justify-center text-${service.accent} mb-6 border border-${service.accent}/30 group-hover:border-${service.accent}/60 transition-all`}
          >
            {service.icon}
            <motion.div 
              className={`absolute inset-0 rounded-2xl bg-${service.accent}/20`}
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>
          
          {/* Content */}
          <h3 className={`text-2xl font-bold mb-3 group-hover:text-${service.accent} transition-colors`}>
            {service.title}
          </h3>
          <p className="text-white/60 text-sm leading-relaxed mb-6">
            {service.desc}
          </p>
          
          {/* Features list */}
          <ul className="space-y-2 mb-6">
            {service.features.map((feature, i) => (
              <motion.li 
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="flex items-center text-xs text-white/40"
              >
                <span className={`w-1 h-1 rounded-full bg-${service.accent} mr-2`} />
                {feature}
              </motion.li>
            ))}
          </ul>
          
          {/* Learn more link */}
          <motion.a 
            href={`#${service.title.toLowerCase().replace(' ', '-')}`}
            className={`inline-flex items-center text-${service.accent} text-sm font-mono uppercase tracking-wider group/link`}
            whileHover={{ x: 5 }}
          >
            Learn More 
            <ArrowRight className="w-3 h-3 ml-2 group-hover/link:translate-x-1 transition-transform" />
          </motion.a>
          
          {/* Hover effect overlay */}
          <motion.div 
            className="absolute inset-0 pointer-events-none"
            style={{
              background: useMotionTemplate`radial-gradient(200px circle at ${mouseX * 100 + 50}% ${mouseY * 100 + 50}%, rgba(255,255,255,0.1), transparent 80%)`
            }}
          />
        </div>
      </motion.div>
    );
  };

  return (
    <section id="services" className="relative py-32 overflow-hidden">
      {/* Premium Background Elements */}
      <div className="absolute inset-0">
        {/* Animated gradient orbs */}
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
            rotate: [0, 90, 0]
          }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-r from-gold/10 via-transparent to-cyan/10 rounded-full blur-[120px]"
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
            rotate: [0, -90, 0]
          }}
          transition={{ duration: 25, repeat: Infinity }}
          className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-r from-cyan/10 via-transparent to-gold/10 rounded-full blur-[100px]"
        />
        
        {/* Grid pattern */}
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,215,0,0.05) 1px, transparent 0)`,
          backgroundSize: '50px 50px'
        }} />
        
        {/* Animated lines */}
        <svg className="absolute inset-0 w-full h-full">
          <motion.path
            d="M0,400 Q200,300 400,400 T800,400"
            stroke="url(#lineGradient)"
            strokeWidth="1"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 0.2 }}
            transition={{ duration: 3 }}
          />
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.5" />
              <stop offset="50%" stopColor="#00FFFF" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.5" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        {/* Enhanced Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center space-x-2 glass-panel px-4 py-2 rounded-full mb-6 border border-gold/20">
            <Sparkles className="w-4 h-4 text-gold" />
            <span className="font-mono text-xs text-cyan tracking-widest uppercase">
              ✦ Premium Services ✦
            </span>
          </div>
          
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-display font-black mb-6">
            <span className="text-gradient-gold">Crafting</span>{' '}
            <span className="relative inline-block">
              Digital Excellence
              <motion.span 
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-gold to-cyan origin-left"
              />
            </span>
          </h2>
          
          <p className="text-xl text-white/60 max-w-3xl mx-auto font-light">
            Comprehensive solutions tailored to elevate your brand and drive meaningful results 
            in the digital landscape.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <InteractiveCard key={idx} service={service} index={idx} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-20"
        >
          <div className="relative inline-block">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative px-10 py-5 bg-gradient-to-r from-gold to-cyan text-bg-dark font-bold font-mono text-sm uppercase tracking-wider rounded-full overflow-hidden"
            >
              <span className="relative z-10 flex items-center">
                Discuss Your Project
                <Zap className="ml-2 w-4 h-4 group-hover:rotate-12 transition-transform" />
              </span>
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-cyan to-gold"
                initial={{ x: '100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
            </motion.button>
            
            {/* Decorative rings */}
            <motion.div 
              animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0, 0.3] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -inset-4 bg-gold/20 rounded-full blur-xl -z-10"
            />
            <motion.div 
              animate={{ scale: [1, 1.8, 1], opacity: [0.2, 0, 0.2] }}
              transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
              className="absolute -inset-8 bg-cyan/20 rounded-full blur-2xl -z-20"
            />
          </div>
          
          <p className="text-sm text-white/40 mt-6 font-mono">
            ✦ Trusted by industry leaders worldwide ✦
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
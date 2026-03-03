import { useState, useEffect } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
    
    // Update active section based on scroll position
    const sections = ['home', 'about-us', 'services', 'portfolio', 'contact'];
    for (const section of sections) {
      const element = document.getElementById(section);
      if (element) {
        const rect = element.getBoundingClientRect();
        if (rect.top <= 100 && rect.bottom >= 100) {
          setActiveSection(section);
          break;
        }
      }
    }
  });

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about-us' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleSmoothScroll = (e: any, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
      setIsOpen(false);
    }
  };

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled 
          ? 'bg-bg-dark/90 backdrop-blur-xl border-b border-white/10 py-3 shadow-lg' 
          : 'bg-transparent py-6'
      }`}
    >
      {/* Animated gradient line on scroll */}
      <motion.div 
        className="absolute bottom-0 left-0 h-[1px] bg-gradient-to-r from-gold via-cyan to-gold"
        initial={{ width: '0%' }}
        animate={{ width: scrolled ? '100%' : '0%' }}
        transition={{ duration: 0.5 }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo with hover animation */}
        <motion.a 
          href="#home"
          onClick={(e) => handleSmoothScroll(e, '#home')}
          className="relative group"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <img src="/logo.png" className="w-40 h-auto relative z-10" alt="Logo" />
          <motion.div 
            className="absolute -inset-2 bg-gold/20 rounded-lg blur-xl"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
          />
        </motion.a>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-1">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => handleSmoothScroll(e, item.href)}
              className="relative px-4 py-2 group"
            >
              <span className={`relative z-10 text-sm font-mono uppercase tracking-wider transition-colors duration-300 ${
                activeSection === item.href.replace('#', '')
                  ? 'text-gold'
                  : 'text-white/70 group-hover:text-white'
              }`}>
                {item.name}
              </span>
              
              {/* Active indicator */}
              {activeSection === item.href.replace('#', '') && (
                <motion.span 
                  layoutId="activeSection"
                  className="absolute inset-0 bg-gold/10 rounded-md"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              
              {/* Hover indicator */}
              <span className="absolute bottom-1 left-1/2 w-0 h-[2px] bg-gold group-hover:w-1/2 transition-all duration-300 -translate-x-1/2" />
            </a>
          ))}
        </div>

        {/* Desktop CTA Button */}
        <motion.div 
          className="hidden md:block"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <button className="relative px-6 py-2.5 bg-gold text-bg-dark font-bold font-mono text-sm uppercase tracking-wider rounded-sm overflow-hidden group">
            <span className="relative z-10">Get in Touch</span>
            <motion.div 
              className="absolute inset-0 bg-gradient-to-r from-gold-light to-gold"
              initial={{ x: '-100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
          </button>
        </motion.div>

        {/* Mobile Menu Button */}
        <motion.button 
          className="md:hidden text-white cursor-pointer relative w-10 h-10 flex items-center justify-center"
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X className="w-5 h-5" />
              </motion.div>
            ) : (
              <motion.div
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Menu className="w-5 h-5" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute top-full left-0 w-full bg-bg-dark/95 backdrop-blur-xl border-b border-white/10 overflow-hidden md:hidden"
          >
            <div className="px-6 py-6 flex flex-col space-y-3">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <a
                    href={item.href}
                    onClick={(e) => handleSmoothScroll(e, item.href)}
                    className={`block py-3 px-4 text-sm font-mono uppercase tracking-wider transition-all duration-300 rounded-md ${
                      activeSection === item.href.replace('#', '')
                        ? 'text-gold bg-gold/10'
                        : 'text-white/70 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {item.name}
                  </a>
                </motion.div>
              ))}
              
              {/* Mobile CTA Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: navItems.length * 0.05 }}
                className="pt-3"
              >
                <button className="w-full py-3 bg-gold text-bg-dark font-bold font-mono text-sm uppercase tracking-wider rounded-md hover:bg-gold-light transition-colors">
                  Get in Touch
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Progress Indicator */}
      <motion.div 
        className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-gold via-cyan to-gold"
        style={{ 
          scaleX: useMotionValueEvent(scrollY, "change", (latest) => {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            return scrolled;
          }),
          transformOrigin: "0%"
        }}
      />
    </nav>
  );
};

export default Navbar;
const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-black pt-20 pb-10 relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-gold/5 blur-[100px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start mb-16">
          <div className="mb-8 md:mb-0 text-center md:text-left">
            <div className="font-display font-black text-3xl tracking-widest text-white mb-4">
                          <img src="/logo.png" className="w-40 h-auto" />
            </div>
            <p className="text-white/40 font-mono text-xs max-w-xs">
              Creating exceptional digital experiences for ambitious brands worldwide.
            </p>
          </div>
          
          <div className="flex space-x-12 text-center md:text-left">
            <div>
              <h4 className="font-bold mb-4 uppercase tracking-wider text-sm">Quick Links</h4>
              <ul className="space-y-2 text-white/50 text-sm">
                <li><a href="#home" className="hover:text-gold transition-colors">Home</a></li>
                <li><a href="#about" className="hover:text-gold transition-colors">About Us</a></li>
                <li><a href="#services" className="hover:text-gold transition-colors">Services</a></li>
                <li><a href="#demo" className="hover:text-gold transition-colors">Portfolio</a></li>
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

export default Footer;

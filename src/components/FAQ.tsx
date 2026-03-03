import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const FAQ = () => {
  const faqs = [
    { q: "How long does a typical project take?", a: "Most projects range from 4 to 12 weeks depending on complexity. We believe in delivering quality work on time, never rushing the process." },
    { q: "Do you work with startups and larger companies?", a: "Absolutely! We enjoy helping ambitious startups find their voice and supporting established brands looking to elevate their digital presence." },
    { q: "What technologies do you specialize in?", a: "We work with modern, proven technologies including React, Next.js, WebGL, Tailwind CSS, and tailored backend solutions that match your specific needs." },
    { q: "How do we get started?", a: "Simply click 'Get in Touch' to schedule a free consultation. We'll learn about your vision, discuss your goals, and create a roadmap together." }
  ];

  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-32">
      <div className="max-w-3xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="font-mono text-gold text-sm tracking-widest uppercase mb-4">Help & Support</h2>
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

export default FAQ;

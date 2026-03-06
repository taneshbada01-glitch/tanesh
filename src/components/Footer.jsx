import React from 'react';
import { Github, Linkedin, Twitter, Instagram, ChevronUp } from 'lucide-react';
import { Link } from 'react-scroll';
import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-white py-20 px-6 border-t border-slate-50 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-slate-100 to-transparent" />
      
      <div className="container mx-auto max-w-6xl flex flex-col items-center">
        <motion.div
          whileHover={{ scale: 1.1 }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
        >
          <Link 
            to="home" 
            smooth={true} 
            duration={800} 
            className="text-4xl font-black text-slate-900 mb-12 cursor-pointer flex items-center gap-1 tracking-tighter"
          >
            ANEESA<span className="text-sky-500">.</span>
          </Link>
        </motion.div>
        
        <div className="flex space-x-4 mb-16">
          {[
            { icon: <Github />, label: 'GitHub' },
            { icon: <Linkedin />, label: 'LinkedIn' },
            { icon: <Twitter />, label: 'Twitter' },
            { icon: <Instagram />, label: 'Instagram' }
          ].map((social, i) => (
            <motion.a 
              key={i}
              href="#" 
              whileHover={{ y: -5, rotate: 5 }}
              className="w-14 h-14 rounded-2xl bg-slate-50 text-slate-400 flex items-center justify-center hover:bg-slate-900 hover:text-white hover:shadow-2xl transition-all duration-300 border border-slate-100"
            >
              {React.cloneElement(social.icon, { size: 24 })}
            </motion.a>
          ))}
        </div>
        
        <div className="text-center space-y-4">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm font-black text-slate-400 uppercase tracking-widest">
            <Link to="about" smooth={true} className="hover:text-slate-900 cursor-pointer transition-colors">About</Link>
            <Link to="skills" smooth={true} className="hover:text-slate-900 cursor-pointer transition-colors">Tools</Link>
            <Link to="education" smooth={true} className="hover:text-slate-900 cursor-pointer transition-colors">History</Link>
            <Link to="contact" smooth={true} className="hover:text-slate-900 cursor-pointer transition-colors">Contact</Link>
          </div>
          
          <div className="h-1 w-12 bg-sky-500 mx-auto rounded-full" />
          
          <p className="text-slate-400 text-sm font-bold tracking-tight pt-8">
            © {currentYear} Aneesa Aijaz. Handcrafted with <span className="text-sky-500">Love & Precision</span>.
          </p>
        </div>

        {/* Floating Back to Top */}
        <motion.div 
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="mt-16"
        >
          <Link 
            to="home" 
            smooth={true} 
            className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center hover:bg-slate-900 hover:text-white transition-all cursor-pointer shadow-lg active:scale-95"
          >
            <ChevronUp size={24} />
          </Link>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;

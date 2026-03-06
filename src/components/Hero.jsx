import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { MousePointer2, Sparkles, Code2, Cpu } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-transparent px-6 relative overflow-hidden pt-20">
      {/* Background Glows */}
      <div className="absolute inset-0 -z-10">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2],
            rotate: [0, 90, 0]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-sky-100 rounded-full blur-[120px]"
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.1, 0.3, 0.1],
            rotate: [0, -90, 0]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-teal-50 rounded-full blur-[120px]"
        />
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-left"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white border border-slate-100 text-sky-600 font-bold text-sm mb-8 shadow-xl shadow-slate-100"
          >
            <Sparkles size={18} className="animate-pulse" />
            <span>Premium Web Experiences</span>
          </motion.div>
          
          <h1 className="text-6xl md:text-8xl font-black text-slate-900 mb-6 leading-[0.9] tracking-tighter">
            ANEESA <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-teal-400">AIJAZ.</span>
          </h1>

          <h2 className="text-2xl md:text-4xl font-bold text-slate-400 mb-10 leading-tight">
            Architecting the <span className="text-slate-900">Future of Digital</span> Interactivity.
          </h2>

          <p className="text-lg md:text-xl text-slate-500 max-w-xl leading-relaxed mb-12 font-medium">
            I specialize in crafting high-performance, visually stunning web applications that marry <span className="text-sky-500 font-bold">advanced technology</span> with <span className="text-teal-500 font-bold">intuitive design</span>.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            <Link
              to="projects"
              smooth={true}
              duration={1000}
              className="group relative px-10 py-5 rounded-3xl bg-slate-900 text-white font-black text-xl overflow-hidden transition-all hover:shadow-[0_20px_50px_rgba(14,165,233,0.3)] hover:-translate-y-2 cursor-pointer w-full sm:w-auto text-center"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                Explore Work <MousePointer2 size={24} />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-sky-500 to-teal-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </Link>
            
            <Link
              to="contact"
              smooth={true}
              duration={1000}
              className="px-10 py-5 rounded-3xl bg-white border-2 border-slate-100 text-slate-900 font-black text-xl transition-all hover:bg-slate-50 hover:border-sky-200 hover:shadow-2xl hover:-translate-y-2 cursor-pointer w-full sm:w-auto text-center shadow-sm"
            >
              Let's Talk
            </Link>
          </div>

          {/* Mini Stats/Features */}
          <div className="mt-16 flex items-center gap-8 border-t border-slate-100 pt-8">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-sky-50 text-sky-500">
                <Code2 size={20} />
              </div>
              <span className="text-sm font-black text-slate-400 uppercase tracking-widest">Clean Code</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-teal-50 text-teal-500">
                <Cpu size={20} />
              </div>
              <span className="text-sm font-black text-slate-400 uppercase tracking-widest">Fast Performance</span>
            </div>
          </div>
        </motion.div>

        {/* Hero Image / Illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          className="relative group hidden lg:block"
        >
          {/* Decorative Floating Elements */}
          <motion.div 
            animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-10 -right-10 w-32 h-32 bg-sky-50 rounded-full blur-2xl opacity-60 ml-auto"
          />
          
          <div className="relative p-8 rounded-[4rem] bg-gradient-to-br from-white to-sky-50/30 border border-white shadow-[0_50px_100px_-20px_rgba(0,0,0,0.05)] overflow-hidden shine-effect">
            <img 
              src="/hero-img.png" 
              alt="Aneesa - Principal Developer" 
              className="w-full h-auto object-contain relative z-10 transition-transform duration-700 group-hover:scale-105"
            />
            {/* Holographic Overlays */}
            <div className="absolute inset-0 bg-gradient-to-tr from-sky-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-teal-100/20 blur-3xl rounded-full" />
          </div>

          {/* Floating Badge */}
          <motion.div 
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 -right-12 bg-white/80 backdrop-blur-xl p-6 rounded-3xl shadow-2xl border border-white/50 z-20"
          >
            <div className="flex flex-col items-center">
              <span className="text-3xl font-black text-sky-500 leading-none">50+</span>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1 text-center">Projects <br /> Completed</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Particles/Elements (Antigravity Feel) */}
      {[...Array(5)].map((_, i) => (
        <motion.div 
          key={i}
          animate={{ 
            y: [0, -100, 0],
            x: [0, Math.random() * 50 - 25, 0],
            opacity: [0, 0.5, 0]
          }}
          transition={{ 
            duration: 10 + Math.random() * 5, 
            repeat: Infinity, 
            delay: Math.random() * 5 
          }}
          className="absolute w-2 h-2 bg-sky-200 rounded-full blur-sm"
          style={{ 
            left: `${Math.random() * 100}%`, 
            top: `${Math.random() * 100}%` 
          }}
        />
      ))}
    </section>
  );
};

export default Hero;

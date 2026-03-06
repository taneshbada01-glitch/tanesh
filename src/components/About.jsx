import React from 'react';
import { motion } from 'framer-motion';
import { User, Code2, Palette } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-32 bg-white px-6 md:px-12 lg:px-24 relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-teal-50 blur-3xl rounded-full opacity-50 -z-10" />
      
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-sky-50 text-sky-500 mb-6 shadow-sm border border-sky-100">
            <User size={28} />
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">The Person Behind the Code</h2>
          <div className="h-1.5 w-24 bg-sky-500 mx-auto mt-6 rounded-full" />
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <motion.div 
            className="lg:w-1/2 flex justify-center lg:justify-start"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative">
              {/* Animated Rings */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 -m-8 border-2 border-dashed border-sky-100 rounded-full"
              />
              <motion.div 
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 -m-12 border border-slate-50 rounded-full"
              />
              
              <div className="w-72 h-72 md:w-80 md:h-80 rounded-3xl overflow-hidden shadow-2xl shadow-slate-200 border-8 border-white relative z-10 shine-effect group">
                <img 
                  src="/avatar.png" 
                  alt="Aneesa" 
                  className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-sky-500/10 group-hover:bg-transparent transition-colors duration-500" />
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            className="lg:w-1/2 space-y-10"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="space-y-6">
              <p className="text-xl text-slate-600 leading-relaxed font-medium">
                I'm a motivated <span className="text-slate-900 font-bold underline decoration-sky-500 decoration-4 underline-offset-4">IT student</span> at Isra University Hyderabad, specializing in creating seamless digital experiences.
              </p>
              <p className="text-lg text-slate-500 leading-relaxed">
                Skilled across the full spectrum of modern tech—from <span className="text-slate-900 font-semibold">Figma UI/UX Design</span> to <span className="text-slate-900 font-semibold">Python Backend Systems</span>. I don't just write code; I design solutions that are as intuitive as they are powerful.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-xl hover:shadow-slate-100 transition-all duration-300 group">
                <Code2 className="text-sky-500 mb-4 group-hover:scale-110 transition-transform" />
                <h4 className="font-bold text-slate-900 mb-1 leading-tight">Modern Dev</h4>
                <p className="text-sm text-slate-400">Next-gen web technologies.</p>
              </div>
              <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-xl hover:shadow-slate-100 transition-all duration-300 group">
                <Palette className="text-teal-500 mb-4 group-hover:scale-110 transition-transform" />
                <h4 className="font-bold text-slate-900 mb-1 leading-tight">Creative UI</h4>
                <p className="text-sm text-slate-400">User-centric design focus.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;

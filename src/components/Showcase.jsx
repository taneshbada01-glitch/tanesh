import React from 'react';
import { motion } from 'framer-motion';
import { Book, Palette, Hash, Plane, Trophy, Car, Languages as LangIcon } from 'lucide-react';

const hobbiesData = [
  { name: 'Deep Reading', icon: <Book />, color: 'sky' },
  { name: 'Abstract Art', icon: <Palette />, color: 'pink' },
  { name: 'Freelancing', icon: <Hash />, color: 'indigo' },
  { name: 'Global Travel', icon: <Plane />, color: 'teal' },
  { name: 'Badminton Pro', icon: <Trophy />, color: 'yellow' },
  { name: 'Long Driving', icon: <Car />, color: 'slate' },
];

const languagesData = [
  { name: 'English', level: 'Professional', code: 'EN' },
  { name: 'Urdu', level: 'Native Spirit', code: 'UR' },
  { name: 'Sindhi', level: 'Roots', code: 'SD' },
];

const Showcase = () => {
  return (
    <div className="bg-white">
      {/* Languages Section */}
      <section id="languages" className="py-32 px-6 md:px-12 lg:px-24">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex flex-col items-center mb-20 text-center"
          >
            <div className="p-4 rounded-3xl bg-sky-50 text-sky-500 mb-6 shadow-sm border border-sky-100">
              <LangIcon size={32} />
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">Multilingual Voice</h2>
            <p className="text-slate-400 mt-4 text-lg">Breaking barriers through communication.</p>
          </motion.div>

          <div className="flex flex-wrap gap-8 justify-center">
            {languagesData.map((lang, index) => (
              <motion.div
                key={lang.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.05 }}
                className="flex items-center gap-6 bg-white pl-3 pr-8 py-3 rounded-full border border-slate-100 shadow-xl shadow-slate-100/50 group hover:border-sky-200 transition-all cursor-default"
              >
                <div className="w-14 h-14 rounded-full bg-slate-900 flex items-center justify-center text-white font-black text-xl group-hover:bg-sky-500 transition-colors shadow-lg">
                  {lang.code}
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-900 leading-none">{lang.name}</h3>
                  <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">{lang.level}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Hobbies Section */}
      <section id="hobbies" className="py-32 px-6 md:px-12 lg:px-24 bg-slate-50/50 border-y border-slate-100 relative overflow-hidden z-10">
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-sky-100/30 blur-[120px] opacity-20 -z-10" />
        
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">Beyond the Terminal</h2>
            <div className="h-1.5 w-24 bg-sky-500 mx-auto mt-6 rounded-full" />
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 relative z-20">
            {hobbiesData.map((hobby, index) => (
              <motion.div
                key={hobby.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 100, delay: index * 0.1 }}
                whileHover={{ 
                  y: -15,
                  zIndex: 30,
                  transition: { type: "spring", stiffness: 300, damping: 10 }
                }}
                className="flex flex-col items-center justify-center p-8 bg-white rounded-[2.5rem] border border-slate-100 hover:bg-slate-900 hover:border-slate-800 transition-all duration-300 group cursor-pointer relative shadow-sm"
              >
                {/* Animated Icon */}
                <motion.div 
                  whileHover={{ rotate: [0, -10, 10, 0], scale: 1.2 }}
                  className="text-4xl mb-6 text-slate-300 group-hover:text-sky-500 transition-all duration-300"
                >
                  {hobby.icon}
                </motion.div>
                
                {/* Staggered Text Reveal */}
                <motion.h3 
                  className="text-[10px] font-black text-slate-400 uppercase tracking-widest group-hover:text-white transition-all duration-300 text-center leading-tight lg:opacity-0 lg:group-hover:opacity-100"
                >
                  {hobby.name}
                </motion.h3>

                {/* Effect Glow */}
                <div className="absolute inset-0 bg-sky-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-[2.5rem]" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Showcase;

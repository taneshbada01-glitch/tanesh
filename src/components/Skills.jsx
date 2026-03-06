import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Layout, PenTool, Database, Globe, Network, Zap } from 'lucide-react';

const skillsData = [
  { name: 'Frontend Dev', level: 95, icon: <Layout />, color: 'sky' },
  { name: 'UI/UX Design', level: 90, icon: <PenTool />, color: 'pink' },
  { name: 'Python Systems', level: 85, icon: <Cpu />, color: 'indigo' },
  { name: 'Graphic Design', level: 90, icon: <Database />, color: 'teal' },
  { name: 'Digital Marketing', level: 80, icon: <Globe />, color: 'orange' },
  { name: 'Networking', level: 75, icon: <Network />, color: 'blue' },
  { name: 'Creative Flow', level: 98, icon: <Zap />, color: 'yellow' }
];

const Skills = () => {
  const containerVars = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVars = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { type: "spring", stiffness: 100 }
    }
  };

  return (
    <section id="skills" className="py-32 bg-slate-50/50 px-6 md:px-12 lg:px-24 border-y border-slate-100">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <span className="text-sm font-black tracking-widest text-sky-500 uppercase">Expertise</span>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mt-4 tracking-tight">Technical Superpowers</h2>
          <p className="text-slate-400 mt-6 max-w-2xl mx-auto text-lg leading-relaxed">
            Consistently mastering emerging technologies to build robust, future-proof applications.
          </p>
        </motion.div>

        <motion.div 
          variants={containerVars}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {skillsData.map((skill, index) => (
            <motion.div 
              key={skill.name}
              variants={itemVars}
              whileHover={{ scale: 1.05, y: -10 }}
              className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-slate-100 border border-slate-50 flex flex-col items-center text-center group cursor-default transition-all duration-300"
            >
              <div className={`p-4 rounded-3xl mb-6 bg-${skill.color}-50 text-${skill.color}-500 transform group-hover:rotate-12 transition-transform duration-300`}>
                {React.cloneElement(skill.icon, { size: 32 })}
              </div>
              
              <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tighter">{skill.name}</h3>
              
              <div className="w-full h-2.5 bg-slate-50 rounded-full overflow-hidden mb-2 shadow-inner">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1.5, delay: 0.5, ease: "circOut" }}
                  className={`h-full rounded-full bg-gradient-to-r from-sky-400 to-teal-400`}
                />
              </div>
              <span className="text-sm font-bold text-slate-400 font-mono tracking-tighter">{skill.level}% Proficiency</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;

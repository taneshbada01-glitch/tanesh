import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';

const educationData = [
  {
    degree: 'Bachelor of Information Technology',
    institution: 'Isra University Hyderabad',
    status: 'Ongoing Excellence',
    year: '2023 - Present',
  },
  {
    degree: 'Intermediate Pre-Engineering',
    institution: 'B.I.E.S.H Hyderabad Board',
    status: 'Grade: A',
    year: '2021 - 2023',
  },
  {
    degree: 'Matriculation Studies',
    institution: 'B.I.E.S.H Hyderabad Board',
    status: 'Grade: A+',
    year: '2019 - 2021',
  }
];

const Education = () => {
  return (
    <section id="education" className="py-32 bg-white px-6 md:px-12 lg:px-24 overflow-hidden relative">
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-sky-50 blur-[100px] opacity-20 -z-10" />
      
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center mb-24 text-center"
        >
          <div className="p-4 rounded-3xl bg-slate-50 text-slate-900 mb-6 shadow-sm border border-slate-100">
            <GraduationCap size={32} />
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">Academic Milestone</h2>
          <div className="h-2 w-32 bg-sky-500 rounded-full mt-6 shadow-xl shadow-sky-200" />
        </motion.div>

        <div className="relative border-l-4 border-slate-50 ml-4 md:ml-12 space-y-24">
          {educationData.map((edu, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative pl-12 group"
            >
              {/* Timeline dot with bounce animation */}
              <motion.div 
                whileInView={{ scale: [0, 1.2, 1] }}
                transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
                className="absolute w-8 h-8 bg-white border-4 border-sky-500 rounded-full -left-[18px] top-0 shadow-xl shadow-sky-100 group-hover:scale-125 transition-transform"
              />
              
              <div className="relative">
                <span className="text-sm font-black text-sky-500 mb-3 block tracking-widest font-mono">{edu.year}</span>
                <div className="bg-white p-10 rounded-[3rem] shadow-2xl shadow-slate-100 border border-slate-50 hover:border-sky-100 transition-all duration-500 group-hover:-translate-y-2">
                  <h3 className="text-3xl font-black text-slate-900 mb-2 tracking-tight leading-none">{edu.degree}</h3>
                  <h4 className="text-xl text-slate-400 font-bold mb-6">{edu.institution}</h4>
                  <div className="inline-flex items-center px-6 py-2 rounded-full bg-slate-50 border border-slate-100 text-slate-600 font-black text-sm uppercase tracking-tighter">
                    {edu.status}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;

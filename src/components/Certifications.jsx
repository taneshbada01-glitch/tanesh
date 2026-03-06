import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2 } from 'lucide-react';

const certificationsData = [
  'Graphic Designing Mastery',
  'Cyber Security Essentials',
  'Research Innovation & Commercialization',
  'Freelancing Excellence',
  'Algorithmic Clash Winner',
  'Subject Project Exhibition',
  'Pinktober Contributor'
];

const Certifications = () => {
  return (
    <section id="certifications" className="py-32 bg-white px-6 md:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center mb-24 text-center"
        >
          <div className="p-4 rounded-3xl bg-teal-50 text-teal-500 mb-6 shadow-sm border border-teal-100">
            <Award size={32} />
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">Accolades & Recognition</h2>
          <p className="text-slate-400 mt-4 text-lg max-w-2xl">A collection of milestones representing a journey of continuous learning and achievement.</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {certificationsData.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-[3rem] p-10 shadow-2xl shadow-slate-100 border border-slate-50 flex flex-col items-center text-center group hover:border-sky-100 transition-all duration-500 relative overflow-hidden"
            >
              {/* Shine Background Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-sky-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
              
              <div className="w-16 h-16 rounded-3xl bg-slate-50 flex items-center justify-center text-sky-500 mb-8 group-hover:bg-white group-hover:shadow-lg transition-all duration-300">
                <CheckCircle2 size={32} />
              </div>
              
              <h3 className="text-2xl font-black text-slate-900 tracking-tight group-hover:text-sky-600 transition-colors leading-snug">
                {cert}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;

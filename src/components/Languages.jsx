import React from 'react';
import { motion } from 'framer-motion';

const languagesData = [
  { name: 'English', proficiency: 'Professional' },
  { name: 'Urdu', proficiency: 'Native' },
  { name: 'Sindhi', proficiency: 'Native' },
];

const Languages = () => {
  return (
    <section id="languages" className="py-20 bg-slate-900 px-6 md:px-12 lg:px-24">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-12"
        >
          <h2 className="text-3xl font-bold text-slate-200">
            <span className="text-teal-400 font-mono text-xl mr-2">05.</span>
            Languages
          </h2>
          <div className="h-px bg-slate-700 flex-grow max-w-xs"></div>
        </motion.div>

        <div className="flex flex-wrap gap-6 justify-center md:justify-start">
          {languagesData.map((lang, index) => (
            <motion.div
              key={lang.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="flex items-center gap-4 bg-slate-800 px-6 py-4 rounded-full border border-slate-700 hover:border-teal-400 transition-all shadow-lg group"
            >
              <div className="bg-slate-900 p-2 rounded-full text-teal-400 group-hover:bg-teal-400 group-hover:text-slate-900 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                </svg>
              </div>
              <div>
                <h3 className="text-slate-200 font-medium text-lg">{lang.name}</h3>
                <span className="text-slate-400 text-sm">{lang.proficiency}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Languages;

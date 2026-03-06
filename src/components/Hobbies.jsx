import React from 'react';
import { motion } from 'framer-motion';
import { FaBookReader, FaPaintBrush, FaLaptopCode, FaPlane, FaTableTennis, FaCar } from 'react-icons/fa';

const hobbiesData = [
  { name: 'Reading', icon: <FaBookReader /> },
  { name: 'Art', icon: <FaPaintBrush /> },
  { name: 'Freelancing', icon: <FaLaptopCode /> },
  { name: 'Travelling', icon: <FaPlane /> },
  { name: 'Playing Badminton', icon: <FaTableTennis /> },
  { name: 'Driving', icon: <FaCar /> },
];

const Hobbies = () => {
  return (
    <section id="hobbies" className="py-20 bg-slate-800 px-6 md:px-12 lg:px-24">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-12"
        >
          <h2 className="text-3xl font-bold text-slate-200">
            <span className="text-teal-400 font-mono text-xl mr-2">06.</span>
            Hobbies
          </h2>
          <div className="h-px bg-slate-700 flex-grow max-w-xs"></div>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {hobbiesData.map((hobby, index) => (
            <motion.div
              key={hobby.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="flex flex-col items-center justify-center p-6 bg-slate-900 rounded-xl border border-slate-700 hover:border-teal-400/80 transition-all shadow-lg text-center group"
            >
              <div className="text-4xl text-slate-400 mb-4 group-hover:text-teal-400 transition-colors">
                {hobby.icon}
              </div>
              <h3 className="text-slate-200 font-medium tracking-wide group-hover:text-teal-400 transition-colors">
                {hobby.name}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hobbies;

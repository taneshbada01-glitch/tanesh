import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-32 bg-slate-50/50 px-6 md:px-12 lg:px-24 border-t border-slate-100">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <span className="text-sm font-black tracking-widest text-sky-500 uppercase">Connect</span>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mt-4 tracking-tight">Let's Build Synergy</h2>
          <div className="h-2 w-32 bg-slate-900 mx-auto mt-6 rounded-full" />
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-20">
          <motion.div 
            className="lg:w-1/2 space-y-12"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="space-y-6">
              <h3 className="text-5xl font-black text-slate-900 tracking-tighter">Ready for the <span className="text-sky-500">Next Big Thing?</span></h3>
              <p className="text-xl text-slate-500 leading-relaxed font-medium">
                Whether it's a revolutionary app idea or a complex technical challenge, I'm here to bring it to life with precision and creativity.
              </p>
            </div>

            <div className="space-y-8">
              {[
                { icon: <Phone />, title: 'Phone', content: '03126695378', color: 'sky' },
                { icon: <Mail />, title: 'Email', content: 'Anisazargara@gmail.com', color: 'teal', link: 'mailto:Anisazargara@gmail.com' },
                { icon: <MapPin />, title: 'Address', content: 'Isra University, Hyderabad', color: 'indigo' }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-6 group">
                  <div className={`p-5 rounded-3xl bg-${item.color}-50 text-${item.color}-500 group-hover:scale-110 transition-transform shadow-sm`}>
                    {React.cloneElement(item.icon, { size: 28 })}
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-1">{item.title}</h4>
                    {item.link ? (
                      <a href={item.link} className="text-2xl font-black text-slate-900 hover:text-sky-500 transition-colors tracking-tight italic">
                        {item.content}
                      </a>
                    ) : (
                      <p className="text-2xl font-black text-slate-900 tracking-tight">{item.content}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            className="lg:w-1/2"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <form className="bg-white p-12 rounded-[3.5rem] shadow-2xl shadow-slate-200 border border-slate-50 space-y-8 shine-effect" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-6">
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Full Name"
                    className="w-full bg-slate-50 border-2 border-transparent rounded-2xl px-6 py-5 text-slate-900 font-bold placeholder:text-slate-300 focus:outline-none focus:border-sky-500 focus:bg-white transition-all"
                  />
                </div>
                <div className="relative">
                  <input 
                    type="email" 
                    placeholder="Email Address"
                    className="w-full bg-slate-50 border-2 border-transparent rounded-2xl px-6 py-5 text-slate-900 font-bold placeholder:text-slate-300 focus:outline-none focus:border-sky-500 focus:bg-white transition-all"
                  />
                </div>
                <div className="relative">
                  <textarea 
                    rows="4" 
                    placeholder="Your Message..."
                    className="w-full bg-slate-50 border-2 border-transparent rounded-2xl px-6 py-5 text-slate-900 font-bold placeholder:text-slate-300 focus:outline-none focus:border-sky-500 focus:bg-white transition-all resize-none"
                  ></textarea>
                </div>
              </div>

              <button 
                type="submit" 
                className="group w-full py-5 rounded-2xl bg-slate-900 text-white font-black text-xl hover:bg-sky-500 transition-all shadow-2xl shadow-slate-200 flex items-center justify-center gap-3 overflow-hidden relative"
              >
                <span className="z-10 flex items-center gap-3">
                  Send Inquiry <Send size={24} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-sky-600 to-teal-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

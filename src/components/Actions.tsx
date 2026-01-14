
import React from 'react';
import { motion } from 'framer-motion';
import { ACTIONS, DELIVERABLES } from '../constants';

const Actions: React.FC = () => {
  return (
    <section id="actions" className="py-40 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-24 items-start mb-32">
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-xs font-black text-accent-600 uppercase tracking-[0.4em] mb-6"
            >
              Transformação em Ação
            </motion.h2>
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-6xl font-black text-gray-900 leading-[1] mb-12 tracking-tighter"
            >
              Simples. Essencial. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-500 to-blue-500 italic font-serif font-light">E Inabalável.</span>
            </motion.h3>
            
            <div className="space-y-12">
              {DELIVERABLES.map((item, idx) => (
                <motion.div 
                  key={item.title}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex gap-8 items-start group"
                >
                  <div className="w-20 h-20 shrink-0 rounded-[2rem] bg-gray-50 flex items-center justify-center text-gray-900 border border-gray-100 group-hover:bg-accent-500 group-hover:text-white group-hover:border-accent-500 transition-all duration-500">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-2xl font-black text-gray-900 mb-2">{item.title}</h4>
                    <p className="text-gray-500 text-lg leading-relaxed font-light">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative">
            {/* Decorative element */}
            <div className="absolute inset-0 bg-gradient-to-br from-accent-500/5 to-blue-500/5 blur-3xl -z-10 rounded-full"></div>
            
            {ACTIONS.map((action, idx) => (
              <motion.div 
                key={action.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`p-10 rounded-[3rem] border transition-all duration-500 hover:scale-[1.02] ${idx % 2 === 0 ? 'bg-gray-50 border-gray-100 hover:border-accent-200' : 'bg-white border-gray-100 shadow-[0_30px_60px_rgba(0,0,0,0.03)] hover:border-blue-200'} ${idx === ACTIONS.length - 1 && ACTIONS.length % 2 !== 0 ? 'sm:col-span-2' : ''}`}
              >
                <div className="text-gray-900 mb-6 w-12 h-12 flex items-center justify-center rounded-2xl bg-white shadow-sm">
                  {action.icon}
                </div>
                <h5 className="text-xl font-black text-gray-900 mb-3">{action.title}</h5>
                <p className="text-gray-500 leading-relaxed font-light">{action.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Actions;


import React from 'react';
import { motion } from 'framer-motion';
import { PILLARS } from '../constants';
import { ChevronRight } from 'lucide-react';

const Pillars: React.FC = () => {
  return (
    <section id="pillars" className="py-40 bg-gray-950 text-white overflow-hidden relative">
      {/* Background grain */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mb-32">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="text-accent-500 font-black uppercase tracking-[0.5em] text-[10px] mb-8"
          >
            Nossa Metodologia Elite
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-black leading-[1] mb-10 tracking-tighter"
          >
            A Engenharia da <br />
            <span className="font-serif italic font-light text-blue-400">Longevidade Ativa.</span>
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PILLARS.map((pillar, idx) => (
            <motion.div 
              key={pillar.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.8 }}
              className="group relative h-[650px] md:h-[750px] rounded-[4.5rem] overflow-hidden bg-gray-900/50 border border-white/5 transition-all duration-700"
            >
              {/* Image Layer */}
              <div className="absolute inset-0 z-0">
                <img 
                  src={pillar.image} 
                  alt={pillar.title} 
                  className="w-full h-full object-cover grayscale opacity-30 group-hover:grayscale-0 group-hover:opacity-60 transition-all duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/40 to-transparent"></div>
              </div>
              
              {/* Dashed Overlay Frame (Screenshot Match) */}
              <div className="absolute inset-8 border-2 border-dashed border-blue-500/0 rounded-[3rem] opacity-0 group-hover:opacity-20 group-hover:border-blue-500 group-hover:scale-[1.02] transition-all duration-700 pointer-events-none z-10"></div>

              {/* Number Overlay (Screenshot Style) */}
              <div className="absolute top-16 left-16 opacity-10 group-hover:opacity-25 transition-all duration-500 z-10">
                <span className="text-[7rem] font-black text-white leading-none tracking-tighter select-none">
                  {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                </span>
              </div>

              {/* Arrow Indicator (Middle Right - Screenshot Match) */}
              <div className="absolute top-1/2 right-12 -translate-y-1/2 opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all duration-500 z-20 hidden md:block">
                <div className="w-16 h-16 rounded-full border border-blue-400/40 flex items-center justify-center backdrop-blur-sm">
                  <ChevronRight className="w-8 h-8 text-blue-400 stroke-[1.5px]" />
                </div>
              </div>

              {/* Text Content */}
              <div className="absolute inset-x-0 bottom-0 p-16 z-20">
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="mb-6"
                >
                  <h4 className="text-4xl md:text-5xl font-black text-white leading-[0.9] tracking-tighter mb-3">
                    {pillar.title}
                  </h4>
                  <p className="text-blue-400 font-black text-[10px] uppercase tracking-[0.4em]">
                    {pillar.subtitle}
                  </p>
                </motion.div>

                <p className="text-gray-400 text-sm leading-relaxed font-light opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100 max-w-[90%]">
                  {pillar.description}
                </p>
              </div>

              {/* Action Circle (Mobile) */}
              <div className="absolute bottom-8 right-8 md:hidden z-30">
                <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center text-white shadow-lg">
                  <ChevronRight className="w-6 h-6" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pillars;

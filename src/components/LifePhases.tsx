
import React from 'react';
import { motion } from 'framer-motion';
import { PHASES } from '../constants';

const LifePhases: React.FC = () => {
  return (
    <section className="py-40 bg-gray-50 text-gray-900 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-white rounded-b-[10rem] shadow-sm -z-10"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto mb-32 text-center">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-accent-500 font-black uppercase tracking-[0.5em] text-[11px] mb-8 block"
          >
            Sua Bio-Timeline
          </motion.h2>
          <h3 className="text-6xl md:text-8xl font-black mb-10 leading-[0.85] tracking-tighter italic font-serif">O Mapa da Vitalidade.</h3>
          <p className="text-gray-500 text-2xl font-light leading-snug max-w-2xl mx-auto">
            Deciframos o código biológico de cada década para garantir que sua autonomia acompanhe sua ambição.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative">
          {/* DNA-like Line */}
          <div className="absolute top-[120px] left-0 w-full h-[2px] bg-gray-100 hidden lg:block">
            <motion.div 
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ duration: 2, ease: "easeInOut" }}
              className="w-full h-full bg-gradient-to-r from-blue-400 via-accent-500 to-primary-500 origin-left"
            ></motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-12 lg:gap-6 relative px-4">
            {PHASES.map((phase, idx) => (
              <motion.div 
                key={phase.age}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.8 }}
                className="group relative flex flex-col items-center lg:items-start"
              >
                {/* Age Display */}
                <div className="relative mb-8 text-center lg:text-left w-full h-24">
                  <span className="text-8xl lg:text-9xl font-black text-gray-100 group-hover:text-accent-500/10 transition-colors duration-500 leading-none block select-none">
                    {phase.age}
                  </span>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 lg:left-0 lg:translate-x-0">
                     <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-900 bg-white px-4 py-2 rounded-xl border border-gray-100 shadow-xl group-hover:bg-accent-500 group-hover:text-white transition-all duration-300 whitespace-nowrap">
                       {phase.label}
                     </span>
                  </div>
                </div>

                {/* Photo Container */}
                <div className="relative w-full aspect-[4/5] rounded-[3.5rem] overflow-hidden mb-8 border-4 border-white shadow-2xl shadow-gray-200 group-hover:-translate-y-4 transition-transform duration-700 bg-gray-100">
                  <img 
                    src={phase.image} 
                    alt={`Longevidade aos ${phase.age}`} 
                    className="w-full h-full object-cover transition-all duration-[1.5s] group-hover:scale-110" 
                    loading="lazy"
                    onError={(e) => {
                       (e.target as HTMLImageElement).src = `https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop`;
                    }}
                  />
                  {/* Glassy Overlay */}
                  <div className="absolute inset-0 bg-gray-900/40 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8 text-white">
                    <span className="text-[10px] font-black uppercase tracking-widest text-blue-400 mb-2">Foco Biológico</span>
                    <p className="text-sm font-semibold leading-tight">{phase.bioFocus}</p>
                  </div>
                </div>

                {/* Description */}
                <div className="text-center lg:text-left px-2">
                  <p className="text-gray-400 text-xs font-medium leading-relaxed group-hover:text-gray-700 transition-colors">
                    {phase.description}
                  </p>
                </div>

                {/* Point */}
                <div className="hidden lg:block absolute top-[116px] left-8 w-3 h-3 rounded-full bg-white border-[3px] border-gray-200 group-hover:border-accent-500 group-hover:scale-125 transition-all duration-300 z-10 shadow-md"></div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-40 p-20 md:p-32 rounded-[5rem] bg-gray-950 text-white max-w-6xl mx-auto text-center overflow-hidden relative"
        >
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
            <div className="absolute -top-1/2 -left-1/4 w-full h-full bg-accent-500/10 blur-[150px] rounded-full"></div>
            
            <h4 className="text-4xl md:text-8xl font-serif italic mb-12 tracking-tighter relative z-10">"O amanhã começa hoje."</h4>
            <p className="text-gray-400 text-2xl max-w-2xl mx-auto mb-16 font-light leading-relaxed relative z-10">
              Sua jornada para os 100+ anos exige uma estratégia de elite. Você está pronto para o upgrade?
            </p>
            <button className="group relative px-16 py-8 bg-white text-gray-950 rounded-full font-black text-[11px] uppercase tracking-[0.4em] overflow-hidden hover:scale-105 transition-all shadow-2xl z-10">
               <span className="relative z-10 group-hover:text-white">Iniciar Diagnóstico Vital</span>
               <div className="absolute inset-0 bg-gradient-to-r from-accent-600 to-accent-400 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
            </button>
        </motion.div>
      </div>
    </section>
  );
};

export default LifePhases;

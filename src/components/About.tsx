
import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <section id="about" className="py-40 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto text-center mb-32">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-accent-500 font-black uppercase tracking-[0.5em] text-[11px] mb-8 block"
          >
            O Convite 100+
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-5xl md:text-8xl font-black text-gray-900 leading-[0.9] tracking-tighter mb-12"
          >
            MUDAR HÁBITOS <span className="font-serif italic font-light text-accent-500">ANTES</span> <br />
            DA DOENÇA CHEGAR.
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 1.5, ease: "circOut" }}
            className="h-px w-32 bg-gray-900 mx-auto mb-12" 
          />
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-2xl md:text-3xl text-gray-500 font-light leading-snug max-w-4xl mx-auto"
          >
            Somos um movimento focado em <span className="text-gray-950 font-medium">Prevenção, Predição e Personalização.</span> <br />
            Transformamos a ciência complexa em ferramentas de empoderamento para você viver mais e melhor.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { 
              title: "Prevenção Ativa", 
              desc: "Atuamos na causa raiz. Identificamos padrões de risco e ajustamos sua rota biológica hoje para evitar o declínio amanhã.",
              label: "Antifragilidade"
            },
            { 
              title: "Predição Inteligente", 
              desc: "Utilizamos dados e inteligência para antecipar as necessidades do seu corpo em cada década da sua jornada.",
              label: "Visão de Futuro"
            },
            { 
              title: "Personalização Radical", 
              desc: "Esqueça fórmulas genéricas. Sua biologia é única e seu protocolo de longevidade deve ser exatamente como você.",
              label: "Bio-Identidade"
            }
          ].map((item, idx) => (
            <motion.div 
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="group p-12 rounded-[3.5rem] bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-[0_40px_100px_rgba(0,0,0,0.06)] transition-all duration-700"
            >
              <span className="text-[10px] font-black uppercase text-accent-500 tracking-[0.3em] mb-6 block opacity-50 group-hover:opacity-100">{item.label}</span>
              <h4 className="text-3xl font-black text-gray-900 mb-6 tracking-tighter">{item.title}</h4>
              <p className="text-gray-500 leading-relaxed text-lg font-light">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;

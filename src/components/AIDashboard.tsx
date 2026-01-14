
import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, useInView } from 'framer-motion';
import { Activity, Heart, Brain, Database, Fingerprint, Zap } from 'lucide-react';

// Componente para animar números (Contador)
const AnimatedNumber = ({ value, duration = 2 }: { value: number; duration?: number }) => {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const range = end - start;
      const increment = end > start ? 1 : -1;
      const stepTime = Math.abs(Math.floor((duration * 1000) / range));
      
      const timer = setInterval(() => {
        start += increment;
        setDisplayValue(start);
        if (start === end) clearInterval(timer);
      }, stepTime);

      return () => clearInterval(timer);
    }
  }, [value, duration, isInView]);

  return <span ref={ref}>{displayValue}</span>;
};

// Componente de Gráfico de Pulso (ECG)
const HeartRateGraph = () => {
  return (
    <div className="absolute inset-0 opacity-20 pointer-events-none">
      <svg viewBox="0 0 200 60" className="w-full h-full">
        <motion.path
          d="M0 30 L40 30 L45 10 L55 50 L60 30 L100 30 L105 5 L115 55 L120 30 L200 30"
          fill="transparent"
          stroke="#2dd4bf"
          strokeWidth="1"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ 
            pathLength: [0, 1], 
            opacity: [0, 1, 0],
            x: [0, 10, 0]
          }}
          transition={{ 
            duration: 3, 
            repeat: Infinity, 
            ease: "linear" 
          }}
        />
      </svg>
    </div>
  );
};

const AIDashboard: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0.2, 0.4], [0.8, 1]);
  const opacity = useTransform(scrollYProgress, [0.2, 0.35], [0, 1]);

  return (
    <section className="py-40 bg-gray-950 relative overflow-hidden">
      <div className="scanline"></div>
      
      {/* Bio-Data Grid Overlay */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/grid-me.png')]"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <motion.div 
            style={{ opacity, scale }}
            className="relative"
          >
            {/* The "Bio-Monitor" Interface */}
            <motion.div 
              whileHover={{ rotateX: 2, rotateY: -2 }}
              className="glass rounded-[4rem] p-4 border border-white/5 shadow-[0_0_100px_rgba(45,212,191,0.05)] overflow-hidden perspective-1000"
            >
               <div className="bg-gray-900/40 rounded-[3.5rem] p-8 md:p-14 relative overflow-hidden">
                  <HeartRateGraph />
                  
                  <div className="flex justify-between items-start mb-16 relative z-10">
                    <div>
                      <h4 className="text-white font-black text-3xl tracking-tighter mb-1">Bio-Monitor <span className="text-blue-400">Pro</span></h4>
                      <p className="text-gray-500 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span> 
                        Conexão Neural Ativa
                      </p>
                    </div>
                    <motion.div 
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-blue-400 border border-white/10 backdrop-blur-md"
                    >
                      <Activity className="w-7 h-7" />
                    </motion.div>
                  </div>

                  <div className="grid grid-cols-2 gap-8 mb-16 relative z-10">
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      className="p-8 rounded-3xl bg-white/5 border border-white/5 backdrop-blur-sm group hover:border-accent-500/30 transition-colors"
                    >
                      <Heart className="text-accent-500 mb-4 w-6 h-6 group-hover:scale-110 transition-transform" />
                      <span className="block text-4xl font-black text-white">
                        <AnimatedNumber value={65} /> <span className="text-xs text-gray-500 font-light tracking-normal">BPM</span>
                      </span>
                      <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-2 block">Cadência Cardiovascular</span>
                    </motion.div>
                    
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="p-8 rounded-3xl bg-white/5 border border-white/5 backdrop-blur-sm group hover:border-blue-400/30 transition-colors"
                    >
                      <Brain className="text-blue-400 mb-4 w-6 h-6 group-hover:scale-110 transition-transform" />
                      <span className="block text-4xl font-black text-white">
                        <AnimatedNumber value={94} /> <span className="text-xs text-gray-500 font-light tracking-normal">PTS</span>
                      </span>
                      <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-2 block">Equilíbrio Neuro-Cognitivo</span>
                    </motion.div>
                  </div>

                  <div className="space-y-6 relative z-10">
                    <div className="flex justify-between text-[11px] font-black uppercase text-gray-400 tracking-[0.2em]">
                      <span>Reserva Biológica</span>
                      <span className="text-white">92%</span>
                    </div>
                    <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden relative">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: '92%' }}
                        transition={{ duration: 2.5, ease: "circOut" }}
                        className="h-full bg-gradient-to-r from-blue-500 via-accent-500 to-blue-400 relative" 
                      >
                        {/* Shimmer Effect */}
                        <motion.div 
                          animate={{ x: ['-100%', '200%'] }}
                          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent w-1/2"
                        />
                      </motion.div>
                    </div>
                  </div>
               </div>
            </motion.div>

            {/* Ambient Bioluminescence */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-blue-500/5 blur-[120px] rounded-full"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2 }}
            viewport={{ once: true }}
          >
            <span className="text-blue-400 font-black uppercase tracking-[0.4em] text-[11px] mb-8 block">Engenharia de Precisão</span>
            <h2 className="text-5xl md:text-7xl font-black text-white leading-tight mb-8 tracking-tighter">
              A ciência que <span className="font-serif italic font-light text-accent-500">empodera.</span>
            </h2>
            <p className="text-gray-400 text-xl font-light leading-relaxed mb-12 max-w-xl">
              Tornamos simples o que é essencial. Nosso sistema processa biomarcadores para entregar o mapa exato da sua saúde em tempo real.
            </p>
            
            <div className="grid gap-8">
              {[
                { icon: <Database className="text-blue-400" />, title: "Informação em Ação", desc: "Transformamos dados abstratos em decisões diárias acionáveis." },
                { icon: <Fingerprint className="text-accent-500" />, title: "Personalização Bio-Métrica", desc: "Seu protocolo é desenhado para o seu DNA, não para a média." },
                { icon: <Zap className="text-secondary-400" />, title: "Mudança de Hábito", desc: "Ferramentas práticas para reconfigurar sua biologia aos 20, 40 ou 60 anos." }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + (i * 0.1) }}
                  className="flex gap-6 items-start group cursor-default"
                >
                  <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center shrink-0 border border-white/10 group-hover:bg-white/10 transition-colors">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-white font-black text-xl mb-1 group-hover:text-blue-400 transition-colors">{item.title}</h4>
                    <p className="text-gray-500 font-light text-sm">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AIDashboard;

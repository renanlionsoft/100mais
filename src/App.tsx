
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Pillars from './components/Pillars';
import LifePhases from './components/LifePhases';
import Actions from './components/Actions';
import AIDashboard from './components/AIDashboard';
import Footer from './components/Footer';
import ScrollProgressBar from './components/ScrollProgressBar';
import { motion } from 'framer-motion';

function App() {
  return (
    <div className="relative bg-gray-50">
      <ScrollProgressBar />
      <Navbar />
      
      <Hero />
      
      <main>
        {/* Purpose & Manifesto */}
        <About />
        
        {/* High-Tech Proof */}
        <AIDashboard />

        {/* The Manifesto Experience */}
        <section className="py-40 bg-white relative overflow-hidden">
          <div className="container mx-auto px-6 relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-5xl mx-auto"
            >
              <h2 className="text-accent-500 font-black uppercase tracking-[0.4em] text-[10px] mb-12 block">A Filosofia 100+</h2>
              <blockquote className="text-4xl md:text-7xl font-serif italic text-gray-900 leading-[1.1] tracking-tighter mb-20">
                "Saúde não é sorte. É informação transformada em ação, todos os dias."
              </blockquote>
              
              <div className="grid md:grid-cols-2 gap-12 text-left">
                <motion.div 
                  whileHover={{ y: -10 }}
                  className="p-16 bg-gray-50 rounded-[4rem] border border-gray-100 hover:border-accent-200 transition-all shadow-sm"
                >
                  <p className="text-gray-600 text-2xl leading-relaxed italic font-light">
                    "O futuro é preditivo. Nossa IA democratiza o acesso ao que há de mais avançado na medicina de longevidade, tornando o complexo em essencial."
                  </p>
                </motion.div>
                <motion.div 
                  whileHover={{ y: -10 }}
                  className="p-16 bg-gray-50 rounded-[4rem] border border-gray-100 hover:border-blue-200 transition-all shadow-sm"
                >
                  <p className="text-gray-600 text-2xl leading-relaxed italic font-light">
                    "Aos 20, 40 ou 60 anos: empoderamos você com as ferramentas para viver mais e com vitalidade absoluta. Sem desculpas."
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Core Methodology */}
        <Pillars />
        <LifePhases />
        <Actions />
        
        {/* Final Conversion */}
        <section id="community" className="py-32 px-6 bg-white">
          <div className="container mx-auto max-w-6xl">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="bg-gradient-to-br from-gray-900 to-gray-950 rounded-[5rem] p-16 md:p-24 text-white relative overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.2)]"
            >
              <div className="relative z-10 grid md:grid-cols-2 gap-20 items-center">
                <div>
                  <h2 className="text-5xl md:text-8xl font-black mb-12 leading-[0.85] tracking-tighter italic font-serif">O upgrade da sua vida.</h2>
                  <p className="text-gray-400 text-2xl font-light mb-12 leading-relaxed">
                    Entre para o movimento que está mudando as regras do jogo biológico. Acesse seu Dashboard 100+ hoje.
                  </p>
                  <div className="flex flex-wrap gap-8">
                    <button className="bg-white text-gray-900 px-12 py-6 rounded-full font-black text-xs uppercase tracking-widest hover:bg-accent-500 hover:text-white transition-all shadow-2xl">
                      Acessar Meu Painel
                    </button>
                    <button className="glass px-12 py-6 rounded-full font-black text-xs uppercase tracking-widest hover:bg-white/10 transition-all">
                      Ver Masterclass Grátis
                    </button>
                  </div>
                </div>
                <div className="relative hidden md:block group">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent-500/20 blur-[120px] rounded-full group-hover:bg-blue-500/20 transition-all duration-1000" />
                  <motion.div
                    animate={{ y: [0, -30, 0] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    className="relative z-10"
                  >
                    <img 
                      src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=600&h=900&auto=format&fit=crop" 
                      className="w-80 mx-auto rounded-[4rem] border border-white/10 shadow-2xl rotate-3 group-hover:rotate-0 transition-transform duration-1000"
                      alt="Upgrade Your Life"
                    />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Partners */}
        <section className="py-40 bg-gray-50">
           <div className="container mx-auto px-6 text-center">
              <div className="flex flex-wrap justify-center items-center gap-20 md:gap-32 opacity-20 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-1000">
                <div className="font-black text-4xl tracking-tighter">MOLECULAR<span className="text-accent-500">_X</span></div>
                <div className="font-serif italic text-5xl">Precision</div>
                <div className="font-bold text-4xl tracking-tighter">DATA_BODY</div>
                <div className="font-black text-3xl uppercase tracking-[0.2em]">NeuroGen</div>
                <div className="font-serif text-4xl">Z-Longevity</div>
              </div>
           </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}

export default App;

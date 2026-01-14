
import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, Variants } from 'framer-motion';

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 500]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 10]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  
  const springConfig = { stiffness: 100, damping: 30, restDelta: 0.001 };
  const smoothY1 = useSpring(y1, springConfig);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
    visible: { 
      opacity: 1, 
      y: 0, 
      filter: 'blur(0px)',
      transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] }
    }
  };

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-gray-950"
    >
      {/* Background Bio-Tech Particles */}
      <div className="absolute inset-0 z-0">
        {/* Gradiente base com cores do tema */}
        <div 
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at top left, rgba(93, 46, 140, 0.5) 0%, rgba(93, 46, 140, 0.35) 30%, rgba(254, 215, 102, 0.15) 60%, rgba(93, 46, 140, 0.25) 80%, rgba(93, 46, 140, 0.2) 100%)'
          }}
        />
        <motion.div 
          style={{ y: smoothY1 }}
          className="absolute top-[-10%] right-[-5%] w-[70vw] h-[70vw] bg-accent-500/10 rounded-full blur-[150px]" 
        />
        <motion.div 
          style={{ y: y2 }}
          className="absolute bottom-[-20%] left-[-10%] w-[60vw] h-[60vw] bg-blue-500/10 rounded-full blur-[150px]" 
        />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/clean-gray-paper.png')] opacity-5 mix-blend-overlay"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid lg:grid-cols-12 gap-12 items-center"
        >
          <div className="lg:col-span-8">
            <motion.div variants={itemVariants} className="mb-6">
              <span className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-accent-500 font-bold text-[11px] uppercase tracking-[0.3em]">
                <span className="w-1.5 h-1.5 bg-accent-500 rounded-full animate-pulse" />
                Arquitetura da Longevidade
              </span>
            </motion.div>

            <motion.h1 
              variants={itemVariants}
              className="text-[clamp(3.5rem,8vw,7.5rem)] font-black text-white leading-[0.9] tracking-tighter mb-8"
            >
              SUA BIOLOGIA <br />
              <span className="font-serif italic font-light text-primary">NÃO É DESTINO.</span>
            </motion.h1>

            <motion.p 
              variants={itemVariants}
              className="text-xl md:text-2xl text-white/50 font-light max-w-2xl mb-12 leading-tight"
            >
              Democratizamos a ciência de ponta para que você saiba exatamente o que fazer hoje, garantindo autonomia <span className="text-white font-medium">além dos 100 anos</span>.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-6">
              <button className="group relative bg-white text-gray-950 px-10 py-5 rounded-full font-black text-xs uppercase tracking-[0.2em] overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-white/10">
                <span className="relative z-10">Assuma o Controle</span>
                <div className="absolute inset-0 bg-accent-500 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              </button>
              <button className="glass text-white px-10 py-5 rounded-full font-black text-xs uppercase tracking-[0.2em] hover:bg-white/10 transition-all">
                Explorar Manifesto
              </button>
            </motion.div>
          </div>

          <motion.div 
            style={{ y: y2, rotate, opacity }}
            className="lg:col-span-4 relative hidden lg:block"
          >
            <div className="relative z-20 aspect-[4/5] rounded-[3rem] overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.3)] group bg-gray-900">
              <img 
                src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1000&auto=format&fit=crop" 
                className="w-full h-full object-cover opacity-80 mix-blend-luminosity grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-[2s]"
                alt="Longevidade Ativa"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-transparent opacity-60" />
              

            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

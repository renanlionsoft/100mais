
import React from 'react';
import { Instagram, Globe, Mail, Phone, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 py-32">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-16 mb-24">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-full bg-accent-500 flex items-center justify-center">
                 <span className="text-white font-bold text-2xl">∞</span>
              </div>
              <span className="font-black text-2xl tracking-tighter uppercase text-gray-900">
                Projeto 100<span className="text-accent-500">+</span>
              </span>
            </div>
            <p className="text-gray-400 max-w-sm text-lg leading-relaxed font-light mb-10">
              Redefinindo o futuro da biologia humana através da ciência, tecnologia e consciência.
            </p>
            <div className="flex gap-4">
              {[Instagram, Linkedin, Globe, Mail].map((Icon, idx) => (
                <a key={idx} href="#" className="w-12 h-12 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-400 hover:text-accent-500 hover:border-accent-500/30 transition-all">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4">
            <h4 className="font-black text-[10px] uppercase tracking-[0.3em] mb-8 text-accent-500">Newsletter</h4>
            <p className="text-gray-400 text-sm mb-6">Receba atualizações científicas semanais.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Seu melhor e-mail" 
                className="w-full bg-gray-50 border border-gray-100 rounded-full py-4 px-6 outline-none focus:border-accent-500/30 transition-colors"
              />
              <button className="absolute right-2 top-2 bottom-2 bg-gray-900 text-white px-6 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-accent-500 transition-all">
                Assinar
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6 text-gray-400 text-[10px] font-black uppercase tracking-widest">
          <p>© 2025 Projeto 100+ Elite Longevity. Crafted for Excellence.</p>
          <div className="flex gap-8">
            <span className="flex items-center gap-2">
              <div className="w-1 h-1 rounded-full bg-blue-500"></div>
              Systems Active
            </span>
            <span>São Paulo / London / NYC</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

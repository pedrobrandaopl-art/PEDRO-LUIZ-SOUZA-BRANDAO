import React from 'react';
import { BENEFITS } from '../constants';
import { Check } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-700 mb-6">
            O que é o <span className="text-rose-400">Soninho Mágico</span>?
          </h2>
          <p className="text-lg text-slate-500 max-w-3xl mx-auto leading-relaxed">
            Nós sabemos que a hora de dormir pode ser o momento mais desafiador do dia. 
            O Soninho Mágico é um <strong className="text-rose-400">micro SaaS assistente materno</strong> desenvolvido 
            para transformar o caos em calmaria. Através de inteligência carinhosa, criamos histórias 
            personalizadas e te guiamos com técnicas gentis para que seu bebê adormeça com segurança e amor.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-baby-cream rounded-3xl p-8 border border-yellow-100 shadow-sm relative overflow-hidden">
             <div className="absolute -right-10 -top-10 w-32 h-32 bg-yellow-200 rounded-full opacity-30 blur-2xl"></div>
             <h3 className="text-2xl font-bold text-slate-700 mb-6 flex items-center gap-2">
               Por que as mães amam? 💛
             </h3>
             <ul className="space-y-4">
               {BENEFITS.map((benefit, index) => (
                 <li key={index} className="flex items-start gap-3 text-slate-600">
                   <div className="bg-green-100 p-1 rounded-full mt-0.5">
                     <Check size={14} className="text-green-600" strokeWidth={3} />
                   </div>
                   {benefit}
                 </li>
               ))}
             </ul>
          </div>

          <div className="relative h-full min-h-[300px] rounded-3xl overflow-hidden shadow-lg group">
            <img 
              src="https://images.unsplash.com/photo-1555252333-9f8e92e65df9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Mãe e bebê felizes" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-purple-900/50 to-transparent flex items-end p-8">
              <p className="text-white font-bold text-xl drop-shadow-md">
                "Nunca foi tão fácil fazer meu filho dormir."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
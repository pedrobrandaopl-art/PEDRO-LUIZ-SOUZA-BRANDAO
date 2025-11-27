import React from 'react';
import { HERO_CONTENT } from '../constants';
import Button from './Button';
import { Star, Moon } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-baby-pink via-white to-baby-blue pt-20 pb-24 px-6 lg:pt-32 lg:pb-40">
      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 text-yellow-300 animate-bounce delay-1000 opacity-60">
        <Star size={32} fill="currentColor" />
      </div>
      <div className="absolute top-20 right-20 text-blue-200 animate-pulse opacity-60">
        <Moon size={48} fill="currentColor" />
      </div>
      <div className="absolute bottom-10 left-1/4 text-purple-200 opacity-50">
        <Star size={24} fill="currentColor" />
      </div>

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
        
        {/* Text Content */}
        <div className="flex-1 text-center lg:text-left z-10">
          <div className="inline-block px-4 py-1.5 mb-6 bg-white/80 backdrop-blur-sm rounded-full border border-rose-100 shadow-sm">
            <span className="text-rose-400 font-bold text-sm tracking-wider uppercase flex items-center gap-2">
              <Star size={14} fill="currentColor" /> Novo método de sono
            </span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-700 leading-tight mb-6">
            {HERO_CONTENT.title}
          </h1>
          
          <p className="text-lg sm:text-xl text-slate-500 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
            {HERO_CONTENT.subtitle}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Button onClick={() => document.getElementById('offer')?.scrollIntoView({ behavior: 'smooth' })}>
              {HERO_CONTENT.cta}
            </Button>
          </div>

          <p className="mt-4 text-sm text-slate-400 flex items-center justify-center lg:justify-start gap-1">
             💛 Mais de 1.000 mamães felizes
          </p>
        </div>

        {/* Image Content */}
        <div className="flex-1 relative z-10 w-full max-w-lg lg:max-w-none">
          <div className="relative">
            <div className="absolute inset-0 bg-rose-200 rounded-full blur-3xl opacity-30 animate-pulse"></div>
            <img 
              src="https://images.unsplash.com/photo-1519689680058-324335c77eba?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" 
              alt="Bebê dormindo tranquilamente" 
              className="relative rounded-[2.5rem] shadow-2xl border-8 border-white transform rotate-2 hover:rotate-0 transition-transform duration-500"
            />
            
            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-bounce" style={{ animationDuration: '3s' }}>
              <div className="bg-green-100 p-2 rounded-full">
                <Moon size={20} className="text-green-500" fill="currentColor" />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-bold uppercase">Status</p>
                <p className="text-sm font-bold text-slate-700">Dormindo em 5 min</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
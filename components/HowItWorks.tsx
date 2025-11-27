import React from 'react';
import { STEPS } from '../constants';
import { ArrowRight } from 'lucide-react';

const HowItWorks: React.FC = () => {
  return (
    <section className="py-20 px-6 bg-baby-blue/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-blue-400 font-bold uppercase tracking-wider text-sm">Simples e Rápido</span>
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-700 mt-2">
            Como funciona a mágica? ✨
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Decorative Line for Desktop */}
          <div className="hidden lg:block absolute top-12 left-0 w-full h-1 bg-white border-t-2 border-dashed border-blue-200 -z-10"></div>

          {STEPS.map((step, index) => (
            <div key={step.id} className="relative flex flex-col items-center text-center">
              <div className="w-24 h-24 bg-white rounded-full shadow-soft flex items-center justify-center mb-6 z-10 border-4 border-baby-blue">
                <step.icon size={32} className="text-blue-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-700 mb-3">{step.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed px-4">
                {step.description}
              </p>
              
              {index < STEPS.length - 1 && (
                <div className="lg:hidden mt-6 text-blue-300">
                  <ArrowRight size={24} className="animate-bounce" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
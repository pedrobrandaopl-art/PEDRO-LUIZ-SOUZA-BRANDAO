import React from 'react';
import { FEATURES } from '../constants';

const Features: React.FC = () => {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-700 mb-4">
            Tudo o que você precisa em um só lugar
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Desenvolvemos ferramentas pensadas com carinho para cada detalhe da noite do seu bebê.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((feature) => (
            <div 
              key={feature.id}
              className={`${feature.color} bg-opacity-40 p-8 rounded-[2rem] hover:-translate-y-2 transition-transform duration-300 cursor-default`}
            >
              <div className="bg-white w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm mb-6 text-slate-700">
                <feature.icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-700 mb-3">
                {feature.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
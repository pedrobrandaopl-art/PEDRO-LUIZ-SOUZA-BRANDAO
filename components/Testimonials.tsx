import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Star } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-purple-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-700 mb-4">
            Famílias que já estão dormindo melhor 😴
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <div key={testimonial.id} className="bg-white p-8 rounded-3xl shadow-soft border border-purple-50 flex flex-col items-center text-center relative">
              <div className="absolute top-0 transform -translate-y-1/2">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name} 
                  className="w-16 h-16 rounded-full border-4 border-white shadow-md object-cover"
                />
              </div>
              
              <div className="mt-8 flex gap-1 justify-center mb-4 text-yellow-400">
                {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={16} fill="currentColor" />)}
              </div>

              <p className="text-slate-600 italic mb-6 text-sm leading-relaxed">
                "{testimonial.text}"
              </p>

              <div className="mt-auto">
                <h4 className="font-bold text-slate-800">{testimonial.name}</h4>
                <p className="text-xs text-slate-400 uppercase tracking-wide mt-1">{testimonial.babyAge}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
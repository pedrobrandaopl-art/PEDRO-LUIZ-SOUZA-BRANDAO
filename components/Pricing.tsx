import React from 'react';
import { OFFER } from '../constants';
import Button from './Button';
import { Check, Gift } from 'lucide-react';

const Pricing: React.FC = () => {
  const handleCheckout = () => {
    window.location.href = 'https://pay.cakto.com.br/ix6fu4s_626029';
  };

  return (
    <section id="offer" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-[3rem] shadow-2xl border-4 border-rose-100 overflow-hidden relative">
          
          {/* Header */}
          <div className="bg-rose-100 py-8 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            <h2 className="text-3xl md:text-4xl font-bold text-rose-500 relative z-10">Oferta Especial de Lançamento</h2>
            <p className="text-rose-400 mt-2 relative z-10">Invista no sono da sua família</p>
          </div>

          <div className="p-8 md:p-12 flex flex-col md:flex-row items-center gap-12">
            
            {/* Price Info */}
            <div className="flex-1 text-center md:text-left">
              <div className="inline-block bg-green-100 text-green-700 px-4 py-1 rounded-full text-xs font-bold uppercase mb-4">
                Acesso Vitalício + Bônus
              </div>
              <p className="text-slate-400 text-lg line-through decoration-rose-400">De R$ {OFFER.originalPrice}</p>
              <div className="flex items-center justify-center md:justify-start gap-1 text-slate-700">
                <span className="text-2xl font-bold">Por apenas</span>
                <span className="text-6xl font-extrabold tracking-tight text-rose-500">{OFFER.price}</span>
              </div>
              <p className="text-slate-500 text-sm mt-2">Pagamento único. Sem mensalidades.</p>
            </div>

            {/* Benefits List */}
            <div className="flex-1 w-full">
              <ul className="space-y-4 mb-8">
                {OFFER.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-slate-600 font-medium">
                    <div className="bg-rose-100 p-1 rounded-full text-rose-500">
                      <Check size={16} strokeWidth={3} />
                    </div>
                    {benefit}
                  </li>
                ))}
              </ul>
              
              <Button fullWidth className="shadow-rose-200 shadow-xl" onClick={handleCheckout}>
                Quero garantir meu acesso
              </Button>
            </div>
          </div>
        </div>

        {/* Floating elements */}
        <div className="hidden md:block absolute -left-4 top-1/2 bg-yellow-100 p-3 rounded-2xl rotate-12 shadow-md">
            <Gift size={32} className="text-yellow-500" />
        </div>
      </div>
    </section>
  );
};

export default Pricing;
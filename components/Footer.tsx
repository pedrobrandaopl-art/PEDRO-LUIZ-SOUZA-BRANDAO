import React from 'react';
import { Heart, Moon } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-100 py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        <div className="flex items-center gap-2 mb-6">
          <Moon className="text-rose-400 fill-rose-400" size={24} />
          <span className="text-xl font-bold text-slate-700 font-heading">Soninho Mágico</span>
        </div>
        
        <p className="text-slate-400 text-sm max-w-md mb-8">
          Feito com muito amor para ajudar mamães e bebês a terem o descanso que merecem.
        </p>

        <div className="flex gap-6 text-slate-400 text-sm font-medium">
          <a href="#" className="hover:text-rose-400 transition-colors">Termos de Uso</a>
          <a href="#" className="hover:text-rose-400 transition-colors">Privacidade</a>
          <a href="#" className="hover:text-rose-400 transition-colors">Contato</a>
        </div>

        <div className="mt-10 flex items-center gap-2 text-slate-300 text-sm">
          <span>Que o seu bebê tenha noites mais calmas.</span>
          <Heart size={14} className="text-rose-300 fill-rose-300" />
        </div>
        
        <p className="mt-4 text-xs text-slate-300">
          © {new Date().getFullYear()} Soninho Mágico. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
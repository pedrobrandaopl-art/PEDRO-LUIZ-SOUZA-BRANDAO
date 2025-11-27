import React from 'react';
import { Sparkles } from 'lucide-react';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({ children, onClick, className = "", fullWidth = false }) => {
  return (
    <button
      onClick={onClick}
      className={`
        relative overflow-hidden group
        bg-gradient-to-r from-rose-300 to-rose-400 
        hover:from-rose-400 hover:to-rose-500
        text-white font-bold py-4 px-8 
        rounded-full shadow-lg hover:shadow-xl hover:scale-105
        transition-all duration-300 ease-out
        flex items-center justify-center gap-2
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
    >
      <span className="relative z-10 text-lg sm:text-xl tracking-wide font-heading">{children}</span>
      <Sparkles className="w-5 h-5 text-yellow-200 animate-pulse" />
      <div className="absolute inset-0 h-full w-full bg-white/20 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
    </button>
  );
};

export default Button;
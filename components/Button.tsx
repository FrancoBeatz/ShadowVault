import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  isLoading, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "relative overflow-hidden font-display font-bold uppercase tracking-widest px-6 py-3 transition-all duration-300 clip-path-slant group";
  
  const variants = {
    primary: "bg-cyber-red text-white hover:bg-white hover:text-cyber-black border border-transparent shadow-[0_0_15px_rgba(255,0,60,0.4)]",
    secondary: "bg-transparent text-cyber-red border border-cyber-red hover:bg-cyber-red hover:text-white",
    danger: "bg-cyber-black text-red-500 border border-red-900 hover:border-red-500"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className} ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
      disabled={isLoading}
      {...props}
    >
      <span className="relative z-10 flex items-center justify-center gap-2">
        {isLoading && (
          <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        )}
        {children}
      </span>
      {/* Glitch Effect Element */}
      {!isLoading && variant === 'primary' && (
        <div className="absolute inset-0 bg-white transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 opacity-10 mix-blend-overlay"></div>
      )}
    </button>
  );
};

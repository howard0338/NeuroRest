import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false,
  className = '',
  ...props 
}) => {
  const baseStyles = "px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ease-out flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-silver-400";
  
  const variants = {
    primary: "bg-silver-900 text-white hover:bg-silver-800 shadow-lg shadow-silver-200/50 hover:shadow-xl hover:scale-[1.02]",
    secondary: "bg-white text-silver-900 hover:bg-silver-50 border border-silver-200 shadow-sm hover:shadow-md",
    outline: "bg-transparent text-silver-600 border border-silver-300 hover:text-silver-900 hover:border-silver-400"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
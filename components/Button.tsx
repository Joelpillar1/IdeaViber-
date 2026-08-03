
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
}

const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseClasses = 'font-semibold py-2 px-4 rounded-md transition-all shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

  const variantClasses = {
    primary: 'bg-stripe-purple text-white hover:bg-stripe-purple/90 focus:ring-stripe-purple',
    secondary: 'bg-stripe-dark-blue/5 text-stripe-text hover:bg-stripe-dark-blue/10 focus:ring-stripe-purple',
    outline: 'bg-transparent border border-gray-300 text-stripe-text hover:bg-gray-50 focus:ring-stripe-purple',
  };

  return (
    <button className={`${baseClasses} ${variantClasses[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;

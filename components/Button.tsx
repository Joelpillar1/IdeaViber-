
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
}

const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseClasses = 'font-bold py-2.5 px-6 transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#da684a] disabled:opacity-50 disabled:cursor-not-allowed';

  const variantClasses = {
    primary: 'btn-gradient-pill',
    secondary: 'bg-[#26231e] text-[#f4efe6] hover:bg-[#322d27] border border-[#2e2a25] rounded-full shadow-sm',
    outline: 'bg-transparent border border-[#da684a]/50 text-[#da684a] hover:bg-[#da684a]/10 rounded-full',
  };

  return (
    <button className={`${baseClasses} ${variantClasses[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;

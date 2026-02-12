import React from 'react';

interface BrutalistButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'success' | 'danger';
}

export const BrutalistButton: React.FC<BrutalistButtonProps> = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  ...props 
}) => {
  const baseStyles = "w-full py-4 px-6 border-4 border-black font-black text-xl uppercase tracking-tighter transition-all active:translate-x-1 active:translate-y-1 active:shadow-none hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]";
  
  const variants = {
    primary: "bg-[#FBFF00] hover:bg-[#E0E500] text-black", // Neon Yellow
    secondary: "bg-white text-black hover:bg-gray-100", // White
    accent: "bg-[#00F0FF] hover:bg-[#00D0DF] text-black", // Cyan
    success: "bg-[#00FF57] hover:bg-[#00DF47] text-black", // Green
    danger: "bg-[#FF0057] hover:bg-[#DF0047] text-white", // Pink/Red
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

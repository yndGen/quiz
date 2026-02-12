import React from 'react';

interface BrutalistCardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
}

export const BrutalistCard: React.FC<BrutalistCardProps> = ({ children, className = '', title }) => {
  return (
    <div className={`bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-6 ${className}`}>
      {title && (
        <div className="border-b-4 border-black pb-4 mb-6">
          <h2 className="text-2xl font-black uppercase tracking-tighter">{title}</h2>
        </div>
      )}
      {children}
    </div>
  );
};

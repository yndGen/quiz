import React from 'react';

interface ProgressBarProps {
  current: number;
  total: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ current, total }) => {
  const percentage = (current / total) * 100;
  
  return (
    <div className="w-full h-8 border-4 border-black bg-white relative mb-8">
      <div 
        className="h-full bg-[#00F0FF] border-r-4 border-black transition-all duration-300 ease-out"
        style={{ width: `${percentage}%` }}
      />
      <div className="absolute inset-0 flex items-center justify-center font-bold text-xs tracking-widest uppercase">
        Question {current} / {total}
      </div>
    </div>
  );
};

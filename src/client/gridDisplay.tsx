import React from 'react';

interface GridDisplayProps {
  children: React.ReactNode;
  isActive: boolean;
  className?: string;
}

export const GridDisplay: React.FC<GridDisplayProps> = ({ children, isActive, className }) => (
  <div
    className={`bg-[#ffff] grid grid-cols-3 grid-rows-3 gap-2 w-45 h-45 p-4 rounded-3xl mx-8 transition-colors duration-200 shadow-md ${isActive ? 'shadow-[#DF3B57] opacity-100' : 'shadow-transparent opacity-75'} ${className || ''}`}
  >
    {children}
  </div>
);

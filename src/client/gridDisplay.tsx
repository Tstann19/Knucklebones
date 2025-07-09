import React from 'react';

export const GridDisplay: React.FC<{ children: React.ReactNode; isActive: boolean; className?: string }> = ({ children, isActive, className }) => (
  <div
    className={`bg-[#ffff] grid grid-cols-3 grid-rows-3 gap-2 w-45 h-45 p-4 rounded-3xl mx-8 transition-colors duration-200 ring-4 ${isActive ? 'ring-[#1A85FF] opacity-100' : 'ring-transparent opacity-80'} ${className || ''}`}
  >
    {children}
  </div>
);

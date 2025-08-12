import React from 'react';

interface OverlayProps {
  children: React.ReactNode;
  className?: string;
}

export const Overlay: React.FC<OverlayProps> = ({ children, className = '' }) => (
  <div className={`absolute top-1/2 right-0 transform -translate-x-1/4 bg-[#400000]/85 items-center text-white p-4 rounded-lg shadow-lg text-center cursor-pointer ${className}`}>
    {children}
  </div>
);

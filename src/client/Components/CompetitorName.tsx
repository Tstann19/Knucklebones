import React from 'react';

interface CompetitorNameProps {
  children: React.ReactNode;
  className?: string;
}

export const CompetitorName: React.FC<CompetitorNameProps> = ({ children, className = '' }) => (
  <h2 className={`font-bold text-black mr-24 mt-2 ${className}`}>
    {children}
  </h2>
); 

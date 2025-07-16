import React from 'react';

interface TotalScoreProps {
  total: number;
  className?: string;
}

export const TotalScore: React.FC<TotalScoreProps> = ({ total, className = '' }) => (
  <span className={`text-black font-bold w-24 text-center ${className}`}>
    Total: {total}
  </span>
); 

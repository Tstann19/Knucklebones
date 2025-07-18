import React from 'react';

interface ScoreRowProps {
  scores: number[];
  className?: string;
}

export const ScoreRow: React.FC<ScoreRowProps> = ({ scores, className = '' }) => (
  <div className={`grid grid-cols-3 gap-1 w-fit ${className}`}>
    {scores.map((score, idx) => (
      <h2
        key={idx}
        className="text-black font-bold text-center w-12" // w-12 is 3rem (48px)
      >
        {score}
      </h2>
    ))}
  </div>
); 

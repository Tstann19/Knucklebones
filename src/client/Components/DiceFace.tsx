  
// Render dice face dots
import React from 'react';
import { DICE_PATTERN } from '../constants'; // Import the dice pattern lookup table

// Render dice face dots as a React component
export const DiceFace: React.FC<{ value: number }> = ({ value }) => {

  // Use the lookup table (value 1-6)
  const grid = DICE_PATTERN[value as keyof typeof DICE_PATTERN] ?? DICE_PATTERN[0];
  return (
    <div className="w-full h-full grid grid-cols-3 grid-rows-3 gap-0.5">
      {grid.map((row, rIdx) =>
        row.map((filled, cIdx) => (
          <span
            key={`${rIdx}-${cIdx}`}
            className={`w-[10px] h-[10px] inline-block rounded-full ${filled ? 'bg-black' : ''}`}
          ></span>
        ))
      )}
    </div>
  );
};

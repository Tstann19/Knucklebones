  
// Render dice face dots
import React from 'react';

// Render dice face dots as a React component
export const DiceFace: React.FC<{ value: number }> = ({ value }) => {
  // Lookup table for dice faces (1-6)
  const DICE_PATTERN = {
    1: [
      [false, false, false],
      [false, true, false],
      [false, false, false],
    ],
    2: [
      [true, false, false],
      [false, false, false],
      [false, false, true],
    ],
    3: [
      [true, false, false],
      [false, true, false],
      [false, false, true],
    ],
    4: [
      [true, false, true],
      [false, false, false],
      [true, false, true],
    ],
    5: [
      [true, false, true],
      [false, true, false],
      [true, false, true],
    ],
    6: [
      [true, false, true],
      [true, false, true],
      [true, false, true],
    ],
  } as const;

  // Use the lookup table (value 1-6)
  const grid = DICE_PATTERN[value as keyof typeof DICE_PATTERN] ?? [
    [false, false, false],
    [false, false, false],
    [false, false, false],
  ];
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

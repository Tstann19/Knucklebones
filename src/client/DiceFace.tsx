  
// Render dice face dots
import React from 'react';

// Render dice face dots as a React component
export const DiceFace: React.FC<{ value: number }> = ({ value }) => {
  // 3x3 grid, always defined
  const grid: [boolean[], boolean[], boolean[]] = [
    [false, false, false],
    [false, false, false],
    [false, false, false],
  ];
  if (value === 1) grid[1][1] = true;
  else if (value === 2) { grid[0][0] = true; grid[2][2] = true; }
  else if (value === 3) { grid[0][0] = true; grid[1][1] = true; grid[2][2] = true; }
  else if (value === 4) { grid[0][0] = true; grid[0][2] = true; grid[2][0] = true; grid[2][2] = true; }
  else if (value === 5) { grid[0][0] = true; grid[0][2] = true; grid[1][1] = true; grid[2][0] = true; grid[2][2] = true; }
  else if (value === 6) {
    grid[0][0] = true; grid[1][0] = true; grid[2][0] = true; // left column
    grid[0][2] = true; grid[1][2] = true; grid[2][2] = true; // right column
  }
  return (
    <div className="w-full h-full grid grid-cols-3 grid-rows-3 gap-0.5">
      {grid.map((row, rIdx) =>
        row.map((filled, cIdx) => (
          <span
            key={`${rIdx}-${cIdx}`}
            className={`w-[10px] h-[10px] rounded-full ${filled ? 'bg-black' : ''}`}
            style={{ display: 'inline-block' }}
          ></span>
        ))
      )}
    </div>
  );
};

import React, { useState } from 'react';
//import { Keyboard } from './Keyboard';
//import { LetterState, CheckResponse } from '../shared/types/game';
//import SuperSnoo from './assets/flyingSnoo.png';
import '../client/game.css';


export const Game: React.FC = () => {

  // Dice state: 6 is the starting face
  const [diceValue, setDiceValue] = useState(6);

  // Render dice face dots
  function renderDiceFace(value: number) {
    // 3x3 grid, always defined
    const grid: boolean[][] = [
      [false, false, false],
      [false, false, false],
      [false, false, false],
    ];
    if (value === 1) grid[1][1] = true;
    else if (value === 2) { grid[0]![0] = true; grid[2]![2] = true; }
    else if (value === 3) { grid[0]![0] = true; grid[1]![1] = true; grid[2]![2] = true; }
    else if (value === 4) { grid[0]![0] = true; grid[0]![2] = true; grid[2]![0] = true; grid[2]![2] = true; }
    else if (value === 5) { grid[0]![0] = true; grid[0]![2] = true; grid[1]![1] = true; grid[2]![0] = true; grid[2]![2] = true; }
    else if (value === 6) {
      grid[0]![0] = true; grid[1]![0] = true; grid[2]![0] = true; // left column
      grid[0]![2] = true; grid[1]![2] = true; grid[2]![2] = true; // right column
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
  }

  // Dice click handler
  function handleDiceClick() {
    const newValue = Math.floor(Math.random() * 6) + 1;
    setDiceValue(newValue);
  }

  return (
    <div
      className="flex flex-col items-center h-full"
      style={{ backgroundColor: '#DF928E', minHeight: '100vh' }}
    >
      {/* Opponent grid and label */}
      <h2 className="text-black font-bold">(OPP)</h2>
      <div className="flex items-center">
        <div
          className="grid grid-cols-3 grid-rows-3 gap-2 w-45 h-45 p-4 rounded-3xl mx-8"
          style={{ backgroundColor: '#ffff' }}
        >
          {[...Array(9)].map((_, i) => (
            <div
              key={i}
              className="bg-[#D9D9D9] rounded flex items-center justify-center"
            ></div>
          ))}
        </div>
        <span className="text-black font-bold">Total: 0</span>
      </div>
      {/* Opponent Score */}
      <div className="flex flex-row justify-between space-x-10">
        <h2 className="text-black font-bold">0</h2>
        <h2 className="text-black font-bold">0</h2>
        <h2 className="text-black font-bold">0</h2>
      </div>
      {/* Dice area */}
      <div className="border-6 border-[#1D201F] w-45 h-20 bg-[#D1DEDE] rounded-3xl shadow-md p-6 flex items-center justify-center my-4">
        {/* Dice with click handler and face */}
        <div
          id="dice"
          className="w-12 h-12 bg-[#EAD2AC] rounded-xl flex flex-col justify-between p-2 shadow-lg cursor-pointer"
          onClick={handleDiceClick}
        >
          {renderDiceFace(diceValue)}
        </div>
      </div>
      {/* Player Score */}
      <div className="flex flex-row justify-between space-x-10 mr-[8]">
        <h2 className="text-black font-bold">0</h2>
        <h2 className="text-black font-bold">0</h2>
        <h2 className="text-black font-bold">0</h2>
      </div>
      {/* Player grid and label */}
      <div className="flex items-center justify-center w-full">
        <div
          className="grid grid-cols-3 grid-rows-3 gap-2 w-45 h-45 p-4 rounded-3xl mx-8"
          style={{ backgroundColor: '#ffff' }}
        >
          {[...Array(9)].map((_, i) => (
            <div
              key={i}
              className="bg-[#D9D9D9] rounded flex items-center justify-center"
            ></div>
          ))}
        </div>
        <span className="text-black font-bold">Total: 0</span>
      </div>
      <h2 className="text-black font-bold">(YOU)</h2>
    </div>
  );
};

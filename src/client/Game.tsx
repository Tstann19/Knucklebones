import React, { useState } from 'react';
import { DiceFace } from './DiceFace';
import { DiceBox } from './DiceBox';
import { GRID_SIZE } from './constants';
//import { Keyboard } from './Keyboard';
//import { LetterState, CheckResponse } from '../shared/types/game';
//import SuperSnoo from './assets/flyingSnoo.png';
import '../client/game.css';

export const Game: React.FC = () => {

  // Dice state: 6 is the starting face
  const [diceValue, setDiceValue] = useState(6);

  // 3x3 grid state for opponent and player, each cell is null or a dice value
  const [opponentGrid, setOpponentGrid] = useState<(number | null)[][]>(
    Array.from({ length: GRID_SIZE }, () => Array(GRID_SIZE).fill(null))
  );
  const [playerGrid, setPlayerGrid] = useState<(number | null)[][]>(
    Array.from({ length: GRID_SIZE }, () => Array(GRID_SIZE).fill(null))
  );

  // Dice click handler
  function handleDiceClick() {
    const newValue = Math.floor(Math.random() * 6) + 1;
    setDiceValue(newValue);
  }

  // Helper to roll the die
  function rollDice() {
    return Math.floor(Math.random() * 6) + 1;
  }

  // Handle click on opponent grid column (bottom-up)
  function handleOpponentColClick(col: number) {
    let placed = false;
    setOpponentGrid((prev) => {
      const newGrid = prev.map((row) => [...row]);
      for (let row = 2; row >= 0; row--) {
        if (newGrid[row][col] == null) {
          newGrid[row][col] = diceValue;
          placed = true;
          break;
        }
      }
      return newGrid;
    });
    // Only roll if a die was placed
    setTimeout(() => { if (placed) setDiceValue(rollDice()); }, 0);
  }

  // Handle click on player grid column (top-down)
  function handlePlayerColClick(col: number) {
    let placed = false;
    setPlayerGrid((prev) => {
      const newGrid = prev.map((row) => [...row]);
      for (let row = 0; row <= 2; row++) {
        if (newGrid[row][col] == null) {
          newGrid[row][col] = diceValue;
          placed = true;
          break;
        }
      }
      return newGrid;
    });
    // Only roll if a die was placed
    setTimeout(() => { if (placed) setDiceValue(rollDice()); }, 0);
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
          {opponentGrid.flatMap((row, rIdx) =>
            row.map((cell, cIdx) => (
              <div
                key={`${rIdx}-${cIdx}`}
                className="bg-[#D9D9D9] rounded flex items-center justify-center cursor-pointer"
                onClick={() => handleOpponentColClick(cIdx)}
              >
                {cell && DiceBox(cell)}
              </div>
            ))
          )}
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
          {DiceFace(diceValue)}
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
          {playerGrid.flatMap((row, rIdx) =>
            row.map((cell, cIdx) => (
              <button
                key={`${rIdx}-${cIdx}`}
                className="bg-[#D9D9D9] rounded flex items-center justify-center cursor-pointer"
                onClick={() => handlePlayerColClick(cIdx)}
              >
                {cell && DiceBox(cell)}
              </button>
            ))
          )}
        </div>
        <span className="text-black font-bold">Total: 0</span>
      </div>
      <h2 className="text-black font-bold">(YOU)</h2>
    </div>
  );
};

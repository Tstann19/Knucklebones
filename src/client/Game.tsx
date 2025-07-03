import React, { useState } from 'react';
import { DiceFace } from './DiceFace';
import { GRID_SIZE } from './constants';
import { rollDice } from './rollDice.utils';
import { GridCell } from './GridCell';
import { getColumnHighlightGrid} from './columnHighlight.utils';
import { destroyInGrid } from './destroyDiceInColumn';
import type { DiceGrid } from './types';
import { getColumnScores } from './getScores';
import '../client/game.css';

export const Game: React.FC = () => {

  // Dice state: 6 is the starting face
  const [diceValue, setDiceValue] = useState(rollDice());

  // 3x3 grid state for opponent and player, each cell is null or a dice value
  const [opponentGrid, setOpponentGrid] = useState<DiceGrid>(
    Array.from({ length: GRID_SIZE }, () => Array.from({ length: GRID_SIZE }, () => null))
  );
  const [playerGrid, setPlayerGrid] = useState<DiceGrid>(
    Array.from({ length: GRID_SIZE }, () => Array.from({ length: GRID_SIZE }, () => null))
  );

  // Helper to reset the game
  function handlePlayAgain() {
    setOpponentGrid(Array.from({ length: GRID_SIZE }, () => Array.from({ length: GRID_SIZE }, () => null)));
    setPlayerGrid(Array.from({ length: GRID_SIZE }, () => Array.from({ length: GRID_SIZE }, () => null)));
    setDiceValue(rollDice());
  }

  // Unified dice roll function
  function rollAndSetDice() {
    return setDiceValue(rollDice());
  }
  
// Unified handler for both grids
function handleGridColClick(col: number, isOpponent: boolean) {
  const setGrid = isOpponent ? setOpponentGrid : setPlayerGrid;
  const setOppositeGrid = isOpponent ? setPlayerGrid : setOpponentGrid;
    // Place in opponent grid (top-down)
    setGrid((prevGrid) => {
      const newGrid = prevGrid.map((row) => [...row]);
      for (let row = 0; row < GRID_SIZE; row++) {
        if (newGrid[row][col] == null) {
          newGrid[row][col] = diceValue;
          // Destroy in player grid (top-down)
          setOppositeGrid((prevOppGrid) => destroyInGrid(prevOppGrid, col, diceValue));
          rollAndSetDice();
          break;
        }
      }
      return newGrid;
    });
}  
  function isGridFull(grid: DiceGrid) {
    return grid.every(row => row.every(cell => cell !== null));
  }
  const gameOver = isGridFull(playerGrid) || isGridFull(opponentGrid);
  // Helper to determine win/lose
  function getWinMessage() {
    const playerTotal = playerColScores.reduce((a: number, b: number) => a + b, 0);
    const opponentTotal = opponentColScores.reduce((a: number, b: number) => a + b, 0);
    return playerTotal > opponentTotal ? 'YOU WIN' : 'YOU LOSE';
  }

  const opponentGridToRender = opponentGrid.toReversed();
  // Compute highlight grids for both player and opponent
  const playerHighlight = getColumnHighlightGrid(playerGrid);
  const opponentHighlight = getColumnHighlightGrid(opponentGridToRender);

  // Compute column scores
  const playerColScores = getColumnScores(playerGrid);
  const opponentColScores = getColumnScores(opponentGrid);

  return (
    <div
      className="bg-[#DF928E] flex flex-col items-center h-full"
    > 
      {/* Show game over message if game is over */}
      {gameOver && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-auto z-50">
          <div className="bg-grey w-full flex justify-center">
            <div className="flex flex-col items-center justify-center w-full h-25 bg-[#D1DEDE] rounded-3xl shadow-md">
              <span className="mt-2 mx-6 text-4xl font-bold text-black select-none">{getWinMessage()}</span>
              <button
                className="my-2 px-6 py-2 bg-[#ffffff] text-black font-bold rounded-full shadow hover:bg-[#E5E5E5] transition"
                onClick={handlePlayAgain}
              >
                Play Again
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Opponent grid and label */}
      <h2 className="text-black font-bold">(OPP)</h2>
      <div className="flex items-center">
        <div
          className="grid grid-cols-3 grid-rows-3 gap-2 w-45 h-45 p-4 rounded-3xl mx-8"
          style={{ backgroundColor: '#ffff' }}
        >
          {opponentGridToRender.flatMap((row, rIdx) =>
            row.map((cell, cIdx) => (
              <GridCell
                key={`${rIdx}-${cIdx}`}
                cell={cell}
                onClick={() => handleGridColClick(cIdx, true)}
                highlight={opponentHighlight[rIdx]?.[cIdx]}
              />
            ))
          )}
        </div>
        <span className="text-black font-bold">Total: {opponentColScores.reduce((a, b) => a + b, 0)}</span>
      </div>
      {/* Opponent Score */}
      <div className="flex flex-row justify-between space-x-10">
        {opponentColScores.map((score, idx) => (
          <h2 key={idx} className="text-black font-bold">{score}</h2>
        ))}
      </div>
      {/* Dice area */}
      <div className="border-6 border-[#1D201F] w-45 h-20 bg-[#D1DEDE] rounded-3xl shadow-md p-6 flex items-center justify-center my-4">
        {/* Dice with click handler and face */}
        <button
          id="dice"
          className="w-12 h-12 bg-[#EAD2AC] rounded-xl flex flex-col justify-between p-2 shadow-lg cursor-pointer"
          onClick={rollAndSetDice}
        >
          <DiceFace value={diceValue} />
        </button>
      </div>
      {/* Player Score */}
      <div className="flex flex-row justify-between space-x-10 mr-[8]">
        {playerColScores.map((score, idx) => (
          <h2 key={idx} className="text-black font-bold">{score}</h2>
        ))}
      </div>
      {/* Player grid and label */}
      <div className="flex items-center justify-center w-full">
        <div
          className="grid grid-cols-3 grid-rows-3 gap-2 w-45 h-45 p-4 rounded-3xl mx-8"
          style={{ backgroundColor: '#ffff' }}
        >
          {playerGrid.flatMap((row, rIdx) =>
            row.map((cell, cIdx) => (
              <GridCell
                key={`${rIdx}-${cIdx}`}
                cell={cell}
                onClick={() => handleGridColClick(cIdx, false)}
                highlight={playerHighlight[rIdx]?.[cIdx]}
              />
            ))
          )}
        </div>
        <span className="text-black font-bold">Total: {playerColScores.reduce((a, b) => a + b, 0)}</span>
      </div>
      <h2 className="text-black font-bold">(YOU)</h2>
    </div>
  );
};

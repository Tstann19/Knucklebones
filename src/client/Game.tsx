import React, { useState } from 'react';
import { DiceFace } from './DiceFace';
import { GRID_SIZE } from './constants';
import { rollDice } from './rollDice.utils';
import { GridCell } from './GridCell';
import { getColumnHighlightGrid } from './columnHighlight.utils';
import { destroyInGrid } from './destroyDiceInColumn';
import '../client/game.css';

export const Game: React.FC = () => {

  // Dice state: 6 is the starting face
  const [diceValue, setDiceValue] = useState(rollDice());

  // 3x3 grid state for opponent and player, each cell is null or a dice value
  const [opponentGrid, setOpponentGrid] = useState<(number | null)[][]>(
    Array.from({ length: GRID_SIZE }, () => Array.from({ length: GRID_SIZE }, () => null))
  );
  const [playerGrid, setPlayerGrid] = useState<(number | null)[][]>(
    Array.from({ length: GRID_SIZE }, () => Array.from({ length: GRID_SIZE }, () => null))
  );

  // Unified dice roll function
  function rollAndSetDice() {
    return setDiceValue(rollDice());
  }
  
// Unified handler for both grids
function handleGridColClick(col: number, isOpponent: boolean) {
  if (isOpponent) {
    // Place in opponent grid (top-down)
    setOpponentGrid((prevOppGrid) => {
      const newOppGrid = prevOppGrid.map((row) => [...row]);
      for (let row = 0; row < GRID_SIZE; row++) {
        if (newOppGrid[row][col] == null) {
          newOppGrid[row][col] = diceValue;
          // Destroy in player grid (top-down)
          setPlayerGrid((prevPlayerGrid) => destroyInGrid(prevPlayerGrid, col, diceValue));
          rollAndSetDice();
          break;
        }
      }
      return newOppGrid;
    });
  } else {
    // Place in player grid (top-down)
    setPlayerGrid((prevPlayerGrid) => {
      const newPlayerGrid = prevPlayerGrid.map((row) => [...row]);
      for (let row = 0; row < GRID_SIZE; row++) {
        if (newPlayerGrid[row][col] == null) {
          newPlayerGrid[row][col] = diceValue;
          // Destroy in opponent grid (top-down)
          setOpponentGrid((prevOppGrid) => destroyInGrid(prevOppGrid, col, diceValue));
          rollAndSetDice();
          break;
        }
      }
      return newPlayerGrid;
    });
  }
}

  // Calculate column scores based on the described point system
  function getColumnScores(grid: (number | null)[][]): number[] {
    const scores: number[] = [];
    for (let col = 0; col < GRID_SIZE; col++) {
      // Count dice faces in this column
      const faceMap: Record<number, number[]> = {};
      for (let row = 0; row < GRID_SIZE; row++) {
        const val = grid[row]?.[col];
        if (typeof val === 'number') {
          if (!faceMap[val]) faceMap[val] = [];
          faceMap[val].push(row);
        }
      }
      // For each face, if it appears 2+ times, sum and multiply
      let colScore = 0;
      Object.entries(faceMap).forEach(([faceStr, rows]) => {
        const face = Number(faceStr);
        if (rows.length >= 2) {
          const sum = face * rows.length;
          colScore += sum * rows.length;
        } else if (rows.length === 1) {
          colScore += face;
        }
      });
      scores.push(colScore);
    }
    return scores;
  }

  // Compute highlight grids for both player and opponent
  const playerHighlight = getColumnHighlightGrid(playerGrid);
  const opponentHighlight = getColumnHighlightGrid(opponentGrid);
  // Compute column scores
  const playerColScores = getColumnScores(playerGrid);
  const opponentColScores = getColumnScores(opponentGrid);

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

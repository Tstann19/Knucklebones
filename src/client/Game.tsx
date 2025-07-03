import { GameOverScreen } from './gameOver';
import React, { useState } from 'react';
import { DiceFace } from './DiceFace';
import { GRID_SIZE, getNullBoard } from './constants';
import { rollDice } from './rollDice.utils';
import { GridCell } from './GridCell';
import { getColumnHighlightGrid} from './columnHighlight.utils';
import { destroyInGrid } from './destroyDiceInColumn';
import type { DiceGrid } from './types';
import { getColumnScores } from './getScores';
import { isGridFull } from './gridFunctions.utils';
import '../client/game.css';

export const Game: React.FC = () => {

  // Dice state: 6 is the starting face
  const [diceValue, setDiceValue] = useState(rollDice());

  // 3x3 grid state for opponent and player, each cell is null or a dice value
  const [opponentGrid, setOpponentGrid] = useState<DiceGrid>(getNullBoard());
  const [playerGrid, setPlayerGrid] = useState<DiceGrid>(getNullBoard());

  // Helper to reset the game
  function handlePlayAgain() {
    setOpponentGrid(getNullBoard());
    setPlayerGrid(getNullBoard());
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

  const gameOver = isGridFull(playerGrid) || isGridFull(opponentGrid);
  const opponentGridToRender = opponentGrid.toReversed();
  // Compute highlight grids for both player and opponent
  const playerHighlight = getColumnHighlightGrid(playerGrid);
  const opponentHighlight = getColumnHighlightGrid(opponentGridToRender);

  // Compute column scores
  const playerColScores = getColumnScores(playerGrid);
  const opponentColScores = getColumnScores(opponentGrid);

  const playerTotal = playerColScores.reduce((a: number, b: number) => a + b, 0);
  const opponentTotal = opponentColScores.reduce((a: number, b: number) => a + b, 0);

  return (
    <div
      className="bg-[#DF928E] flex flex-col items-center h-full"
    > 
      {/* Show game over message if game is over */}
      {gameOver && (
        <GameOverScreen
          playerTotal={playerTotal}
          opponentTotal={opponentTotal}
          onPlayAgain={handlePlayAgain}
        />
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
        <span className="text-black font-bold">Total: {opponentTotal}</span>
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
          <span className="text-black font-bold">Total: {playerTotal}</span>
      </div>
      <h2 className="text-black font-bold">(YOU)</h2>
    </div>
  );
};

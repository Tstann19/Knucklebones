import { GameOverScreen } from './gameOver';
import React, { useState, useEffect } from 'react';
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
import { GridDisplay } from './gridDisplay';

// Represents the game states
enum GameState {
  PlayerTurn = 'PLAYER_TURN',
  OpponentTurn = 'OPPONENT_TURN',
  GameOver = 'GAME_OVER',
}

export const Game: React.FC = () => {

  // Dice state: 6 is the starting face
  const [diceValue, setDiceValue] = useState(rollDice());

  // 3x3 grid state for opponent and player, each cell is null or a dice value
  const [opponentGrid, setOpponentGrid] = useState<DiceGrid>(getNullBoard());
  const [playerGrid, setPlayerGrid] = useState<DiceGrid>(getNullBoard());

  // Track the current game state (whose turn)
  const [gameState, setGameState] = useState<GameState>(GameState.PlayerTurn);

  // Helper to reset the game
  function handlePlayAgain() {
    setOpponentGrid(getNullBoard());
    setPlayerGrid(getNullBoard());
    setDiceValue(rollDice());
    setGameState(GameState.PlayerTurn);
  }

  // Unified dice roll function
  function rollAndSetDice() {
    return setDiceValue(rollDice());
  }
  
  // Advance to next turn or end game
  function nextTurn(newGrid: DiceGrid, _isOpponent: boolean) {
    // Check if the just-updated grid is full
    if (isGridFull(newGrid)) {
      setGameState(GameState.GameOver);
      return;
    }
    // Otherwise, reroll dice and switch turn
    rollAndSetDice();
    setGameState((prev) => prev === GameState.PlayerTurn ? GameState.OpponentTurn : GameState.PlayerTurn);
  }

  // Unified handler for both grids, enforcing turn order
  function handleGridColClick(col: number, isOpponent: boolean) {
    // Only allow action on the correct board for the current turn
    if (gameState === GameState.PlayerTurn && isOpponent) return;
    if (gameState === GameState.OpponentTurn && !isOpponent) return;

    const setGrid = isOpponent ? setOpponentGrid : setPlayerGrid;
    const setOppositeGrid = isOpponent ? setPlayerGrid : setOpponentGrid;

    setGrid((prevGrid) => {
      const newGrid = prevGrid.map((row) => [...row]);
      for (let row = 0; row < GRID_SIZE; row++) {
        if (newGrid[row]?.[col] == null) {
          newGrid[row][col] = diceValue;
          // Destroy in the opposite grid (top-down)
          setOppositeGrid((prevOppGrid) => destroyInGrid(prevOppGrid, col, diceValue));
          // Use nextTurn to handle turn logic and game over
          nextTurn(newGrid, isOpponent);
          break;
        }
      }
      return newGrid;
    });
  }  

  // Render opponent grid in reverse order (down-up)
  const opponentGridToRender = opponentGrid.toReversed();

  // Compute highlight grids for both player and opponent
  const playerHighlight = getColumnHighlightGrid(playerGrid);
  const opponentHighlight = getColumnHighlightGrid(opponentGridToRender);

  // Set and Compute column scores
  const playerColScores = getColumnScores(playerGrid);
  const opponentColScores = getColumnScores(opponentGrid);

  const playerTotal = playerColScores.reduce((a: number, b: number) => a + b, 0);
  const opponentTotal = opponentColScores.reduce((a: number, b: number) => a + b, 0);

  // If game is over, freeze turn state for highlight
  const showPlayerTurn = gameState === GameState.PlayerTurn;
  const showOpponentTurn = gameState === GameState.OpponentTurn;

  // Bot logic for opponent: improved - prioritize matching own dice, then destroying player dice, else random
  function opponentBotMove() {
    const availableCols: number[] = [];
    for (let col = 0; col < GRID_SIZE; col++) {
      if (opponentGrid.some(row => row[col] == null)) {
        availableCols.push(col);
      }
    }
    if (availableCols.length === 0) return;

    // 1. Try to match dice in its own board for points
    let bestCol: number | undefined;
    for (const col of availableCols) {
      const emptyRow = opponentGrid.findIndex(row => row[col] == null);
      if (emptyRow !== -1) {
        const colVals = opponentGrid.map(row => row[col]).filter(v => v !== null);
        if (colVals.includes(diceValue)) {
          bestCol = col;
          break;
        }
      }
    }
    // 2. If not, try to destroy player dice (if player has diceValue in any col)
    if (bestCol === undefined) {
      for (const col of availableCols) {
        const playerColVals = playerGrid.map(row => row[col]);
        if (playerColVals.includes(diceValue)) {
          bestCol = col;
          break;
        }
      }
    }
    // 3. Otherwise, pick a random available column
    if (bestCol === undefined) {
      bestCol = availableCols[Math.floor(Math.random() * availableCols.length)];
    }
    if (bestCol !== undefined) {
      handleGridColClick(bestCol, true);
    }
  }

  // Bot logic for player: mirrors opponent bot logic, but for playerGrid
  // function playerBotMove() {
  //   const availableCols: number[] = [];
  //   for (let col = 0; col < GRID_SIZE; col++) {
  //     if (playerGrid.some(row => row[col] == null)) {
  //       availableCols.push(col);
  //     }
  //   }
  //   if (availableCols.length === 0) return;

  //   // 1. Try to destroy opponent dice (if opponent has diceValue in any col)
  //   let bestCol: number | undefined;
  //   for (const col of availableCols) {
  //     const opponentColVals = opponentGrid.map(row => row[col]);
  //     if (opponentColVals.includes(diceValue)) {
  //       bestCol = col;
  //       break;
  //     }
  //   }
  //   // 2. If not, try to match dice in its own board for points
  //   if (bestCol === undefined) {
  //     for (const col of availableCols) {
  //       const emptyRow = playerGrid.findIndex(row => row[col] == null);
  //       if (emptyRow !== -1) {
  //         const colVals = playerGrid.map(row => row[col]).filter(v => v !== null);
  //         if (colVals.includes(diceValue)) {
  //           bestCol = col;
  //           break;
  //         }
  //       }
  //     }
  //   }
  //   // 3. Otherwise, pick a random available column
  //   if (bestCol === undefined) {
  //     bestCol = availableCols[Math.floor(Math.random() * availableCols.length)];
  //   }
  //   if (bestCol !== undefined) {
  //     handleGridColClick(bestCol, false);
  //   }
  // }

  // useEffect to trigger bot move when it's the opponent's turn
  useEffect(() => {
    if (gameState === GameState.OpponentTurn) {
      const timeout = setTimeout(() => {
        opponentBotMove();
      }, 800); // 800ms delay for realism
      return () => clearTimeout(timeout);
    }
    // if (gameState === GameState.PlayerTurn) {
    //   const timeout = setTimeout(() => {
    //     playerBotMove();
    //   }, 800); // 800ms delay for realism
    //   return () => clearTimeout(timeout);
    // }
  }, [gameState, opponentGrid]);

  return (
    <div
      className="bg-[#DF928E] flex flex-col items-center h-full"
    > 
      {/* Show game over message if game is over */}
      {gameState === GameState.GameOver && (
        <GameOverScreen
          playerTotal={playerTotal}
          opponentTotal={opponentTotal}
          onPlayAgain={handlePlayAgain}
        />
      )}
      {/* Opponent grid and label */}
      <h2 className="font-bold text-black">
        (OPP)
      </h2>
      <div className="flex items-center">
        <GridDisplay isActive={showOpponentTurn}>
          {opponentGridToRender.flatMap((row, rIdx) =>
            row.map((cell, cIdx) => (
              <GridCell
                key={`${rIdx}-${cIdx}`}
                cell={cell}
                onClick={() => {}}
                disabled={true}
                highlight={opponentHighlight[rIdx]?.[cIdx]}
              />
            ))
          )}
        </GridDisplay>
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
        <GridDisplay isActive={showPlayerTurn}>
          {playerGrid.flatMap((row, rIdx) =>
            row.map((cell, cIdx) => (
              <GridCell
                key={`${rIdx}-${cIdx}`}
                cell={cell}
                onClick={() => handleGridColClick(cIdx, false)}
                disabled={gameState !== GameState.PlayerTurn}
                highlight={playerHighlight[rIdx]?.[cIdx]}
              />
            ))
          )}
        </GridDisplay>
        <span className="text-black font-bold">Total: {playerTotal}</span>
      </div>
      {/* Player label with conditional color based on turn */}
      <h2 className="font-bold text-black">
        (YOU)
      </h2>
    </div>
  );
};

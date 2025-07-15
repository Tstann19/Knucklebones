import { GameOverScreen } from './gameOver';
import React, { useState, useEffect } from 'react';
import { DiceFace } from './Components/DiceFace';
import { GRID_SIZE, getNullBoard } from './constants';
import { rollDice } from './rollDice.utils';
import { GridCell } from './Components/GridCell';
import { getColumnHighlightGrid} from './columnHighlight.utils';
import { destroyInGrid } from './destroyDiceInColumn';
import type { DiceGrid } from './types';
import { getColumnScores } from './getScores';
import { isGridFull } from './gridFunctions.utils';
import '../client/game.css';
import { GridDisplay } from './gridDisplay';
import { botMove } from './botMove';
import { StartScreen } from './Components/StartScreen';

// Represents the game states
enum GameState {
  PlayerTurn = 'PLAYER_TURN',
  OpponentTurn = 'OPPONENT_TURN',
  GameOver = 'GAME_OVER',
}

export const Game: React.FC = () => {

  // Add state for showing the start screen
  const [showStartScreen, setShowStartScreen] = React.useState(true);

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
    setShowStartScreen(true); // Show start screen again on replay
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

  // useEffect for only an opponent bot
  useEffect(() => {
    if (gameState === GameState.OpponentTurn) {
      const timeout = setTimeout(() => {
        const col = botMove(opponentGrid, playerGrid, diceValue);
        if (col !== undefined) {
          handleGridColClick(col, true);
        }
      }, 1000); // 800ms delay for realism
      return () => clearTimeout(timeout);
    }

  }, [gameState, opponentGrid]);

  // useEffect for both bots
  // useEffect(() => {
  //   if (gameState === GameState.OpponentTurn || gameState === GameState.PlayerTurn) {
  //     const timeout = setTimeout(() => {
  //       // Determine which grid is the bot's and which is the opponent's
  //       const isOpponent = gameState === GameState.OpponentTurn;
  //       const botOwnGrid = isOpponent ? opponentGrid : playerGrid;
  //       const botOppGrid = isOpponent ? playerGrid : opponentGrid;
  //       const col = botMove(botOwnGrid, botOppGrid, diceValue);
  //       if (col !== undefined) {
  //         handleGridColClick(col, isOpponent);
  //       }
  //     }, 800); // 800ms delay for realism
  //     return () => clearTimeout(timeout);
  //   }
  // }, [gameState, opponentGrid, playerGrid]);

  // Render start screen if not started
  if (showStartScreen) {
    return (
      <StartScreen
        onPlay={() => setShowStartScreen(false)}
        onTutorial={() => {}}
      />
    );
  }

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
      <h2 className="font-bold text-black mr-24 mt-2">
        OPP
      </h2>
      <div className="flex items-center">
        <GridDisplay isActive={showOpponentTurn}>
          {opponentGridToRender.flatMap((row, rIdx) =>
            row.map((cell, cIdx) => (
              <GridCell
                key={`${rIdx}-${cIdx}`}
                cell={cell}
                onClick={() => {}}
                disabled
                highlight={opponentHighlight[rIdx]?.[cIdx]}
              />
            ))
          )}
        </GridDisplay>
        <span className="text-black font-bold w-24 text-center">Total: {opponentTotal}</span>
      </div>
      {/* Opponent Score */}
      <div className="grid grid-cols-3 gap-1 w-fit mb-1 mr-24">
        {opponentColScores.map((score, idx) => (
          <h2
            key={idx}
            className="text-black font-bold text-center w-12" // w-12 is 3rem (48px)
          >
            {score}
          </h2>
        ))}
      </div>
      {/* Dice area */}
      <div className="border-6 border-[#1D201F] w-45 h-20 bg-[#D1DEDE] rounded-3xl shadow-md p-6 flex items-center justify-center my-2 mr-24">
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
      <div className="grid grid-cols-3 gap-1 w-fit mt-1 mr-24">
        {playerColScores.map((score, idx) => (
          <h2 key={idx} className="text-black font-bold text-center w-12">
            {score}
          </h2>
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
        <span className="text-black font-bold w-24 text-center">Total: {playerTotal}</span>
      </div>
      {/* Player label with conditional color based on turn */}
      <h2 className="font-bold text-black mr-24 mt-1">
        YOU
      </h2>
    </div>
  );
};

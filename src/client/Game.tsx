import { GameOverScreen } from './gameOver';
import React, { useState, useEffect } from 'react';
import { DiceFace } from './Components/DiceFace';
import { GRID_SIZE, getNullBoard } from './constants';
import { rollDice } from './rollDice.utils';
import { GridCell } from './Components/GridCell';
import { getColumnHighlightGrid} from './columnHighlight.utils';
import { destroyInGrid } from './destroyDiceInColumn';
import type { DiceGrid, Difficulty } from './types';
import { getColumnScores } from './getScores';
import { isGridFull } from './gridFunctions.utils';
import '../client/game.css';
import { GridDisplay } from './gridDisplay';
import { botMove } from './botMove';
import { ScoreRow } from './Components/ScoreRow';
import { CompetitorName } from './Components/CompetitorName';
import { TotalScore } from './Components/TotalScore';
import { Tutorial } from './Components/Tutorial';

// Represents the game states
enum GameState {
  PlayerTurn = 'PLAYER_TURN',
  OpponentTurn = 'OPPONENT_TURN',
  GameOver = 'GAME_OVER',
}

export const Game: React.FC = () => {
  // Tell devvit that the game has been mounted and can receive messages.
  window.parent.postMessage(
    {
      type: 'GAME_INIT',
      data: {},
    },
    '*'
  );

  // It listens for messages from Devvit and updates the difficulty state accordingly.
  window.addEventListener('message', (event: MessageEvent) => {
    console.log('Received message:', event.data);
    if (event.data.type === 'devvit-message') {
      console.log("GD message:", event.data.data.message);
      const diff = event.data.data.message;
      if (diff.type === 'GAME_DIFFICULTY') {
        setDifficulty(diff.data.difficulty);
        console.log('Game difficulty set to:', diff.data.difficulty);
      } else if (diff.type === 'SHOW_TUTORIAL') {
        setShowTutorial(diff.data.showTutorial);
        console.log('Show tutorial:', diff.data.showTutorial);
      }
    }
  });
  // State for game difficulty
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');

  // State for showing tutorial
  const [showTutorial, setShowTutorial] = useState(false);
  const [tutorialStep, setTutorialStep] = useState(0);

  // Dice state: 6 is the starting face
  const [diceValue, setDiceValue] = useState(rollDice());

  // 3x3 grid state for opponent and player, each cell is null or a dice value
  const [opponentGrid, setOpponentGrid] = useState<DiceGrid>(getNullBoard());
  const [playerGrid, setPlayerGrid] = useState<DiceGrid>(getNullBoard());

  // Track the current game state (randomly decide who starts)
  const [gameState, setGameState] = useState<GameState>(() =>
    Math.random() < 0.5 ? GameState.PlayerTurn : GameState.OpponentTurn
  );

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

   // Helper to determine result
  function getResult(playerTotal: number, opponentTotal: number): 'win' | 'lose' | 'tie' {
    if (playerTotal > opponentTotal) return 'win';
    if (playerTotal < opponentTotal) return 'lose';
    return 'tie';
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

  // Dice rolling animation state
  const [isRolling, setIsRolling] = useState(false);
  const [rollingFace, setRollingFace] = useState<number>(1);
  const rollingInterval = React.useRef<NodeJS.Timeout | null>(null);

  // Dice roll animation: cycles through random faces, ends on final face
  function animateDiceRoll(finalValue: number, duration = 700, interval = 50, onFinish?: () => void) {
    setIsRolling(true);
    rollingInterval.current = setInterval(() => {
      setRollingFace(Math.ceil(Math.random() * 6));
    }, interval);
    setTimeout(() => {
      if (rollingInterval.current) clearInterval(rollingInterval.current);
      setRollingFace(finalValue);
      setDiceValue(finalValue);
      setIsRolling(false);
      if (onFinish) onFinish();
    }, duration);
  }
  // Automatically roll dice at start of each turn
  useEffect(() => {
    if ((gameState === GameState.PlayerTurn || gameState === GameState.OpponentTurn) && !isRolling) {
      const final = rollDice();
      animateDiceRoll(final);
    }
  }, [gameState]);

  // useEffect for only an opponent bot
  useEffect(() => {
    if (gameState === GameState.OpponentTurn && !isRolling) {
      const timeout = setTimeout(() => {
        const col = botMove(opponentGrid, playerGrid, rollingFace, difficulty);
        if (col !== undefined) {
          handleGridColClick(col, true);
        }
      }, 1000);
      return () => clearTimeout(timeout);
    }
  }, [gameState, opponentGrid, difficulty, isRolling, rollingFace]);

  // In your GameOver logic, after game ends:
  useEffect(() => {
    if (gameState === GameState.GameOver) {
      const result = getResult(playerTotal, opponentTotal);
      const time = new Date().toLocaleString('en-US', {
        timeZone: 'America/Chicago', // CST
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      });
      console.log('Game Over:', { difficulty, playerTotal, opponentTotal, result, time });
      window.parent.postMessage({
        type: 'GAME_OVER_DATA',
        data: {
          difficulty,
          playerTotal,
          opponentTotal,
          result,
          time,
        },
      }, '*');
    }
  }, [gameState, playerTotal, opponentTotal, difficulty]);

  // useEffect for both bots
  // useEffect(() => {
  //   if (gameState === GameState.OpponentTurn || gameState === GameState.PlayerTurn) {
  //     const timeout = setTimeout(() => {
  //       // Determine which grid is the bot's and which is the opponent's
  //       const isOpponent = gameState === GameState.OpponentTurn;
  //       const botOwnGrid = isOpponent ? opponentGrid : playerGrid;
  //       const botOppGrid = isOpponent ? playerGrid : opponentGrid;
  //       const col = botMove(botOwnGrid, botOppGrid, diceValue, difficulty);
  //       if (col !== undefined) {
  //         handleGridColClick(col, isOpponent);
  //       }
  //     }, 800); // 800ms delay for realism
  //     return () => clearTimeout(timeout);
  //   }
  // }, [gameState, opponentGrid, playerGrid]);
  
  return (
    <div className="bg-[#DF928E] flex flex-col justify-center items-center h-full"> 
      {/* Show tutorial if enabled */}
      {showTutorial && (
        <Tutorial
          show={showTutorial}
          step={tutorialStep}
          onNext={() => setTutorialStep((s) => Math.min(s + 1, 3))}
          onClose={() => {
            setShowTutorial(false);
            setTutorialStep(0);
            window.parent.postMessage({ type: 'TUTORIAL_FINISH' }, '*');
          }}
        />
      )}
      {/* Show game over message if game is over */}
      {gameState === GameState.GameOver && (
        <GameOverScreen
          playerTotal={playerTotal}
          opponentTotal={opponentTotal}
          onPlayAgain={handlePlayAgain}
        />
      )}
      {/* Opponent grid and label */}
      <CompetitorName>OPP</CompetitorName>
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
        <TotalScore total={opponentTotal} />
      </div>
      {/* Opponent Score */}
      <ScoreRow scores={opponentColScores} className="mb-1 mr-24" />
      {/* Dice area */}
      <div className="border-6 border-[#1D201F] w-45 h-20 bg-[#D1DEDE] rounded-3xl shadow-md p-6 flex items-center justify-center my-2 mr-24">
        {/* Dice face with rolling and shake animation */}
        <div
          id="dice"
          className={`w-12 h-12 bg-[#EAD2AC] rounded-xl flex flex-col justify-between p-2 shadow-lg text-center text-3xl items-center justify-center${isRolling ? ' shake' : ''}`}
        >
          <DiceFace value={isRolling ? rollingFace : diceValue} />
        </div>
      </div>
      {/* Player Score */}
      <ScoreRow scores={playerColScores} className="mt-1 mr-24" />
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
        <TotalScore total={playerTotal} />
      </div>
      {/* Player label with conditional color based on turn */}
      <CompetitorName>YOU</CompetitorName>
    </div>
  );
};

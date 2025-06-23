import React, { useState, useEffect, useCallback } from 'react';
//import { Keyboard } from './Keyboard';
import { LetterState, CheckResponse } from '../shared/types/game';
//import SuperSnoo from './assets/flyingSnoo.png';
import '../client/game.css';

const WORD_LENGTH = 5;
const MAX_GUESSES = 6;

interface Tile {
  letter: string;
  state: LetterState;
}

const icons: Record<LetterState, string | null> = {
  correct: '🟩',
  present: '🟨',
  absent: '⬜',
  initial: null,
};

const genResultGrid = (currentBoard: Tile[][], lastRowIndex: number): string => {
  return currentBoard
    .slice(0, lastRowIndex + 1)
    .map((row) => row.map((tile) => icons[tile.state] || ' ').join(''))
    .join('\n');
};

export const Game: React.FC = () => {
  const [board, setBoard] = useState<Tile[][]>(
    Array.from({ length: MAX_GUESSES }, () =>
      Array.from({ length: WORD_LENGTH }, () => ({
        letter: '',
        state: 'initial' as LetterState,
      }))
    )
  );
  const [currentRowIndex, setCurrentRowIndex] = useState(0);
  const [currentColIndex, setCurrentColIndex] = useState(0);
  const [letterStates, setLetterStates] = useState<Record<string, LetterState>>({});
  const [message, setMessage] = useState('');
  const [shakeRowIndex, setShakeRowIndex] = useState(-1);
  const [success, setSuccess] = useState(false);
  const [allowInput, setAllowInput] = useState(true);
  const [grid, setGrid] = useState('');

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

  const showMessage = useCallback((msg: string, time = 2000) => {
    setMessage(msg);
    if (time > 0) {
      setTimeout(() => {
        setMessage('');
      }, time);
    }
  }, []);

  const shake = useCallback(() => {
    setShakeRowIndex(currentRowIndex);
    setTimeout(() => {
      setShakeRowIndex(-1);
    }, 1000);
  }, [currentRowIndex]);

  const onKey = useCallback(
    async (key: string) => {
      if (!allowInput || success) return;

      const currentBoardRow = board[currentRowIndex];
      if (!currentBoardRow) return; // Should not happen

      if (/^[a-zA-Z]$/.test(key) && key.length === 1) {
        if (currentColIndex < WORD_LENGTH) {
          const newBoard = board.map((row) => [...row]); // Create a deep copy
          const tileToUpdate = newBoard[currentRowIndex]?.[currentColIndex];
          if (tileToUpdate) {
            tileToUpdate.letter = key.toLowerCase();
            tileToUpdate.state = 'initial';
            setBoard(newBoard);
            setCurrentColIndex(currentColIndex + 1);
          }
        }
      } else if (key === 'Backspace') {
        if (currentColIndex > 0) {
          const newBoard = board.map((row) => [...row]);
          const tileToUpdate = newBoard[currentRowIndex]?.[currentColIndex - 1];
          if (tileToUpdate) {
            tileToUpdate.letter = '';
            tileToUpdate.state = 'initial';
            setBoard(newBoard);
            setCurrentColIndex(currentColIndex - 1);
          }
        }
      } else if (key === 'Enter') {
        if (currentColIndex === WORD_LENGTH) {
          const guess = currentBoardRow.map((tile) => tile.letter).join('');

          setAllowInput(false);
          try {
            const response = await fetch('/api/check', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({ guess }),
            });
            const result = (await response.json()) as CheckResponse;

            if (result.status === 'error') {
              showMessage(result.message || 'Error checking word');
              setAllowInput(true);
              return;
            }

            // status is 'success' from here
            if (result.exists === false) {
              shake();
              showMessage('Not in word list');
              setAllowInput(true);
              return;
            }

            const newBoard = board.map((row) => [...row]);
            const newLetterStates = { ...letterStates };
            const serverCheckedRow = newBoard[currentRowIndex];

            if (serverCheckedRow) {
              result.correct.forEach((letterResult, i) => {
                const tile = serverCheckedRow[i];
                if (tile) {
                  tile.state = letterResult;
                  if (tile.letter) {
                    const letterKey = tile.letter;
                    const currentKeyState = newLetterStates[letterKey];

                    if (letterResult === 'correct') {
                      newLetterStates[letterKey] = 'correct';
                    } else if (letterResult === 'present' && currentKeyState !== 'correct') {
                      newLetterStates[letterKey] = 'present';
                    } else if (
                      letterResult === 'absent' &&
                      currentKeyState !== 'correct' &&
                      currentKeyState !== 'present'
                    ) {
                      newLetterStates[letterKey] = 'absent';
                    } else if (!currentKeyState) {
                      // If no state yet, assign current result
                      newLetterStates[letterKey] = letterResult;
                    }
                  }
                }
              });
              setBoard(newBoard);
              setLetterStates(newLetterStates);
            }

            if (result.solved) {
              setSuccess(true);
              setTimeout(() => {
                if (
                  newBoard &&
                  typeof currentRowIndex === 'number' &&
                  currentRowIndex < newBoard.length
                ) {
                  setGrid(genResultGrid(newBoard, currentRowIndex));
                }
                showMessage(
                  ['Genius', 'Magnificent', 'Impressive', 'Splendid', 'Great', 'Phew'][
                    currentRowIndex
                  ] || 'Well Done!',
                  -1
                );
              }, 1600);
            } else if (currentRowIndex < MAX_GUESSES - 1) {
              setCurrentRowIndex(currentRowIndex + 1);
              setCurrentColIndex(0);
              setTimeout(() => setAllowInput(true), 1600);
            } else {
              showMessage(`Game Over! The word was: TODO - get word from server`, -1); // Placeholder for actual word
              setTimeout(() => setAllowInput(false), 1600);
            }
          } catch (error) {
            console.error('Error checking word:', error);
            showMessage('Network error, please try again.');
            setAllowInput(true);
          }
        } else {
          shake();
          showMessage('Not enough letters');
        }
      }
    },
    [allowInput, success, currentColIndex, board, currentRowIndex, letterStates, shake, showMessage]
  );

  useEffect(() => {
    const handleKeyup = (e: KeyboardEvent) => {
      void onKey(e.key); // Using void as onKey is async but we don't need to await its result here
    };
    window.addEventListener('keyup', handleKeyup);
    return () => {
      window.removeEventListener('keyup', handleKeyup);
    };
  }, [onKey]);

  useEffect(() => {
    const onResize = () => {
      document.body.style.setProperty('--vh', `${window.innerHeight}px`);
    };
    window.addEventListener('resize', onResize);
    onResize();
    return () => {
      window.removeEventListener('resize', onResize);
    };
  }, []);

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

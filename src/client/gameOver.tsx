import React from 'react';

interface GameOverScreenProps {
  playerTotal: number;
  opponentTotal: number;
  onPlayAgain: () => void;
}

export const GameOverScreen: React.FC<GameOverScreenProps> = ({ playerTotal, opponentTotal, onPlayAgain }) => {
  let result = 'TIE';
  if (playerTotal > opponentTotal) result = 'YOU WIN';
  else if (playerTotal < opponentTotal) result = 'YOU LOSE';

  return (
    <div className="fixed inset-0 flex items-center justify-center pointer-events-auto z-50 bg-[#D1DEDE]/90">
      <div className="flex flex-col items-center justify-center w-2/3 max-w-xl h-40 rounded-3xl shadow-md bg-[#B8DBD9]/90">
        <span className="mt-2 mx-6 text-4xl font-bold text-black select-none">{result}</span>
        <div className="mb-2 text-lg text-black select-none">Player: {playerTotal} &nbsp; | &nbsp; Opponent: {opponentTotal}</div>
        <button
          className="my-2 px-6 py-2 bg-[#ffffff] text-black font-bold rounded-full shadow hover:bg-[#E5E5E5] transition"
          onClick={onPlayAgain}
        >
          Play Again
        </button>
      </div>
    </div>
  );
};

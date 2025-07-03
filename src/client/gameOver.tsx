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
    <div className="absolute inset-0 flex items-center justify-center pointer-events-auto z-50">
      <div className="bg-grey w-full flex justify-center">
        <div className="flex flex-col items-center justify-center w-full h-25 bg-[#D1DEDE] rounded-3xl shadow-md">
          <span className="mt-2 mx-6 text-4xl font-bold text-black select-none">{result}</span>
          <button
            className="my-2 px-6 py-2 bg-[#ffffff] text-black font-bold rounded-full shadow hover:bg-[#E5E5E5] transition"
            onClick={onPlayAgain}
          >
            Play Again
          </button>
        </div>
      </div>
    </div>
  );
};

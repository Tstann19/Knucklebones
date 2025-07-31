import React from 'react';
import  Endgame from '../TutorialAssets/End Game.png';
import  PlaceDice from '../TutorialAssets/Place Die.png';
import DestroyDice from '../TutorialAssets/Destroy Dices.png';
import  MatchDice from '../TutorialAssets/Match Die.png';

const tutorialImages = [
  PlaceDice,
  MatchDice,
  DestroyDice,
  Endgame,
];

type TutorialProps = {
  show: boolean;
  step: number;
  onNext: () => void;
  onClose: () => void;
};

export const Tutorial: React.FC<TutorialProps> = ({ show, step, onNext, onClose }) => {
  if (!show) return null;
  
  const overlayContent = [
    <div className="absolute top-1/2 right-0 transform -translate-x-1/4 -translate-y-1/2 bg-[#400000]/85 items-center text-white p-4 rounded-lg shadow-lg text-center w-40">
      <div>Click a column to place your dice.</div>
    </div>,
    <div className="absolute top-1/2 right-0 transform -translate-x-1/4 -translate-y-4/5 bg-[#400000]/85 items-center text-white p-4 rounded-lg shadow-lg text-center w-48">
      <div>Match dice in a column to multiply your points.</div>
    </div>,
    <div className="absolute top-1/2 right-0 transform -translate-x-1/4 -translate-y-3/4 bg-[#400000]/85 items-center text-white p-4 rounded-lg shadow-lg text-center w-62">
      <div>Destroy opponent's dice by placing the matching number in the same column.</div>
    </div>,
    <div className="absolute top-1/2 right-0 transform -translate-x-1/4 -translate-y-1/5 bg-[#400000]/85 items-center text-white p-4 rounded-lg shadow-lg text-center w-40">
      <div>Game ends when a grid is full. Highest total score wins!</div>
    </div>,
  ];

  return (
    <div className="tutorial-overlay fixed inset-0 flex items-center justify-center bg-black/90 z-50">
      <div className="relative flex flex-col items-center">
        <img
          src={tutorialImages[step]}
          alt={`Tutorial step ${step + 1}`}
          className="max-w-md w-4/5 mb-4 rounded-lg cursor-pointer"
          onClick={step < tutorialImages.length - 1 ? onNext : onClose}
        />
        {overlayContent[step]}
      </div>
    </div>
  );
};

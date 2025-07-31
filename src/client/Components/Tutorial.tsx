import React from 'react';
import Endgame from '../TutorialAssets/End Game.png';
import PlaceDice from '../TutorialAssets/Place Die.png';
import DestroyDice from '../TutorialAssets/Destroy Dices.png';
import MatchDice from '../TutorialAssets/Match Die.png';
import { OverlayContent } from './OverlayContent';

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

  return (
    <div className="tutorial-overlay fixed inset-0 flex items-center justify-center bg-black/90 z-50">
      <div className="relative flex flex-col items-center">
        <img
          src={tutorialImages[step]}
          alt={`Tutorial step ${step + 1}`}
          className="max-w-md w-4/5 mb-4 rounded-lg cursor-pointer"
          onClick={step < tutorialImages.length - 1 ? onNext : onClose}
        />
        <OverlayContent step={step} onNext={onNext} onClose={onClose} maxStep={tutorialImages.length - 1} />
      </div>
    </div>
  );
};

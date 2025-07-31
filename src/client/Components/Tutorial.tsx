import React from 'react';
import Endgame from '../TutorialAssets/End Game.png';
import PlaceDice from '../TutorialAssets/Place Die.png';
import DestroyDice from '../TutorialAssets/Destroy Dices.png';
import MatchDice from '../TutorialAssets/Match Die.png';
import { Overlay } from './Overlay';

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

  const maxStep = tutorialImages.length - 1;

  const overlays = [
    <Overlay className='-translate-y-1/2 w-40'>
      <div onClick={step < maxStep ? onNext : onClose}>
        Click a column to place your dice.
      </div>
    </Overlay>,
    <Overlay className='-translate-y-1/5 w-48'>
      <div onClick={step < maxStep ? onNext : onClose}>
        Match dice in a column to multiply your points.
      </div>
    </Overlay>,
    <Overlay className='-translate-y-3/4 w-62'>
      <div onClick={step < maxStep ? onNext : onClose}>
        Destroy opponent's dice by placing the matching number in the same column.
      </div>
    </Overlay>,
    <Overlay className='-translate-y-1/5 w-40'>
      <div onClick={step < maxStep ? onNext : onClose}>
        Game ends when a grid is full. Highest total score wins!
      </div>
    </Overlay>,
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
        {overlays[step]}
      </div>
    </div>
  );
};

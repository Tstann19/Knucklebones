import React from 'react';

type OverlayContentProps = {
  step: number;
  onNext: () => void;
  onClose: () => void;
  maxStep: number;
};

export const OverlayContent: React.FC<OverlayContentProps> = ({ step, onNext, onClose, maxStep }) => {
  const overlays = [
    <div className="absolute top-1/2 right-0 transform -translate-x-1/4 -translate-y-1/2 bg-[#400000]/85 items-center text-white p-4 rounded-lg shadow-lg text-center w-40 cursor-pointer">
      <div onClick={step < maxStep ? onNext : onClose}>
        Click a column to place your dice.
      </div>
    </div>,
    <div className="absolute top-1/2 right-0 transform -translate-x-1/4 -translate-y-4/5 bg-[#400000]/85 items-center text-white p-4 rounded-lg shadow-lg text-center w-48 cursor-pointer">
      <div onClick={step < maxStep ? onNext : onClose}>
        Match dice in a column to multiply your points.
      </div>
    </div>,
    <div className="absolute top-1/2 right-0 transform -translate-x-1/4 -translate-y-3/4 bg-[#400000]/85 items-center text-white p-4 rounded-lg shadow-lg text-center w-62 cursor-pointer">
      <div onClick={step < maxStep ? onNext : onClose}>
        Destroy opponent's dice by placing the matching number in the same column.
      </div>
    </div>,
    <div className="absolute top-1/2 right-0 transform -translate-x-1/4 -translate-y-1/5 bg-[#400000]/85 items-center text-white p-4 rounded-lg shadow-lg text-center w-40 cursor-pointer">
      <div onClick={step < maxStep ? onNext : onClose}>
        Game ends when a grid is full. Highest total score wins!
      </div>
    </div>,
  ];
  return overlays[step];
};

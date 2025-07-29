import React from 'react';

type TutorialProps = {
  show: boolean;
  images: string[];
  step: number;
  onNext: () => void;
  onBack: () => void;
  onClose: () => void;
};

export const Tutorial: React.FC<TutorialProps> = ({ show, images, step, onNext, onBack, onClose }) => {
  if (!show) return null;

  // Overlay content for each step
  // Adjust these values to position the overlay text on top of the maroon box in your images
  const overlayContent = [
    <div className="absolute top-1/2 right-0 transform -translate-x-1/4 -translate-y-1/2 bg-[#400000]/85 items-center text-white p-4 rounded-lg shadow-lg text-center w-40">
      <div>Click a column to place your dice.</div>
    </div>,
    <div className="absolute top-1/2 right-0 transform -translate-x-1/4 -translate-y-4/5 bg-[#400000]/85 items-center text-white p-4 rounded-lg shadow-lg text-center w-48">
      <div>Matching dice in a column multiplies your points!</div>
    </div>,
    <div className="absolute top-1/2 right-0 transform -translate-x-1/4 -translate-y-3/4 bg-[#400000]/85 items-center text-white p-4 rounded-lg shadow-lg text-center w-62">
      <div>Place a dice matching your opponent's in the same column to destroy theirs!</div>
    </div>,
    <div className="absolute top-1/2 right-0 transform -translate-x-1/4 -translate-y-1/5 bg-[#400000]/85 items-center text-white p-4 rounded-lg shadow-lg text-center w-40">
      <div>Game ends when a grid is full. Get more total points to win!</div>
    </div>,
  ];

  return (
    <div className="tutorial-overlay fixed inset-0 flex items-center justify-center bg-black/90 z-50">
      <div className="relative flex flex-col items-center">
        <h2 className="text-white mb-4">Tutorial</h2>
        <img
          src={images[step]}
          alt={`Tutorial step ${step + 1}`}
          className="max-w-md w-4/5 mb-4 rounded-lg"
        />
        {overlayContent[step]}
        <div className="flex gap-2 mb-2">
          {step > 0 && (
            <button
              onClick={onBack}
              className="flex items-center px-4 py-2"
            >
              <span className="mr-2">&#8592;</span>
              Back
            </button>
          )}
          {step < images.length - 1 ? (
            <button
              onClick={onNext}
              className="flex items-center px-4 py-2"
            >
              Next
              <span className="ml-2">&#8594;</span>
            </button>
          ) : (
            <button
              onClick={onClose}
              className="flex items-center px-4 py-2"
            >
              Finish
              <span className="ml-2">&#10003;</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

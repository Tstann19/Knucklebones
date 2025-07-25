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

  return (
    <div className="tutorial-overlay fixed inset-0 flex items-center justify-center bg-black/90 z-50">
      <div className="flex flex-col items-center">
        <h2 className="text-white mb-4">Tutorial</h2>
        <img
          src={images[step]}
          alt={`Tutorial step ${step + 1}`}
          className="max-w-xs w-4/5 mb-6 rounded-lg"
        />
        <div>
          {step > 0 && (
            <button onClick={onBack} 
            className="px-4 py-2">
              <span className="mr-2">&#8592;</span>
              Back
            </button>
          )}
          {step < images.length - 1 ? (
            <button onClick={onNext} 
            className="px-4 py-2">
              Next
              <span className="ml-2">&#8594;</span>
            </button>
          ) : (
            <button onClick={onClose}
            className="px-4 py-2">
              Finish
              <span className="ml-2">&#10003;</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

import React from 'react';

interface StartScreenProps {
  onPlay: () => void;
  onTutorial: () => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({ onPlay, onTutorial }) => {
  return (
    <div className='flex flex-col items-center justify-center h-full bg-[#DF928E] p-8'>
      <h1 className='text-4xl font-bold mb-8 text-white' style={{ fontFamily: 'Mansalva, cursive' }}>Knucklebones</h1>
      <div className='flex gap-4 mb-8'>
        {/*TODO: Implement choosing difficulty into Start Screen*/}
        <button className=' text-black font-bold text-2xl'>Easy</button>
        <button className=' text-black font-bold text-2xl'>Medium</button>
        <button className=' text-black font-bold text-2xl'>Hard</button>
      </div>
      <button className='text-black font-bold text-2xl rounded-xl'
        onClick={onPlay}
      >
        Play Game
      </button>
      <button className='text-black font-bold text-2xl rounded-xl'
        onClick={onTutorial}
      >
        Tutorial
      </button>
    </div>
  );
}; 

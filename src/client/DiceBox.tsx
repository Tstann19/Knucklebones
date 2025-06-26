 import { renderDiceFace } from './DiceFace';
 
// Render a full dice (box + face) for grid cells, matching the dice area
export function renderDiceBox(value: number) {
    return (
      <div
        className="w-12 h-12 bg-[#EAD2AC] rounded-xl flex flex-col justify-between p-2 shadow-lg"
        style={{ minWidth: '3rem', minHeight: '3rem' }}
      >
        {renderDiceFace(value)}
      </div>
    );
  }

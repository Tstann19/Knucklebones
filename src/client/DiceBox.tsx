import { DiceFace } from './DiceFace';
import type { HighlightType } from './columnHighlight.utils';
// Render a full dice (box + face) for grid cells, matching the dice area
export const DiceBox: React.FC<{ value: number; highlight?: HighlightType }> = ({ value, highlight }) => {
  let bgClass = 'bg-[#EAD2AC]';
  if (highlight === 'pair') bgClass = 'bg-[#F7C548]';
  if (highlight === 'triple') bgClass = 'bg-[#FF7E6B]';
  return (
    <div className={`w-12 h-12 rounded-xl flex flex-col justify-between p-2 shadow-lg ${bgClass}`}>
      <DiceFace value={value} />
    </div>
  );
};

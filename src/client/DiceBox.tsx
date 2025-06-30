import { DiceFace } from './DiceFace';
import type { HighlightType } from './columnHighlight.utils';
// Render a full dice (box + face) for grid cells, matching the dice area
export const DiceBox: React.FC<{ value: number; highlight?: HighlightType }> = ({ value, highlight }) => {
  let bg = '#EAD2AC';
  if (highlight === 'pair') bg = '#F7C548';
  if (highlight === 'triple') bg = '#FF7E6B';
  return (
    <div className="w-12 h-12 rounded-xl flex flex-col justify-between p-2 shadow-lg" style={{ backgroundColor: bg }}>
      <DiceFace value={value} />
    </div>
  );
};

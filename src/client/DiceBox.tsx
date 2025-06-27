import { DiceFace } from './DiceFace';
// Render a full dice (box + face) for grid cells, matching the dice area
export const DiceBox: React.FC<{ value: number }> = ({ value }) => (
  <div className="w-12 h-12 bg-[#EAD2AC] rounded-xl flex flex-col justify-between p-2 shadow-lg">
    <DiceFace value={value} />
  </div>
);

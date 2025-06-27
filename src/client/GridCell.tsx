import React from 'react';
import { DiceBox } from './DiceBox';

interface GridCellProps {
  rIdx: number;
  cIdx: number;
  cell: number | null;
  onClick: (col: number) => void;
}

export const GridCell: React.FC<GridCellProps> = ({ rIdx, cIdx, cell, onClick }) => (
  <div
    key={`${rIdx}-${cIdx}`}
    className="bg-[#D9D9D9] rounded flex items-center justify-center cursor-pointer"
    onClick={() => onClick(cIdx)}
  >
    {cell !== null && <DiceBox value={cell} />}
  </div>
);

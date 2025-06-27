import React from 'react';
import { DiceBox } from './DiceBox';

interface GridCellProps {
  cell: number | null;
  onClick: () => void;
}

export const GridCell: React.FC<GridCellProps> = ({ cell, onClick }) => (
  <button
    className="bg-[#D9D9D9] rounded flex items-center justify-center cursor-pointer"
    onClick={onClick}
  >
    {cell !== null && <DiceBox value={cell} />}
  </button>
);

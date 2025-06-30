import React from 'react';
import { DiceBox } from './DiceBox';
import type { HighlightType } from './columnHighlight.utils';

interface GridCellProps {
  cell: number | null;
  onClick: () => void;
  highlight: HighlightType | undefined;
}


export const GridCell: React.FC<GridCellProps> = ({ cell, onClick, highlight = 'none' }) => (
  <button
    className="bg-[#D9D9D9] rounded flex items-center justify-center cursor-pointer"
    onClick={onClick}
  >
    {cell !== null && <DiceBox value={cell} highlight={highlight} />}
  </button>
);

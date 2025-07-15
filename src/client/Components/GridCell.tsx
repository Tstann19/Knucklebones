import React from 'react';
import { DiceBox } from './DiceBox';
import type { HighlightType } from '../types';

interface GridCellProps {
  cell: number | null;
  onClick?: () => void;
  highlight: HighlightType | undefined;
  disabled?: boolean;
}

export const GridCell: React.FC<GridCellProps> = ({ cell, onClick, highlight = 'none', disabled = false }) => (
  <button
    className="bg-[#D9D9D9] rounded flex items-center justify-center cursor-pointer"
    onClick={onClick}
    disabled={disabled}
  >
    {cell !== null && <DiceBox value={cell} highlight={highlight} />}
  </button>
);

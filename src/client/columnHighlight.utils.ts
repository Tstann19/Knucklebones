// Returns a 2D array of highlight types: 'none' | 'pair' | 'triple'
import type { HighlightType } from './types';
import { countUniqueValues, mapColumns, mapCells } from './gridFunctions.utils';

export function getColumnHighlightGrid(grid: (number | null)[][]): HighlightType[][] {
  const valueCountsByColumn  = mapColumns(grid, (col) => countUniqueValues(col))

  const highlightGrid = mapCells(grid, (cell, _, cIdx) => {
    if (cell === null) return 'none';
    const valueCount = valueCountsByColumn[cIdx]?.[cell];
    if (valueCount === 3) return 'triple';
    if (valueCount === 2) return 'pair';
    return 'none';
  });
  return highlightGrid;
}

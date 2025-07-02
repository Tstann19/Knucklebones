// Returns a 2D array of highlight types: 'none' | 'pair' | 'triple'
import type { HighlightType } from './types';

// Helper: for each column, count occurrences of each value
function countUniqueValues(col: (number | null)[]): Record<number, number> {
  const counts: Record<number, number> = {};
  col.forEach(val => {
    if (typeof val === 'number') {
      counts[val] = (counts[val] || 0) + 1;
    }
  });
  return counts;
}

// Helper: map columns of a 2D grid
function mapColumns<T, R>(grid: T[][], fn: (col: T[]) => R): R[] {
  const numCols = grid[0]?.length || 0;
  return Array.from({ length: numCols }, (_, cIdx) =>
    fn(grid.map(row => row[cIdx]).filter((cell): cell is T => cell !== undefined))
  );
}

// Helper: map cells of a 2D grid
function mapCells<T, R>(grid: T[][], fn: (cell: T, rIdx: number, cIdx: number) => R): R[][] {
  return grid.map((row, rIdx) => row.map((cell, cIdx) => fn(cell, rIdx, cIdx)));
}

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

import { DiceGrid } from './types';

// Helper: for each column, count occurrences of each value
export function countUniqueValues(col: (number | null)[]): Record<number, number> {
  const counts: Record<number, number> = {};
  col.forEach(val => {
    if (typeof val === 'number') {
      counts[val] = (counts[val] || 0) + 1;
    }
  });
  return counts;
}

// Helper: map columns of a 2D grid
export function mapColumns<T, R>(grid: T[][], fn: (col: T[]) => R): R[] {
  const numCols = grid[0]?.length || 0;
  return Array.from({ length: numCols }, (_, cIdx) =>
    fn(grid.map(row => row[cIdx]).filter((cell): cell is T => cell !== undefined))
  );
}

// Helper: map cells of a 2D grid
export function mapCells<T, R>(grid: T[][], fn: (cell: T, rIdx: number, cIdx: number) => R): R[][] {
  return grid.map((row, rIdx) => row.map((cell, cIdx) => fn(cell, rIdx, cIdx)));
}

// Check if the grid is full (no null values)
export function isGridFull(grid: DiceGrid) {
  return grid.every(row => row.every(cell => cell !== null));
}

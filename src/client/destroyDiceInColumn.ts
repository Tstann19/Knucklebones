import { mapCells } from './gridFunctions.utils';

// Helper: pack column values toward the top (for player grid)
function packColumn(grid: (number | null)[][], col: number) {
  const values: number[] = grid
    .map(row => row[col])
    .filter((v): v is number => typeof v === 'number');

  const packed = mapCells(grid, (cell, rIdx, cIdx) =>
    cIdx === col ? (rIdx < values.length ? values[rIdx]! : null) : cell
  );
  // Replace all rows in grid with packed rows (declarative update)
  packed.forEach((row, rIdx) => {
    grid[rIdx] = row;
  });
}

// Unify destroy and pack logic for both grids
export function destroyInGrid(grid: (number | null)[][], col: number, value: number): (number | null)[][] {
  // Remove dice (declarative, using mapCells)
  const newGrid = mapCells(grid, (cell: number | null, _rIdx: number, cIdx: number) =>
    cIdx === col && cell === value ? null : cell
  );
  packColumn(newGrid, col);
  return newGrid;
}

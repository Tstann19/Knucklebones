
// Helper: pack column values toward the top (for player grid)
function packColumn(grid: (number | null)[][], col: number) {
  const values: number[] = grid
    .map(row => row[col])
    .filter((v): v is number => typeof v === 'number');
  grid.forEach((row, rowIdx) => {
    row[col] = rowIdx < values.length ? values[rowIdx]! : null;
  });
}

// Unify destroy and pack logic for both grids
export function destroyInGrid(grid: (number | null)[][], col: number, value: number): (number | null)[][] {
  // Remove dice (declarative)
  const newGrid = grid.map(row =>
    row.map((cell, colIdx) =>
      colIdx === col && cell === value ? null : cell
    )
  );
  packColumn(newGrid, col);
  return newGrid;
}

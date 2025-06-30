import { GRID_SIZE } from './constants';

// Helper: pack column values toward the top (for player grid)
function packColumnUp(grid: (number | null)[][], col: number) {
  const values: number[] = [];
  for (let row = 0; row < GRID_SIZE; row++) {
    const v = grid[row]?.[col];
    if (typeof v === 'number') values.push(v);
  }
  for (let row = 0; row < GRID_SIZE; row++) {
    grid[row][col] = row < values.length ? values[row] : null;
  }
}

// Helper: pack column values toward the bottom (for opponent grid)
function packColumnDown(grid: (number | null)[][], col: number) {
  const values: number[] = [];
  for (let row = 0; row < GRID_SIZE; row++) {
    const v = grid[row]?.[col];
    if (typeof v === 'number') values.push(v);
  }
  for (let row = GRID_SIZE - 1, k = values.length - 1; row >= 0; row--, k--) {
    grid[row][col] = k >= 0 ? values[k] : null;
  }
}

// Destroy all dice of the same face in the column in the player grid and shift up
export function destroyInPlayerGrid(face: number, col: number, setPlayerGrid: React.Dispatch<React.SetStateAction<(number | null)[][]>>) {
  setPlayerGrid(prev => {
    const newGrid = prev.map(row => [...row]);
    // Remove dice
    for (let row = 0; row < GRID_SIZE; row++) {
      if (newGrid[row]?.[col] === face) {
        newGrid[row][col] = null;
      }
    }
    packColumnUp(newGrid, col);
    return newGrid;
  });
}

// Destroy all dice of the same face in the column in the opponent grid and shift down
export function destroyInOpponentGrid(face: number, col: number, setOpponentGrid: React.Dispatch<React.SetStateAction<(number | null)[][]>>) {
  setOpponentGrid(prev => {
    const newGrid = prev.map(row => [...row]);
    // Remove dice
    for (let row = 0; row < GRID_SIZE; row++) {
      if (newGrid[row]?.[col] === face) {
        newGrid[row][col] = null;
      }
    }
    packColumnDown(newGrid, col);
    return newGrid;
  });
}

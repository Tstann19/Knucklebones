import { GRID_SIZE } from './constants';

// Destroy all dice of the same face in the column in the player grid
export function destroyInPlayerGrid(face: number, col: number, setPlayerGrid: React.Dispatch<React.SetStateAction<(number | null)[][]>>) {
  setPlayerGrid(prev => {
    const newGrid = prev.map(row => [...row]);
    for (let row = 0; row < GRID_SIZE; row++) {
      if (newGrid[row]?.[col] === face) {
        newGrid[row][col] = null;
      }
    }
    return newGrid;
  });
}

// Destroy all dice of the same face in the column in the opponent grid
export function destroyInOpponentGrid(face: number, col: number, setOpponentGrid: React.Dispatch<React.SetStateAction<(number | null)[][]>>) {
  setOpponentGrid(prev => {
    const newGrid = prev.map(row => [...row]);
    for (let row = 0; row < GRID_SIZE; row++) {
      if (newGrid[row]?.[col] === face) {
        newGrid[row][col] = null;
      }
    }
    return newGrid;
  });
}

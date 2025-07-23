import { GRID_SIZE } from "./constants";
import { DiceGrid, Difficulty } from "./types";

// Bot logic: prioritize matching own dice, then destroying player dice, else random
export function botMove(
  myGrid: DiceGrid,
  enemyGrid: DiceGrid,
  diceValue: number,
  difficulty: string
) {
  // Get available columns
  const availableCols: number[] = [];
  for (let col = 0; col < GRID_SIZE; col++) {
    if (myGrid.some(row => row[col] == null)) {
      availableCols.push(col);
    }
  }
  if (availableCols.length === 0) return;
  
  // Easy: 100% random move
  if (difficulty === 'easy') {
    // Easy: random move
    return availableCols[Math.floor(Math.random() * availableCols.length)];
  }

  // Medium: 50% chance to try destroy/match, 50% random
  if (difficulty === 'medium') {
    if (Math.random() < 0.5) {
      // Try to destroy in enemy grid
      for (const col of availableCols) {
        const enemyColVals = enemyGrid.map(row => row[col]);
        if (enemyColVals.includes(diceValue)) {
          return col;
        }
      }
      // Try to match in own grid
      for (const col of availableCols) {
        const myColVals = myGrid.map(row => row[col]);
        if (myColVals.includes(diceValue)) {
          return col;
        }
      }
    }
    // Otherwise, or if no destroy/match found, pick random
    return availableCols[Math.floor(Math.random() * availableCols.length)];
  }

  // Hard: try to destroy, then match, else random
  if (difficulty === 'hard') {
    for (const col of availableCols) {
      const enemyColVals = enemyGrid.map(row => row[col]);
      if (enemyColVals.includes(diceValue)) {
        return col;
      }
    }
    for (const col of availableCols) {
      const myColVals = myGrid.map(row => row[col]);
      if (myColVals.includes(diceValue)) {
        return col;
      }
    }
    return availableCols[Math.floor(Math.random() * availableCols.length)];
  }
}

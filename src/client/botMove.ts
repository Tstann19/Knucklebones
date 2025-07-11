import { GRID_SIZE } from "./constants";
import { DiceGrid } from "./types";

// Bot logic: prioritize matching own dice, then destroying player dice, else random
export function botMove(opponentGrid: DiceGrid, playerGrid: DiceGrid, diceValue: number) {
  // Get available columns
  const availableCols: number[] = [];
  for (let col = 0; col < GRID_SIZE; col++) {
    if (opponentGrid.some(row => row[col] == null)) {
      availableCols.push(col);
    }
  }
  if (availableCols.length === 0) return;
  
  // 1. Try to destroy player dice (if player has diceValue in any col)
  for (const col of availableCols) {
    const playerColVals = playerGrid.map(row => row[col]);
    if (playerColVals.includes(diceValue)) {
      return col;
    }
  }
  // 2. Try to match dice in its own board for points
  for (const col of availableCols) {
    // Check if placing here would match an existing diceValue in this column
    const colVals = opponentGrid.map(row => row[col]).filter(v => v !== null);
    if (colVals.includes(diceValue)) {
      return col;
    }
  }
  // 3. Otherwise, pick a random available column
  return availableCols[Math.floor(Math.random() * availableCols.length)];
}

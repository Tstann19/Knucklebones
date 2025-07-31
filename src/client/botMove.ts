import { GRID_SIZE } from "./constants";
import { DiceGrid, Difficulty } from "./types";
import { selectMatchOrDestroy } from "./bot.utils";

// Bot logic: prioritize matching own dice, then destroying player dice, else random
export function botMove(
  myGrid: DiceGrid,
  enemyGrid: DiceGrid,
  diceValue: number,
  difficulty: Difficulty
) {
  // Get available columns
  const availableCols: number[] = [];
  for (let col = 0; col < GRID_SIZE; col++) {
    if (myGrid.some(row => row[col] == null)) {
      availableCols.push(col);
    }
  }
  if (availableCols.length === 0) return;

  // Easy: 25% chance to try match/destroy, 75% random
  if (difficulty === 'easy') {
    if (Math.random() < 0.25) {
      const result = selectMatchOrDestroy(myGrid, enemyGrid, diceValue, availableCols);
      if (result !== undefined) return result;
    }
    return availableCols[Math.floor(Math.random() * availableCols.length)];
  }

  // Medium: 75% chance to try match/destroy, 25% random
  if (difficulty === 'medium') {
    if (Math.random() < 0.75) {
      const result = selectMatchOrDestroy(myGrid, enemyGrid, diceValue, availableCols);
      if (result !== undefined) return result;
    }
    return availableCols[Math.floor(Math.random() * availableCols.length)];
  }

  // Hard: always try match/destroy, else random
  if (difficulty === 'hard') {
    const result = selectMatchOrDestroy(myGrid, enemyGrid, diceValue, availableCols);
    if (result !== undefined) return result;
    return availableCols[Math.floor(Math.random() * availableCols.length)];
  }
}

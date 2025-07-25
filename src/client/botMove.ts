import { GRID_SIZE } from "./constants";
import { DiceGrid, Difficulty } from "./types";
import { matchDiceInGrid, destroyDiceInEnemyGrid } from "./bot.utils";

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

  const canMatch = myGrid.some(row => row.includes(diceValue));
  const canDestroy = enemyGrid.some(row => row.includes(diceValue));

  // Easy: 25% chance to try match/destroy, 75% random
  if (difficulty === 'easy') {
    if (Math.random() < 0.25) {
      if (canMatch) {
        matchDiceInGrid(myGrid, diceValue, availableCols);
      } else if (canDestroy) {
        destroyDiceInEnemyGrid(enemyGrid, diceValue, availableCols);
      }
    }
    return availableCols[Math.floor(Math.random() * availableCols.length)];
  }

  // Medium: 75% chance to try match/destroy, 25% random
  if (difficulty === 'medium') {
    if (Math.random() < 0.75) {
      if (canMatch) {
        matchDiceInGrid(myGrid, diceValue, availableCols);
      } else if (canDestroy) {
        destroyDiceInEnemyGrid(enemyGrid, diceValue, availableCols);
      }
    }
    return availableCols[Math.floor(Math.random() * availableCols.length)];
  }

  // Hard: try to match own dice, then destroy opponent dice, else random
  if (difficulty === 'hard') {
    if (canMatch) {
      matchDiceInGrid(myGrid, diceValue, availableCols);
    } else if (canDestroy) {
      destroyDiceInEnemyGrid(enemyGrid, diceValue, availableCols);
    }
    return availableCols[Math.floor(Math.random() * availableCols.length)];
  }
}

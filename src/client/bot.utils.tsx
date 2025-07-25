
import { DiceGrid } from './types';

//Helper function to match dice in the player's grid
export function matchDiceInGrid(myGrid: DiceGrid, diceValue: number, availableCols: number[]): number | undefined {
  for (const col of availableCols) {
    const myColVals = myGrid.map(row => row[col]);
    if (myColVals.includes(diceValue)) {
       return col;
    }
  }
}
//Helper function to destroy dice in the enemy grid
export function destroyDiceInEnemyGrid(enemyGrid: DiceGrid, diceValue: number, availableCols: number[]): number | undefined {
  for (const col of availableCols) {
      const enemyColVals = enemyGrid.map(row => row[col]);
      if (enemyColVals.includes(diceValue)) {
        return col;
      }
    }
}


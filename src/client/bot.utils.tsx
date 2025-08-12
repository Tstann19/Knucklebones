import { DiceGrid } from './types';

//Helper function to match dice in the player's grid
function matchDiceInGrid(myGrid: DiceGrid, diceValue: number, availableCols: number[]): number | undefined {
  for (const col of availableCols) {
    const myColVals = myGrid.map(row => row[col]);
    if (myColVals.includes(diceValue)) {
       return col;
    }
  }
}
//Helper function to destroy dice in the enemy grid
function destroyDiceInEnemyGrid(enemyGrid: DiceGrid, diceValue: number, availableCols: number[]): number | undefined {
  for (const col of availableCols) {
      const enemyColVals = enemyGrid.map(row => row[col]);
      if (enemyColVals.includes(diceValue)) {
        return col;
      }
    }
}
//Utility function to select either matching or destroying dice
export function selectMatchOrDestroy(myGrid: DiceGrid, enemyGrid: DiceGrid, diceValue: number, availableCols: number[]) { 
  const canMatch = myGrid.some(row => row.includes(diceValue));
  const canDestroy = enemyGrid.some(row => row.includes(diceValue));  
  if (canMatch) {
    return matchDiceInGrid(myGrid, diceValue, availableCols);
  } else if (canDestroy) {
    return destroyDiceInEnemyGrid(enemyGrid, diceValue, availableCols);
  }
  return undefined;
}


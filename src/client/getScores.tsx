import { DiceGrid } from './types';
import { mapColumns, countUniqueValues } from './gridFunctions.utils';

// Returns an array of scores for each column
export  function getColumnScores(grid: DiceGrid): number[] {
  const valueCountsByColumn = mapColumns(grid, (col) => countUniqueValues(col));
    
  return valueCountsByColumn.map(counts =>
    Object.entries(counts).reduce((score, [faceStr, count]) => {
      const face = Number(faceStr);
      return score + (face * Math.pow(count, 2)); // Score is face value times count squared
    }, 0)
  );
}

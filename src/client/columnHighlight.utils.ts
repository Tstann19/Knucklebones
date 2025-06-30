// Returns a 2D array of highlight types: 'none' | 'pair' | 'triple'
export type HighlightType = 'none' | 'pair' | 'triple';
export function getColumnHighlightGrid(grid: (number | null)[][]): HighlightType[][] {
  const numRows = grid.length;
  const numCols = grid[0]?.length || 0;
  // Initialize highlight grid
  const highlight: HighlightType[][] = Array.from({ length: numRows }, () => Array(numCols).fill('none'));

  for (let col = 0; col < numCols; col++) {
    // Count occurrences of each dice face in this column
    const faceCount: Record<number, number[]> = {};
    for (let row = 0; row < numRows; row++) {
      const rowArr = grid[row];
      if (rowArr && typeof rowArr[col] === 'number') {
        const val = rowArr[col] as number;
        if (!faceCount[val]) faceCount[val] = [];
        faceCount[val].push(row);
      }
    }
    // For each face, if it appears 2 or 3 times, highlight those dice
    Object.values(faceCount).forEach((rows) => {
      if (rows.length === 2) {
        rows.forEach(row => {
          if (highlight[row]) highlight[row][col] = 'pair';
        });
      } else if (rows.length === 3) {
        rows.forEach(row => {
          if (highlight[row]) highlight[row][col] = 'triple';
        });
      }
    });
  }
  return highlight;
}

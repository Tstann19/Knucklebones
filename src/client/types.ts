//File is to keep types related to the game grid and highlights.

//Represents a grid structure
export type Grid<T> = T[][];

// Represents what a cell in the grid can contain
// Replace (number | null)[][]
export type DiceGrid = Grid<number | null>;

// Represents a highlight for a grid cell
export type HighlightType = 'none' | 'pair' | 'triple';
export type HighlightGrid = Grid<Highlight>;

// Represents the difficulty level of the game
export type Difficulty = 'easy' | 'medium' | 'hard';

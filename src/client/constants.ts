//This file contains constants used in the client app. (Game.tsx)

//Defines the grid size (3x3) for the player and opponent grids.
export const GRID_SIZE = 3;

// Lookup table for dice faces (1-6)
export const DICE_PATTERN = {
  0: [
      [false, false, false],
      [false, false, false],
      [false, false, false],
    ],
    1: [
      [false, false, false],
      [false, true, false],
      [false, false, false],
    ],
    2: [
      [true, false, false],
      [false, false, false],
      [false, false, true],
    ],
    3: [
      [true, false, false],
      [false, true, false],
      [false, false, true],
    ],
    4: [
      [true, false, true],
      [false, false, false],
      [true, false, true],
    ],
    5: [
      [true, false, true],
      [false, true, false],
      [true, false, true],
    ],
    6: [
      [true, false, true],
      [true, false, true],
      [true, false, true],
    ],
  } as const;

// Returns an empty board (3x3 grid) where all cells are null.
export function getNullBoard() {
  return Array.from({ length: GRID_SIZE }, () => Array.from({ length: GRID_SIZE }, () => null));
}

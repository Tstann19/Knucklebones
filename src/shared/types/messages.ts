
// Shared message type for Devvit and webview
export type GameDifficultyMessage = {
  type: 'GAME_DIFFICULTY';
  data: {
    difficulty: 'easy' | 'medium' | 'hard';
  };
};

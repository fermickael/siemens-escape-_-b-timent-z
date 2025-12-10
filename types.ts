export enum GameStage {
  INTRO = 'INTRO',
  BRIEFING = 'BRIEFING',
  PUZZLE_LOGIC = 'PUZZLE_LOGIC',
  PUZZLE_DATA = 'PUZZLE_DATA',
  PUZZLE_SALES = 'PUZZLE_SALES',
  REBOOT = 'REBOOT',
  VICTORY = 'VICTORY',
  GAME_OVER = 'GAME_OVER'
}

export interface GameState {
  stage: GameStage;
  timeLeft: number;
  codesFound: {
    logic: string | null;
    data: string | null;
    sales: string | null;
  };
  hintsUsed: number;
}

export interface SalesFeedback {
  success: boolean;
  score: number;
  feedback: string;
}
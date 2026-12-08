export type LevelId = 1 | 2 | 3 | 4 | 5 | 6;

export type PageName = 'home' | 'map' | 'quiz' | 'result' | 'victory';

export type LevelStatus = 'locked' | 'unlocked' | 'completed';

export type LandmarkKind =
  | 'forest'
  | 'temple'
  | 'cave'
  | 'valley'
  | 'castle'
  | 'sanctuary';

export type OptionIndex = 0 | 1 | 2 | 3;

export interface QuizQuestion {
  readonly id: string;
  readonly question: string;
  readonly options: readonly [string, string, string, string];
  readonly correctIndex: OptionIndex;
  readonly explanation: string;
  readonly hint: string;
}

export interface LevelDefinition {
  readonly id: LevelId;
  readonly name: string;
  readonly landmark: LandmarkKind;
  readonly subtitle: string;
}

export interface LevelProgress {
  unlocked: boolean;
  passed: boolean;
  bestScore: number;
  keyEarned: boolean;
}

export interface SavedGameState {
  version: 1;
  hasStarted: boolean;
  coins: number;
  chestOpened: boolean;
  levels: Record<LevelId, LevelProgress>;
}

export interface QuizResultSummary {
  levelId: LevelId;
  score: number;
  correctCount: number;
  wrongCount: number;
  coinsEarned: number;
  passed: boolean;
  keyNewlyEarned: boolean;
  nextLevelUnlocked: LevelId | null;
  bestScore: number;
  totalKeys: number;
}

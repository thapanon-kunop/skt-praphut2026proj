import { LEVEL_IDS, PASS_SCORE } from './levels.ts';
import type {
  LevelId,
  LevelProgress,
  LevelStatus,
  QuizResultSummary,
  SavedGameState,
} from './types.ts';

export function getTotalKeys(state: SavedGameState): number {
  let count = 0;
  for (const id of LEVEL_IDS) {
    if (state.levels[id].keyEarned) {
      count += 1;
    }
  }
  return count;
}

export function getTotalBestScore(state: SavedGameState): number {
  let sum = 0;
  for (const id of LEVEL_IDS) {
    sum += state.levels[id].bestScore;
  }
  return sum;
}

export function getLevelStatus(
  state: SavedGameState,
  levelId: LevelId
): LevelStatus {
  const progress = state.levels[levelId];
  if (progress.passed) return 'completed';
  if (progress.unlocked) return 'unlocked';
  return 'locked';
}

export function isPassingScore(score: number): boolean {
  return score >= PASS_SCORE;
}

export interface AppliedResult {
  nextState: SavedGameState;
  summary: QuizResultSummary;
}

export function applyLevelResult(
  state: SavedGameState,
  levelId: LevelId,
  score: number,
  correctCount: number,
  wrongCount: number,
  coinsEarned: number
): AppliedResult {
  const prev = state.levels[levelId];
  const passed = isPassingScore(score);
  const keyNewlyEarned = passed && !prev.keyEarned;

  const updatedLevel: LevelProgress = {
    unlocked: true,
    passed: prev.passed || passed,
    bestScore: Math.max(prev.bestScore, score),
    keyEarned: prev.keyEarned || passed,
  };

  const nextLevels: Record<LevelId, LevelProgress> = {
    ...state.levels,
    [levelId]: updatedLevel,
  };

  let nextLevelUnlocked: LevelId | null = null;
  if (passed && levelId < 6) {
    const nextId = (levelId + 1) as LevelId;
    if (!nextLevels[nextId].unlocked) {
      nextLevelUnlocked = nextId;
    }
    nextLevels[nextId] = {
      ...nextLevels[nextId],
      unlocked: true,
    };
  }

  const nextState: SavedGameState = {
    ...state,
    hasStarted: true,
    levels: nextLevels,
  };

  return {
    nextState,
    summary: {
      levelId,
      score,
      correctCount,
      wrongCount,
      coinsEarned,
      passed,
      keyNewlyEarned,
      nextLevelUnlocked,
      bestScore: updatedLevel.bestScore,
      totalKeys: getTotalKeys(nextState),
    },
  };
}

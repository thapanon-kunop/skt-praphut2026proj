import { QUESTIONS_PER_LEVEL } from './levels.ts';
import type { LevelId, QuizQuestion } from './types.ts';

/**
 * Question banks separated by level.
 * Intentionally empty until the project owner provides questions.
 *
 * Each entry added later must follow QuizQuestion:
 * {
 *   id: 'L1-Q1',
 *   question: '...',
 *   options: ['...', '...', '...', '...'],
 *   correctIndex: 0, // 0 | 1 | 2 | 3
 *   explanation: '...',
 *   hint: '...',
 * }
 */
export const QUESTION_BANK: Record<LevelId, readonly QuizQuestion[]> = {
  1: [],
  2: [],
  3: [],
  4: [],
  5: [],
  6: [],
};

export function getLevelQuestions(levelId: LevelId): readonly QuizQuestion[] {
  return QUESTION_BANK[levelId];
}

export function selectRandomQuestions(
  levelId: LevelId,
  count: number = QUESTIONS_PER_LEVEL
): QuizQuestion[] {
  const pool = [...QUESTION_BANK[levelId]];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, Math.min(count, pool.length));
}

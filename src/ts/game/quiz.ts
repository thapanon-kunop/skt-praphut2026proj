import {
  COINS_PER_CORRECT,
  HINT_COST,
  POINTS_PER_CORRECT,
  QUESTIONS_PER_LEVEL,
} from './levels.ts';
import { selectRandomQuestions } from './questions.ts';
import type { LevelId, OptionIndex, QuizQuestion } from './types.ts';

export interface AnswerOutcome {
  isCorrect: boolean;
  isTimeout: boolean;
  correctIndex: OptionIndex;
  selectedOptionIndex: OptionIndex | null;
  explanation: string;
  pointsAwarded: number;
  coinsAwarded: number;
}

export type HintOutcome =
  | { ok: true; hint: string; cost: number }
  | { ok: false; reason: 'already_used' | 'already_answered' | 'insufficient_coins' | 'empty_hint' };

export interface QuizSession {
  readonly levelId: LevelId;
  readonly totalQuestions: number;
  isEmpty: () => boolean;
  getCurrentIndex: () => number;
  getCurrentQuestion: () => QuizQuestion | null;
  getSelectedOption: () => OptionIndex | null;
  isQuestionAnswered: () => boolean;
  isHintUsed: () => boolean;
  getScore: () => number;
  getCorrectCount: () => number;
  getWrongCount: () => number;
  getCoinsEarned: () => number;
  selectOption: (index: OptionIndex) => boolean;
  confirmAnswer: () => AnswerOutcome | null;
  timeout: () => AnswerOutcome | null;
  useHint: (availableCoins: number) => HintOutcome;
  nextQuestion: () => boolean;
}

export function createQuizSession(levelId: LevelId): QuizSession {
  const questions = selectRandomQuestions(levelId, QUESTIONS_PER_LEVEL);
  const answeredIds = new Set<string>();

  let currentIndex = 0;
  let selectedOptionIndex: OptionIndex | null = null;
  let isAnswered = false;
  let hintUsed = false;
  let score = 0;
  let correctCount = 0;
  let wrongCount = 0;
  let coinsEarned = 0;

  const getCurrentQuestion = (): QuizQuestion | null => {
    if (currentIndex < 0 || currentIndex >= questions.length) {
      return null;
    }
    return questions[currentIndex];
  };

  const selectOption = (index: OptionIndex): boolean => {
    if (isAnswered || getCurrentQuestion() === null) {
      return false;
    }
    selectedOptionIndex = index;
    return true;
  };

  const confirmAnswer = (): AnswerOutcome | null => {
    const question = getCurrentQuestion();
    if (!question || isAnswered || selectedOptionIndex === null) {
      return null;
    }
    if (answeredIds.has(question.id)) {
      return null;
    }

    answeredIds.add(question.id);
    isAnswered = true;

    const isCorrect = selectedOptionIndex === question.correctIndex;
    let pointsAwarded = 0;
    let coinsAwarded = 0;

    if (isCorrect) {
      pointsAwarded = POINTS_PER_CORRECT;
      coinsAwarded = COINS_PER_CORRECT;
      score += pointsAwarded;
      coinsEarned += coinsAwarded;
      correctCount += 1;
    } else {
      wrongCount += 1;
    }

    return {
      isCorrect,
      isTimeout: false,
      correctIndex: question.correctIndex,
      selectedOptionIndex,
      explanation: question.explanation,
      pointsAwarded,
      coinsAwarded,
    };
  };

  const timeout = (): AnswerOutcome | null => {
    const question = getCurrentQuestion();
    if (!question || isAnswered || answeredIds.has(question.id)) {
      return null;
    }

    answeredIds.add(question.id);
    isAnswered = true;
    wrongCount += 1;

    return {
      isCorrect: false,
      isTimeout: true,
      correctIndex: question.correctIndex,
      selectedOptionIndex,
      explanation: question.explanation,
      pointsAwarded: 0,
      coinsAwarded: 0,
    };
  };

  const useHint = (availableCoins: number): HintOutcome => {
    const question = getCurrentQuestion();
    if (!question || isAnswered) {
      return { ok: false, reason: 'already_answered' };
    }
    if (hintUsed) {
      return { ok: false, reason: 'already_used' };
    }
    if (availableCoins < HINT_COST) {
      return { ok: false, reason: 'insufficient_coins' };
    }
    if (!question.hint.trim()) {
      return { ok: false, reason: 'empty_hint' };
    }
    hintUsed = true;
    return { ok: true, hint: question.hint, cost: HINT_COST };
  };

  const nextQuestion = (): boolean => {
    if (currentIndex + 1 >= questions.length) {
      return false;
    }
    currentIndex += 1;
    selectedOptionIndex = null;
    isAnswered = false;
    hintUsed = false;
    return true;
  };

  return {
    levelId,
    totalQuestions: questions.length,
    isEmpty: () => questions.length === 0,
    getCurrentIndex: () => currentIndex,
    getCurrentQuestion,
    getSelectedOption: () => selectedOptionIndex,
    isQuestionAnswered: () => isAnswered,
    isHintUsed: () => hintUsed,
    getScore: () => score,
    getCorrectCount: () => correctCount,
    getWrongCount: () => wrongCount,
    getCoinsEarned: () => coinsEarned,
    selectOption,
    confirmAnswer,
    timeout,
    useHint,
    nextQuestion,
  };
}

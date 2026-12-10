import { FULL_SCORE, LEVEL_IDS } from './levels.ts';
import type { LevelId, LevelProgress, SavedGameState } from './types.ts';

const STORAGE_KEY = 'jingjo_buddha_game_v1';

function createLevelProgress(unlocked: boolean): LevelProgress {
  return {
    unlocked,
    passed: false,
    bestScore: 0,
    keyEarned: false,
  };
}

export function createInitialState(): SavedGameState {
  return {
    version: 1,
    hasStarted: false,
    coins: 0,
    chestOpened: false,
    levels: {
      1: createLevelProgress(true),
      2: createLevelProgress(false),
      3: createLevelProgress(false),
      4: createLevelProgress(false),
      5: createLevelProgress(false),
      6: createLevelProgress(false),
    },
  };
}

function sanitizeLevelProgress(raw: unknown, forceUnlocked: boolean): LevelProgress {
  if (!raw || typeof raw !== 'object') {
    return createLevelProgress(forceUnlocked);
  }
  const obj = raw as Record<string, unknown>;
  const passed = obj.passed === true;
  const unlocked = forceUnlocked || passed || obj.unlocked === true;
  const rawScore = typeof obj.bestScore === 'number' && Number.isFinite(obj.bestScore)
    ? Math.floor(obj.bestScore)
    : 0;
  const bestScore = Math.max(0, Math.min(FULL_SCORE, rawScore));
  const keyEarned = passed && obj.keyEarned === true ? true : obj.keyEarned === true && passed;

  return {
    unlocked,
    passed,
    bestScore,
    keyEarned,
  };
}

export function loadGameState(): SavedGameState {
  const fallback = createInitialState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;

    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return fallback;

    const obj = parsed as Record<string, unknown>;
    if (obj.version !== 1) return fallback;

    const rawLevels =
      obj.levels && typeof obj.levels === 'object'
        ? (obj.levels as Record<string, unknown>)
        : {};

    const levels = { ...fallback.levels };
    for (const id of LEVEL_IDS) {
      const prevPassed = id > 1 ? levels[(id - 1) as LevelId].passed : true;
      levels[id] = sanitizeLevelProgress(
        rawLevels[String(id)],
        id === 1 || prevPassed
      );
    }

    const coins =
      typeof obj.coins === 'number' && Number.isFinite(obj.coins)
        ? Math.max(0, Math.floor(obj.coins))
        : 0;

    return {
      version: 1,
      hasStarted: obj.hasStarted === true,
      coins,
      chestOpened: obj.chestOpened === true,
      levels,
    };
  } catch {
    return fallback;
  }
}

export function saveGameState(state: SavedGameState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private browsing errors gracefully.
  }
}

export function resetGameState(): SavedGameState {
  const fresh = createInitialState();
  saveGameState(fresh);
  return fresh;
}

export function hasSavedProgress(state: SavedGameState): boolean {
  if (state.hasStarted || state.coins > 0 || state.chestOpened) {
    return true;
  }
  return LEVEL_IDS.some((id) => {
    const lv = state.levels[id];
    return lv.passed || lv.bestScore > 0 || lv.keyEarned || (id > 1 && lv.unlocked);
  });
}

export interface TimerCallbacks {
  onTick: (secondsLeft: number, ratio: number) => void;
  onExpire: () => void;
}

export interface QuestionTimer {
  start: (durationSeconds: number) => void;
  stop: () => void;
}

export function createQuestionTimer(callbacks: TimerCallbacks): QuestionTimer {
  let rafId: number | null = null;
  let running = false;
  let startTimeMs = 0;
  let durationMs = 0;
  let expired = false;

  const stop = (): void => {
    running = false;
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  };

  const step = (now: number): void => {
    if (!running) return;

    const elapsedMs = now - startTimeMs;
    const remainingMs = Math.max(0, durationMs - elapsedMs);
    const ratio = durationMs > 0 ? remainingMs / durationMs : 0;
    const secondsLeft = Math.ceil(remainingMs / 1000);

    callbacks.onTick(secondsLeft, ratio);

    if (remainingMs <= 0) {
      stop();
      if (!expired) {
        expired = true;
        callbacks.onExpire();
      }
      return;
    }

    rafId = window.requestAnimationFrame(step);
  };

  const start = (durationSeconds: number): void => {
    stop();
    expired = false;
    running = true;
    startTimeMs = performance.now();
    durationMs = Math.max(1, durationSeconds) * 1000;
    callbacks.onTick(durationSeconds, 1);
    rafId = window.requestAnimationFrame(step);
  };

  return { start, stop };
}

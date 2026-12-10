import {
  heroIllustrationSVG,
  landmarkIconSVG,
  treasureChestSVG,
  uiIconSVG,
} from './illustrations.ts';
import {
  FULL_SCORE,
  HINT_COST,
  LEVELS,
  MAX_TOTAL_SCORE,
  PASS_SCORE,
  SECONDS_PER_QUESTION,
  TOTAL_KEYS,
  getLevelById,
} from './levels.ts';
import { createNavigator } from './navigation.ts';
import { createQuizSession, type AnswerOutcome, type QuizSession } from './quiz.ts';
import {
  applyLevelResult,
  getLevelStatus,
  getTotalBestScore,
  getTotalKeys,
} from './scoring.ts';
import {
  hasSavedProgress,
  loadGameState,
  resetGameState,
  saveGameState,
} from './storage.ts';
import { createQuestionTimer } from './timer.ts';
import type { LevelId, OptionIndex, SavedGameState } from './types.ts';

const OPTION_LETTERS: readonly string[] = ['ก', 'ข', 'ค', 'ง'];

function $<T extends HTMLElement = HTMLElement>(id: string): T {
  const el = document.getElementById(id);
  if (!el) {
    throw new Error(`Missing required element #${id}`);
  }
  return el as T;
}

let gameState: SavedGameState = loadGameState();
let activeSession: QuizSession | null = null;
let lastPlayedLevelId: LevelId = 1;

const timer = createQuestionTimer({
  onTick: (secondsLeft, ratio) => {
    const label = $('quiz-timer-text');
    const bar = $('quiz-timer-bar');
    const box = $('quiz-timer-box');

    label.textContent = `${String(secondsLeft).padStart(2, '0')} วินาที`;
    bar.style.transform = `scaleX(${ratio.toFixed(4)})`;

    const urgent = secondsLeft <= 5;
    box.classList.toggle('is-urgent', urgent);
    bar.classList.toggle('is-urgent', urgent);
  },
  onExpire: () => {
    if (!activeSession) return;
    const outcome = activeSession.timeout();
    if (outcome) {
      applyOutcomeToQuizUI(outcome);
    }
  },
});

const navigator = createNavigator(() => {
  timer.stop();
});

function syncTopTelemetry(): void {
  const keys = getTotalKeys(gameState);
  $('header-keys').textContent = `${keys}/${TOTAL_KEYS}`;
  $('header-coins').textContent = String(gameState.coins);
}

/* ---------------------------------------------------------
 * 1. HOME PAGE
 * --------------------------------------------------------- */
function renderHomePage(): void {
  syncTopTelemetry();
  const hasProgress = hasSavedProgress(gameState);

  const continueBtn = $<HTMLButtonElement>('btn-continue');
  const confirmBox = $('home-reset-confirm');
  const startBtn = $<HTMLButtonElement>('btn-start-adventure');

  continueBtn.hidden = !hasProgress;
  confirmBox.hidden = true;
  startBtn.hidden = false;

  const keys = getTotalKeys(gameState);
  const totalScore = getTotalBestScore(gameState);
  $('home-status-summary').textContent = hasProgress
    ? `ความคืบหน้าล่าสุด: กุญแจ ${keys}/${TOTAL_KEYS} ดอก · คะแนนรวม ${totalScore}/${MAX_TOTAL_SCORE} · เหรียญ ${gameState.coins}`
    : `ภารกิจทั้งหมด ${TOTAL_KEYS} ด่าน · สะสมกุญแจให้ครบเพื่อไขหีบสมบัติแห่งธรรม`;
}

function setupHomePage(): void {
  $('hero-illustration').innerHTML = heroIllustrationSVG();

  const startBtn = $<HTMLButtonElement>('btn-start-adventure');
  const continueBtn = $<HTMLButtonElement>('btn-continue');
  const confirmBox = $('home-reset-confirm');
  const confirmResetBtn = $<HTMLButtonElement>('btn-confirm-reset');
  const cancelResetBtn = $<HTMLButtonElement>('btn-cancel-reset');

  startBtn.addEventListener('click', () => {
    if (hasSavedProgress(gameState)) {
      startBtn.hidden = true;
      confirmBox.hidden = false;
      return;
    }
    gameState = {
      ...resetGameState(),
      hasStarted: true,
    };
    saveGameState(gameState);
    renderMapPage();
    navigator.goTo('map');
  });

  confirmResetBtn.addEventListener('click', () => {
    gameState = {
      ...resetGameState(),
      hasStarted: true,
    };
    saveGameState(gameState);
    renderMapPage();
    navigator.goTo('map');
  });

  cancelResetBtn.addEventListener('click', () => {
    confirmBox.hidden = true;
    startBtn.hidden = false;
  });

  continueBtn.addEventListener('click', () => {
    renderMapPage();
    navigator.goTo('map');
  });
}

/* ---------------------------------------------------------
 * 2. MAP PAGE
 * --------------------------------------------------------- */
function renderMapPage(): void {
  syncTopTelemetry();

  const totalKeys = getTotalKeys(gameState);
  const totalBestScore = getTotalBestScore(gameState);

  $('map-keys-value').textContent = `${totalKeys} / ${TOTAL_KEYS}`;
  $('map-score-value').textContent = `${totalBestScore} / ${MAX_TOTAL_SCORE}`;
  $('map-coins-value').textContent = String(gameState.coins);

  const victoryBanner = $('map-victory-banner');
  const openChestBtn = $<HTMLButtonElement>('btn-map-open-chest');
  const allKeysCollected = totalKeys >= TOTAL_KEYS;
  victoryBanner.hidden = !allKeysCollected;
  openChestBtn.disabled = !allKeysCollected;

  const grid = $('map-levels-grid');
  grid.replaceChildren();

  for (const level of LEVELS) {
    const progress = gameState.levels[level.id];
    const status = getLevelStatus(gameState, level.id);
    const isLocked = status === 'locked';

    const card = document.createElement('article');
    card.className = `level-cell status-${status}`;

    const statusLabel =
      status === 'completed'
        ? 'ผ่านด่านแล้ว'
        : status === 'unlocked'
          ? 'ปลดล็อกแล้ว'
          : 'ล็อกอยู่';

    const statusIcon =
      status === 'completed'
        ? uiIconSVG('check', 14)
        : status === 'unlocked'
          ? uiIconSVG('compass', 14)
          : uiIconSVG('lock', 14);

    const keyLabel = progress.keyEarned ? 'ได้รับกุญแจแล้ว' : 'ยังไม่ได้รับกุญแจ';

    card.innerHTML = `
      <div class="level-cell-top">
        <span class="level-code">ด่านที่ 0${level.id}</span>
        <span class="level-status-badge status-${status}">
          ${statusIcon}
          <span>${statusLabel}</span>
        </span>
      </div>
      <div class="level-landmark-row">
        <div class="level-landmark-icon">${landmarkIconSVG(level.landmark)}</div>
        <div class="level-heading-group">
          <h3 class="level-name">${level.name}</h3>
          <p class="level-subtitle">${level.subtitle}</p>
        </div>
      </div>
      <dl class="level-meta">
        <div class="level-meta-item">
          <dt>คะแนนสูงสุด</dt>
          <dd class="mono-num">${progress.bestScore} / ${FULL_SCORE}</dd>
        </div>
        <div class="level-meta-item">
          <dt>กุญแจด่านนี้</dt>
          <dd class="level-key-status ${progress.keyEarned ? 'is-earned' : ''}">
            ${uiIconSVG('key', 14)}
            <span>${keyLabel}</span>
          </dd>
        </div>
      </dl>
    `;

    const actionBtn = document.createElement('button');
    actionBtn.type = 'button';
    actionBtn.className = isLocked ? 'btn btn-muted w-full' : 'btn btn-primary w-full';
    actionBtn.disabled = isLocked;

    if (isLocked) {
      actionBtn.innerHTML = `${uiIconSVG('lock', 16)}<span>ผ่านด่านที่ ${level.id - 1} เพื่อปลดล็อก</span>`;
    } else {
      const label = status === 'completed' ? 'เล่นทบทวนด่านนี้' : 'เข้าสู่ด่านนี้';
      actionBtn.innerHTML = `<span>${label}</span>${uiIconSVG('arrowRight', 16)}`;
      actionBtn.addEventListener('click', () => {
        startLevelQuiz(level.id);
      });
    }

    card.append(actionBtn);
    grid.append(card);
  }
}

function setupMapPage(): void {
  $<HTMLButtonElement>('btn-map-back-home').addEventListener('click', () => {
    renderHomePage();
    navigator.goTo('home');
  });

  $<HTMLButtonElement>('btn-map-open-chest').addEventListener('click', () => {
    if (getTotalKeys(gameState) < TOTAL_KEYS) return;
    renderVictoryPage();
    navigator.goTo('victory');
  });
}

/* ---------------------------------------------------------
 * 3. QUIZ PAGE
 * --------------------------------------------------------- */
function startLevelQuiz(levelId: LevelId): void {
  lastPlayedLevelId = levelId;
  activeSession = createQuizSession(levelId);

  const level = getLevelById(levelId);
  $('quiz-level-label').textContent = `ด่านที่ 0${level.id} · ${level.name}`;
  syncQuizHud();

  navigator.goTo('quiz');

  if (activeSession.isEmpty()) {
    timer.stop();
    $('quiz-empty-state').hidden = false;
    $('quiz-active-panel').hidden = true;
    $('quiz-empty-level-name').textContent = level.name;
    return;
  }

  $('quiz-empty-state').hidden = true;
  $('quiz-active-panel').hidden = false;
  renderCurrentQuestion();
}

function syncQuizHud(): void {
  syncTopTelemetry();
  if (!activeSession) return;

  const qNum = activeSession.isEmpty() ? 0 : activeSession.getCurrentIndex() + 1;
  $('quiz-progress-text').textContent = `ข้อที่ ${qNum} / ${activeSession.totalQuestions}`;
  $('quiz-score-text').textContent = `${activeSession.getScore()} คะแนน`;
  $('quiz-coins-text').textContent = `${gameState.coins} เหรียญ`;
}

function renderCurrentQuestion(): void {
  if (!activeSession) return;
  const question = activeSession.getCurrentQuestion();
  if (!question) return;

  syncQuizHud();

  $('quiz-question-text').textContent = question.question;

  const hintBox = $('quiz-hint-box');
  hintBox.hidden = true;
  $('quiz-hint-text').textContent = '';

  const feedbackBox = $('quiz-feedback-box');
  feedbackBox.hidden = true;
  feedbackBox.className = 'quiz-feedback-box';
  $('quiz-feedback-status').textContent = '';
  $('quiz-feedback-explanation').textContent = '';

  const hintBtn = $<HTMLButtonElement>('btn-quiz-hint');
  const hasHint = question.hint.trim().length > 0;
  if (!hasHint) {
    hintBtn.disabled = true;
    hintBtn.innerHTML = `${uiIconSVG('lamp', 16)}<span>ยังไม่มีคำใบ้</span>`;
  } else {
    hintBtn.disabled = gameState.coins < HINT_COST;
    hintBtn.innerHTML = `${uiIconSVG('lamp', 16)}<span>ใช้คำใบ้ (${HINT_COST} เหรียญ)</span>`;
  }

  const confirmBtn = $<HTMLButtonElement>('btn-quiz-confirm');
  confirmBtn.hidden = false;
  confirmBtn.disabled = true;

  const nextBtn = $<HTMLButtonElement>('btn-quiz-next');
  nextBtn.hidden = true;

  const optionsGrid = $('quiz-options-grid');
  optionsGrid.replaceChildren();

  question.options.forEach((optText, idx) => {
    const optionIndex = idx as OptionIndex;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'option-btn';
    btn.dataset.optionIndex = String(optionIndex);
    btn.innerHTML = `
      <span class="option-letter">${OPTION_LETTERS[optionIndex]}</span>
      <span class="option-text">${optText}</span>
    `;

    btn.addEventListener('click', () => {
      if (!activeSession || activeSession.isQuestionAnswered()) return;
      if (!activeSession.selectOption(optionIndex)) return;

      optionsGrid
        .querySelectorAll<HTMLButtonElement>('.option-btn')
        .forEach((node) => {
          const isSelected = node.dataset.optionIndex === String(optionIndex);
          node.classList.toggle('is-selected', isSelected);
          node.setAttribute('aria-pressed', String(isSelected));
        });

      confirmBtn.disabled = false;
    });

    optionsGrid.append(btn);
  });

  timer.start(SECONDS_PER_QUESTION);
}

function applyOutcomeToQuizUI(outcome: AnswerOutcome): void {
  timer.stop();
  if (!activeSession) return;

  if (outcome.coinsAwarded > 0) {
    gameState = {
      ...gameState,
      hasStarted: true,
      coins: gameState.coins + outcome.coinsAwarded,
    };
    saveGameState(gameState);
  }

  syncQuizHud();

  const optionBtns = document.querySelectorAll<HTMLButtonElement>('#quiz-options-grid .option-btn');
  optionBtns.forEach((btn) => {
    btn.disabled = true;
    const idx = Number(btn.dataset.optionIndex) as OptionIndex;
    btn.classList.remove('is-selected');
    if (idx === outcome.correctIndex) {
      btn.classList.add('is-correct');
    } else if (idx === outcome.selectedOptionIndex && !outcome.isCorrect) {
      btn.classList.add('is-wrong');
    }
  });

  const feedbackBox = $('quiz-feedback-box');
  feedbackBox.hidden = false;
  feedbackBox.className = `quiz-feedback-box ${outcome.isCorrect ? 'is-correct' : 'is-wrong'}`;

  if (outcome.isTimeout) {
    $('quiz-feedback-status').textContent = `หมดเวลา — คำตอบที่ถูกต้องคือข้อ ${OPTION_LETTERS[outcome.correctIndex]}`;
  } else if (outcome.isCorrect) {
    $('quiz-feedback-status').textContent = `ถูกต้อง! ได้รับ +${outcome.pointsAwarded} คะแนน และ +${outcome.coinsAwarded} เหรียญ`;
  } else {
    $('quiz-feedback-status').textContent = `ยังไม่ถูกต้อง — คำตอบที่ถูกต้องคือข้อ ${OPTION_LETTERS[outcome.correctIndex]}`;
  }

  const question = activeSession.getCurrentQuestion();
  const trimmedExplanation = outcome.explanation.trim();
  $('quiz-feedback-explanation').textContent = trimmedExplanation.length > 0
    ? trimmedExplanation
    : question
      ? `คำตอบที่ถูกต้อง: ${question.options[outcome.correctIndex]}`
      : '';

  $<HTMLButtonElement>('btn-quiz-hint').disabled = true;
  $<HTMLButtonElement>('btn-quiz-confirm').hidden = true;

  const nextBtn = $<HTMLButtonElement>('btn-quiz-next');
  nextBtn.hidden = false;
  const isLast = activeSession.getCurrentIndex() + 1 >= activeSession.totalQuestions;
  nextBtn.innerHTML = isLast
    ? `<span>ดูสรุปผลคะแนน</span>${uiIconSVG('arrowRight', 16)}`
    : `<span>ข้อถัดไป</span>${uiIconSVG('arrowRight', 16)}`;
}

function finishQuizSession(): void {
  timer.stop();
  if (!activeSession) return;

  const applied = applyLevelResult(
    gameState,
    activeSession.levelId,
    activeSession.getScore(),
    activeSession.getCorrectCount(),
    activeSession.getWrongCount(),
    activeSession.getCoinsEarned()
  );

  gameState = applied.nextState;
  saveGameState(gameState);

  renderResultPage(applied.summary);
  navigator.goTo('result');
}

function setupQuizPage(): void {
  $<HTMLButtonElement>('btn-quiz-back-map').addEventListener('click', () => {
    timer.stop();
    activeSession = null;
    renderMapPage();
    navigator.goTo('map');
  });

  $<HTMLButtonElement>('btn-empty-back-map').addEventListener('click', () => {
    timer.stop();
    activeSession = null;
    renderMapPage();
    navigator.goTo('map');
  });

  $<HTMLButtonElement>('btn-quiz-hint').addEventListener('click', () => {
    if (!activeSession) return;
    const outcome = activeSession.useHint(gameState.coins);
    if (!outcome.ok) {
      if (outcome.reason === 'insufficient_coins') {
        $('quiz-hint-box').hidden = false;
        $('quiz-hint-text').textContent = `เหรียญไม่เพียงพอ (ต้องใช้ ${HINT_COST} เหรียญ)`;
      }
      return;
    }

    gameState = {
      ...gameState,
      hasStarted: true,
      coins: Math.max(0, gameState.coins - outcome.cost),
    };
    saveGameState(gameState);
    syncQuizHud();

    $('quiz-hint-box').hidden = false;
    $('quiz-hint-text').textContent = outcome.hint;
    $<HTMLButtonElement>('btn-quiz-hint').disabled = true;
  });

  $<HTMLButtonElement>('btn-quiz-confirm').addEventListener('click', () => {
    if (!activeSession || activeSession.isQuestionAnswered()) return;
    const outcome = activeSession.confirmAnswer();
    if (!outcome) return;
    applyOutcomeToQuizUI(outcome);
  });

  $<HTMLButtonElement>('btn-quiz-next').addEventListener('click', () => {
    if (!activeSession) return;
    const hasMore = activeSession.nextQuestion();
    if (hasMore) {
      renderCurrentQuestion();
    } else {
      finishQuizSession();
    }
  });

  window.addEventListener('pagehide', () => {
    timer.stop();
  });
}

/* ---------------------------------------------------------
 * 4. RESULT PAGE
 * --------------------------------------------------------- */
function renderResultPage(summary: ReturnType<typeof applyLevelResult>['summary']): void {
  syncTopTelemetry();
  const level = getLevelById(summary.levelId);

  $('result-level-name').textContent = `ด่านที่ 0${level.id} · ${level.name}`;

  const statusBadge = $('result-status-badge');
  const statusHeading = $('result-heading');
  const statusNote = $('result-note');

  if (summary.passed) {
    statusBadge.className = 'result-badge is-pass';
    statusBadge.textContent = 'ผ่านด่านสำเร็จ';
    statusHeading.textContent = 'ยินดีด้วย คุณผ่านภารกิจนี้แล้ว';
    statusNote.textContent = summary.nextLevelUnlocked
      ? `ปลดล็อกด่านที่ 0${summary.nextLevelUnlocked} (${getLevelById(summary.nextLevelUnlocked).name}) เรียบร้อยแล้ว`
      : `ทำคะแนนได้ถึงเกณฑ์ผ่าน (${PASS_SCORE} คะแนนขึ้นไป)`;
  } else {
    statusBadge.className = 'result-badge is-fail';
    statusBadge.textContent = 'ยังไม่ผ่านเกณฑ์';
    statusHeading.textContent = 'ลองใหม่อีกครั้งเพื่อเก็บกุญแจ';
    statusNote.textContent = `ต้องทำคะแนนได้อย่างน้อย ${PASS_SCORE} คะแนนจากเต็ม ${FULL_SCORE} คะแนนจึงจะผ่านด่าน`;
  }

  $('result-score-value').textContent = `${summary.score} / ${FULL_SCORE}`;
  $('result-correct-value').textContent = String(summary.correctCount);
  $('result-wrong-value').textContent = String(summary.wrongCount);
  $('result-coins-value').textContent = `+${summary.coinsEarned}`;
  $('result-best-value').textContent = `${summary.bestScore} / ${FULL_SCORE}`;

  const keyBox = $('result-key-box');
  keyBox.classList.toggle('is-earned', summary.passed);
  if (summary.keyNewlyEarned) {
    $('result-key-title').textContent = 'ได้รับกุญแจใหม่ 1 ดอก';
    $('result-key-desc').textContent = `สะสมกุญแจครบ ${summary.totalKeys} / ${TOTAL_KEYS} ดอกแล้ว`;
  } else if (summary.passed) {
    $('result-key-title').textContent = 'กุญแจประจำด่านนี้ถูกเก็บแล้ว';
    $('result-key-desc').textContent = `แต่ละด่านรับกุญแจได้ 1 ดอก (สะสมทั้งหมด ${summary.totalKeys} / ${TOTAL_KEYS} ดอก)`;
  } else {
    $('result-key-title').textContent = 'ยังไม่ได้รับกุญแจประจำด่าน';
    $('result-key-desc').textContent = `สะสมทั้งหมด ${summary.totalKeys} / ${TOTAL_KEYS} ดอก`;
  }

  const replayBtn = $<HTMLButtonElement>('btn-result-replay');
  replayBtn.hidden = summary.passed;

  const victoryBtn = $<HTMLButtonElement>('btn-result-victory');
  victoryBtn.hidden = summary.totalKeys < TOTAL_KEYS;
}

function setupResultPage(): void {
  $<HTMLButtonElement>('btn-result-back-map').addEventListener('click', () => {
    renderMapPage();
    navigator.goTo('map');
  });

  $<HTMLButtonElement>('btn-result-replay').addEventListener('click', () => {
    startLevelQuiz(lastPlayedLevelId);
  });

  $<HTMLButtonElement>('btn-result-victory').addEventListener('click', () => {
    if (getTotalKeys(gameState) < TOTAL_KEYS) return;
    renderVictoryPage();
    navigator.goTo('victory');
  });
}

/* ---------------------------------------------------------
 * 5. VICTORY PAGE
 * --------------------------------------------------------- */
function renderVictoryPage(): void {
  syncTopTelemetry();

  const totalKeys = getTotalKeys(gameState);
  const totalScore = getTotalBestScore(gameState);
  const canOpen = totalKeys >= TOTAL_KEYS;

  const chestStage = $('victory-chest-stage');
  chestStage.classList.toggle('is-opened', gameState.chestOpened && canOpen);
  chestStage.classList.toggle('is-ready', canOpen && !gameState.chestOpened);

  $('victory-keys-count').textContent = `${totalKeys} / ${TOTAL_KEYS}`;
  $('victory-score-count').textContent = `${totalScore} / ${MAX_TOTAL_SCORE}`;
  $('victory-coins-count').textContent = String(gameState.coins);

  const openBtn = $<HTMLButtonElement>('btn-open-chest');
  const congratsBox = $('victory-congrats-box');

  if (gameState.chestOpened && canOpen) {
    openBtn.hidden = true;
    congratsBox.hidden = false;
    $('victory-subtitle').textContent =
      'หีบสมบัติแห่งธรรมถูกเปิดออกแล้ว ขอแสดงความยินดีกับนักผจญภัยผู้พิชิตทั้ง 6 ด่าน';
  } else if (canOpen) {
    openBtn.hidden = false;
    openBtn.disabled = false;
    congratsBox.hidden = true;
    $('victory-subtitle').textContent =
      'คุณสะสมกุญแจครบทั้ง 6 ดอกแล้ว กดที่หีบสมบัติหรือปุ่มด้านล่างเพื่อไขหีบสมบัติแห่งธรรม';
  } else {
    openBtn.hidden = false;
    openBtn.disabled = true;
    congratsBox.hidden = true;
    $('victory-subtitle').textContent =
      `ต้องสะสมกุญแจให้ครบ ${TOTAL_KEYS} ดอกก่อนจึงจะเปิดหีบสมบัติแห่งธรรมได้`;
  }
}

function openTreasureChest(): void {
  if (getTotalKeys(gameState) < TOTAL_KEYS) return;
  if (gameState.chestOpened) return;

  gameState = {
    ...gameState,
    hasStarted: true,
    chestOpened: true,
  };
  saveGameState(gameState);

  const chestStage = $('victory-chest-stage');
  chestStage.classList.remove('is-ready');
  chestStage.classList.add('is-opened');

  $<HTMLButtonElement>('btn-open-chest').hidden = true;
  $('victory-congrats-box').hidden = false;
  $('victory-subtitle').textContent =
    'หีบสมบัติแห่งธรรมถูกเปิดออกแล้ว ขอแสดงความยินดีกับนักผจญภัยผู้พิชิตทั้ง 6 ด่าน';
}

function setupVictoryPage(): void {
  const chestStage = $('victory-chest-stage');
  chestStage.innerHTML = treasureChestSVG();

  chestStage.addEventListener('click', openTreasureChest);
  chestStage.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openTreasureChest();
    }
  });

  $<HTMLButtonElement>('btn-open-chest').addEventListener('click', openTreasureChest);

  $<HTMLButtonElement>('btn-victory-back-home').addEventListener('click', () => {
    renderHomePage();
    navigator.goTo('home');
  });
}

/* ---------------------------------------------------------
 * INITIALIZE APPLICATION
 * --------------------------------------------------------- */
function init(): void {
  setupHomePage();
  setupMapPage();
  setupQuizPage();
  setupResultPage();
  setupVictoryPage();

  renderHomePage();
  navigator.goTo('home');
}

init();

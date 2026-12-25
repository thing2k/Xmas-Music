/**
 * Persistent state, lightweight SM-2 spaced repetition, and custom song/pack storage.
 */
(function () {
  const STORAGE_KEY = 'chartspin_uk_state_v1';
  const DAY_MS = 24 * 60 * 60 * 1000;

  const DEFAULT_SETTINGS = {
    theme: 'dark',
    sound: true,
    snow: true,
    autoPlay: true,
    sessionLength: 10
  };

  function defaultState() {
    return {
      progress: {}, // { [songId]: { attempts, exactHits, closeHits, totalAbsError, streak, ease, intervalDays, nextDue, lastResult, lastAnsweredAt } }
      stats: {
        sessionsCompleted: 0,
        totalQuestions: 0,
        totalExact: 0,
        totalClose: 0,
        bestStreak: 0,
        currentStreak: 0
      },
      customSongs: [], // added to active pack or saved in custom pack
      settings: { ...DEFAULT_SETTINGS }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return {
        ...defaultState(),
        ...parsed,
        stats: { ...defaultState().stats, ...(parsed.stats || {}) },
        settings: { ...DEFAULT_SETTINGS, ...(parsed.settings || {}) },
        progress: parsed.progress || {},
        customSongs: Array.isArray(parsed.customSongs) ? parsed.customSongs : []
      };
    } catch {
      return defaultState();
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }

  function getSongProgress(state, songId) {
    return (
      state.progress[songId] || {
        attempts: 0,
        exactHits: 0,
        closeHits: 0,
        totalAbsError: 0,
        streak: 0,
        ease: 2.5,
        intervalDays: 0,
        nextDue: 0,
        lastResult: null,
        lastAnsweredAt: 0
      }
    );
  }

  /**
   * Quality score:
   * 5 = exact year hit (or correct trivia/duel)
   * 3 = close guess (±1–2 years)
   * 1 = miss (>2 years or wrong choice)
   */
  function recordAnswer(state, songId, { quality, absError = 0, exact = false, close = false }) {
    const p = { ...getSongProgress(state, songId) };
    const now = Date.now();

    p.attempts += 1;
    p.totalAbsError += absError;
    p.lastAnsweredAt = now;

    if (exact) {
      p.exactHits += 1;
      p.streak += 1;
      p.lastResult = 'exact';
    } else if (close) {
      p.closeHits += 1;
      p.streak = Math.max(0, p.streak);
      p.lastResult = 'close';
    } else {
      p.streak = 0;
      p.lastResult = 'miss';
    }

    // SM-2 lite scheduling
    if (quality < 3) {
      p.intervalDays = 0.05; // review again very soon (~1h / prioritized)
      p.ease = Math.max(1.3, p.ease - 0.2);
    } else if (p.intervalDays < 1) {
      p.intervalDays = quality === 5 ? 1.5 : 0.5;
    } else if (p.intervalDays < 4) {
      p.intervalDays = quality === 5 ? 4 : 2;
    } else {
      p.intervalDays = Math.min(90, Math.round(p.intervalDays * p.ease * (quality === 5 ? 1 : 0.7)));
    }

    if (quality >= 3) {
      p.ease = Math.min(3.2, Math.max(1.3, p.ease + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))));
    }

    p.nextDue = now + p.intervalDays * DAY_MS;
    state.progress[songId] = p;

    // Update global stats
    state.stats.totalQuestions += 1;
    if (exact) {
      state.stats.totalExact += 1;
      state.stats.currentStreak += 1;
    } else if (close) {
      state.stats.totalClose += 1;
      // close guess preserves streak without breaking it
    } else {
      state.stats.currentStreak = 0;
    }
    if (state.stats.currentStreak > state.stats.bestStreak) {
      state.stats.bestStreak = state.stats.currentStreak;
    }

    saveState(state);
    return p;
  }

  function markMastered(state, songId, mastered) {
    const p = { ...getSongProgress(state, songId) };
    if (mastered) {
      p.attempts = Math.max(p.attempts, 3);
      p.exactHits = Math.max(p.exactHits, 3);
      p.streak = Math.max(p.streak, 3);
      p.intervalDays = 30;
      p.nextDue = Date.now() + 30 * DAY_MS;
      p.lastResult = 'exact';
    } else {
      p.streak = 0;
      p.intervalDays = 0;
      p.nextDue = 0;
      p.lastResult = null;
    }
    state.progress[songId] = p;
    saveState(state);
  }

  function getMastery(progress) {
    if (!progress || progress.attempts === 0) return 'new';
    if (progress.streak >= 3 && progress.intervalDays >= 4) return 'mastered';
    if (progress.exactHits >= 1 || progress.closeHits >= 2) return 'familiar';
    return 'learning';
  }

  function isDue(progress) {
    if (!progress || progress.attempts === 0) return true;
    return Date.now() >= progress.nextDue;
  }

  function resetProgress(state) {
    state.progress = {};
    state.stats = defaultState().stats;
    saveState(state);
  }

  window.ChartStorage = {
    loadState,
    saveState,
    getSongProgress,
    recordAnswer,
    markMastered,
    getMastery,
    isDue,
    resetProgress
  };
})();

/**
 * storage.js - LocalStorage Manager for CBT System
 * Handles all persistent data: quiz state, answers, timer, theme
 */

const STORAGE_KEYS = {
  SESSION: 'cbt_session',
  ANSWERS: 'cbt_answers',
  TIMER:   'cbt_timer',
  CURRENT: 'cbt_current_q',
  THEME:   'cbt_theme',
  QUESTIONS: 'cbt_questions',
};

const Storage = {

  /* ── Theme ── */
  getTheme() {
    return localStorage.getItem(STORAGE_KEYS.THEME) || 'light';
  },
  setTheme(theme) {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  },

  /* ── Session ── */
  saveSession(data) {
    localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(data));
  },
  getSession() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.SESSION);
      return raw ? JSON.parse(raw) : null;
    } catch { return null; }
  },
  clearSession() {
    Object.values(STORAGE_KEYS).forEach(k => {
      if (k !== STORAGE_KEYS.THEME) localStorage.removeItem(k);
    });
  },

  /* ── Answers ── */
  saveAnswers(answers) {
    localStorage.setItem(STORAGE_KEYS.ANSWERS, JSON.stringify(answers));
  },
  getAnswers() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.ANSWERS);
      return raw ? JSON.parse(raw) : {};
    } catch { return {}; }
  },
  saveAnswer(index, value) {
    const answers = this.getAnswers();
    answers[index] = value;
    this.saveAnswers(answers);
  },

  /* ── Timer ── */
  saveTimer(secondsLeft) {
    localStorage.setItem(STORAGE_KEYS.TIMER, String(secondsLeft));
  },
  getTimer() {
    const raw = localStorage.getItem(STORAGE_KEYS.TIMER);
    return raw !== null ? parseInt(raw, 10) : null;
  },

  /* ── Current Question ── */
  saveCurrent(index) {
    localStorage.setItem(STORAGE_KEYS.CURRENT, String(index));
  },
  getCurrent() {
    const raw = localStorage.getItem(STORAGE_KEYS.CURRENT);
    return raw !== null ? parseInt(raw, 10) : 0;
  },

  /* ── Questions (for refresh persistence) ── */
  saveQuestions(questions) {
    try {
      localStorage.setItem(STORAGE_KEYS.QUESTIONS, JSON.stringify(questions));
    } catch(e) {
      console.warn('Could not save questions to localStorage (too large):', e);
    }
  },
  getQuestions() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.QUESTIONS);
      return raw ? JSON.parse(raw) : null;
    } catch { return null; }
  },

  /* ── Check active session ── */
  hasActiveSession() {
    return !!this.getSession() && !!this.getQuestions();
  },
};

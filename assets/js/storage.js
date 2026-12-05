const Storage = {
  KEY: 'cbt_session_v2',
  THEME_KEY: 'cbt_theme',

  available() {
    try {
      const key = '__cbt_check';
      localStorage.setItem(key, '1');
      localStorage.removeItem(key);
      return true;
    } catch {
      return false;
    }
  },

  getTheme() {
    try { return localStorage.getItem(this.THEME_KEY) === 'dark' ? 'dark' : 'light'; }
    catch { return 'light'; }
  },

  setTheme(theme) {
    try { localStorage.setItem(this.THEME_KEY, theme); return true; }
    catch { return false; }
  },

  saveSession(session) {
    try {
      session.updatedAt = Date.now();
      localStorage.setItem(this.KEY, JSON.stringify(session));
      return true;
    } catch (error) {
      console.error('Gagal menyimpan sesi CBT:', error);
      return false;
    }
  },

  getSession() {
    try {
      const raw = localStorage.getItem(this.KEY);
      if (!raw) return null;
      const session = JSON.parse(raw);
      return this.isValidSession(session) ? session : null;
    } catch (error) {
      console.warn('Data sesi rusak atau tidak dapat dibaca:', error);
      return null;
    }
  },

  clearSession() {
    try { localStorage.removeItem(this.KEY); return true; }
    catch { return false; }
  },

  isValidSession(session) {
    return !!session &&
      typeof session.id === 'string' &&
      Array.isArray(session.questions) &&
      session.questions.length >= 1 &&
      session.questions.length <= 200 &&
      session.questions.every(q => q && typeof q.soal === 'string' && q.options && typeof q.options.A === 'string') &&
      session.answers && typeof session.answers === 'object' &&
      Number.isFinite(session.startTime) &&
      Number.isFinite(session.deadline) &&
      Number.isFinite(session.durationMinutes) &&
      ['ready', 'in_progress', 'submitted', 'expired'].includes(session.status);
  },

  hasActiveSession() {
    const session = this.getSession();
    return !!session && ['ready', 'in_progress'].includes(session.status);
  },
};

/**
 * quiz.js - Core Quiz Engine for CBT System
 * Handles: state, timer, navigation, scoring, rendering
 */

const Quiz = {
  // State
  questions: [],
  answers: {},
  currentIndex: 0,
  totalSeconds: 60 * 60, // 60 minutes
  secondsLeft: 0,
  timerInterval: null,
  isFinished: false,
  startTime: null,
  endTime: null,
  sessionData: null,

  /* ────────────────────────────────────────
     INITIALIZATION
  ──────────────────────────────────────── */

  /**
   * Start a new quiz session
   */
  start(questions, sessionData) {
    this.questions = questions;
    this.answers = {};
    this.currentIndex = 0;
    this.secondsLeft = this.totalSeconds;
    this.isFinished = false;
    this.sessionData = sessionData;
    this.startTime = Date.now();

    Storage.clearSession();
    Storage.saveSession({ ...sessionData, startTime: this.startTime });
    Storage.saveQuestions(questions);
    Storage.saveAnswers({});
    Storage.saveCurrent(0);
    Storage.saveTimer(this.secondsLeft);

    this._render();
    this._startTimer();
  },

  /**
   * Resume from localStorage (after browser refresh)
   */
  resume() {
    const session = Storage.getSession();
    const questions = Storage.getQuestions();
    if (!session || !questions) return false;

    this.questions = questions;
    this.answers = Storage.getAnswers();
    this.currentIndex = Storage.getCurrent();
    this.secondsLeft = Storage.getTimer() ?? this.totalSeconds;
    this.isFinished = false;
    this.sessionData = session;
    this.startTime = session.startTime || Date.now();

    if (this.secondsLeft <= 0) {
      this._autoSubmit();
      return true;
    }

    this._render();
    this._startTimer();
    return true;
  },

  /* ────────────────────────────────────────
     TIMER
  ──────────────────────────────────────── */

  _startTimer() {
    if (this.timerInterval) clearInterval(this.timerInterval);
    this._updateTimerDisplay();

    this.timerInterval = setInterval(() => {
      this.secondsLeft--;
      Storage.saveTimer(this.secondsLeft);
      this._updateTimerDisplay();

      if (this.secondsLeft <= 0) {
        clearInterval(this.timerInterval);
        this._autoSubmit();
      }
    }, 1000);
  },

  _stopTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  },

  _updateTimerDisplay() {
    const el = document.getElementById('timer-display');
    const wrap = document.getElementById('timer-wrap');
    if (!el || !wrap) return;

    const mins = Math.floor(this.secondsLeft / 60);
    const secs = this.secondsLeft % 60;
    el.textContent = `${String(mins).padStart(2,'0')}:${String(secs).padStart(2,'0')}`;

    wrap.classList.remove('warning', 'danger');
    if (this.secondsLeft <= 300) wrap.classList.add('danger');    // 5 min
    else if (this.secondsLeft <= 600) wrap.classList.add('warning'); // 10 min
  },

  _autoSubmit() {
    this._stopTimer();
    this.endTime = Date.now();
    Swal.fire({
      icon: 'warning',
      title: 'Waktu Habis!',
      text: 'Ujian otomatis dikumpulkan.',
      confirmButtonText: 'Lihat Hasil',
      allowOutsideClick: false,
      allowEscapeKey: false,
    }).then(() => {
      this._finish();
    });
  },

  /* ────────────────────────────────────────
     NAVIGATION
  ──────────────────────────────────────── */

  goTo(index) {
    if (index < 0 || index >= this.questions.length) return;
    this.currentIndex = index;
    Storage.saveCurrent(index);
    this._renderQuestion();
    this._updateNavButtons();
    this._scrollActiveNav();
  },

  prev() { this.goTo(this.currentIndex - 1); },
  next() { this.goTo(this.currentIndex + 1); },

  /* ────────────────────────────────────────
     ANSWER
  ──────────────────────────────────────── */

  selectAnswer(key) {
    if (this.isFinished) return;
    this.answers[this.currentIndex] = key;
    Storage.saveAnswer(this.currentIndex, key);
    this._renderOptions();
    this._updateNavGrid();
    this._updateProgress();
    this._updateNavSummary();
  },

  /* ────────────────────────────────────────
     FINISH
  ──────────────────────────────────────── */

  attemptFinish() {
    const answered = Object.keys(this.answers).length;
    const total = this.questions.length;
    const unanswered = total - answered;

    const msg = unanswered > 0
      ? `Masih ada <strong>${unanswered}</strong> soal yang belum dijawab.<br>Yakin ingin mengumpulkan?`
      : 'Semua soal telah dijawab. Yakin ingin mengumpulkan ujian?';

    Swal.fire({
      icon: unanswered > 0 ? 'warning' : 'question',
      title: 'Kumpulkan Ujian?',
      html: msg,
      showCancelButton: true,
      confirmButtonText: '✅ Ya, Kumpulkan',
      cancelButtonText: '↩ Kembali',
      allowOutsideClick: false,
    }).then(res => {
      if (res.isConfirmed) {
        this._stopTimer();
        this.endTime = Date.now();
        this._finish();
      }
    });
  },

  _finish() {
    this.isFinished = true;
    this._stopTimer();
    const elapsed = this.endTime
      ? Math.floor((this.endTime - this.startTime) / 1000)
      : this.totalSeconds - this.secondsLeft;

    Result.show(this.questions, this.answers, this.sessionData, elapsed);
    Storage.clearSession();
  },

  /* ────────────────────────────────────────
     RENDERING
  ──────────────────────────────────────── */

  _render() {
    // Header info
    const el = document.getElementById('quiz-peserta-name');
    if (el) el.textContent = this.sessionData?.name || '';

    this._buildNavGrid();
    this._renderQuestion();
    this._updateProgress();
    this._updateNavSummary();
  },

  _buildNavGrid() {
    const grid = document.getElementById('nav-grid');
    if (!grid) return;
    grid.innerHTML = '';
    this.questions.forEach((_, i) => {
      const btn = document.createElement('button');
      btn.className = 'nav-btn';
      btn.textContent = i + 1;
      btn.title = `Soal ${i + 1}`;
      btn.addEventListener('click', () => this.goTo(i));
      btn.id = `nav-btn-${i}`;
      grid.appendChild(btn);
    });
    this._updateNavGrid();
  },

  _updateNavGrid() {
    this.questions.forEach((_, i) => {
      const btn = document.getElementById(`nav-btn-${i}`);
      if (!btn) return;
      btn.className = 'nav-btn';
      if (this.answers[i] !== undefined) btn.classList.add('answered');
      if (i === this.currentIndex) btn.classList.add('active');
    });
  },

  _scrollActiveNav() {
    const btn = document.getElementById(`nav-btn-${this.currentIndex}`);
    if (btn) btn.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  },

  _renderQuestion() {
    const q = this.questions[this.currentIndex];
    if (!q) return;

    // Number badge
    const numEl = document.getElementById('q-number');
    if (numEl) numEl.textContent = `Soal ${this.currentIndex + 1} dari ${this.questions.length}`;

    // Question text
    const textEl = document.getElementById('q-text');
    if (textEl) textEl.textContent = q.soal;

    this._renderOptions();
    this._updateNavButtons();
    this._updateNavGrid();
  },

  _renderOptions() {
    const q = this.questions[this.currentIndex];
    if (!q) return;
    const selected = this.answers[this.currentIndex];
    const container = document.getElementById('q-options');
    if (!container) return;

    container.innerHTML = '';
    ['A', 'B', 'C', 'D'].forEach(key => {
      const item = document.createElement('div');
      item.className = 'option-item' + (selected === key ? ' selected' : '');
      item.innerHTML = `
        <div class="option-key">${key}</div>
        <div class="option-text">${this._escapeHtml(q.options[key])}</div>
      `;
      item.addEventListener('click', () => this.selectAnswer(key));
      container.appendChild(item);
    });
  },

  _updateNavButtons() {
    const prevBtn = document.getElementById('btn-prev');
    const nextBtn = document.getElementById('btn-next');
    if (prevBtn) prevBtn.disabled = this.currentIndex === 0;
    if (nextBtn) nextBtn.disabled = this.currentIndex === this.questions.length - 1;
  },

  _updateProgress() {
    const total = this.questions.length;
    const answered = Object.keys(this.answers).length;
    const pct = total > 0 ? (answered / total) * 100 : 0;
    const bar = document.getElementById('progress-fill');
    if (bar) bar.style.width = pct + '%';
    const pctEl = document.getElementById('progress-pct');
    if (pctEl) pctEl.textContent = `${answered}/${total}`;
  },

  _updateNavSummary() {
    const total = this.questions.length;
    const answered = Object.keys(this.answers).length;
    const el = document.getElementById('nav-answered-count');
    if (el) el.textContent = answered;
    const el2 = document.getElementById('nav-total-count');
    if (el2) el2.textContent = total;
  },

  _escapeHtml(str) {
    if (typeof str !== 'string') return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  },
};

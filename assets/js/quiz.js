const Quiz = {
  questions: [],
  answers: {},
  currentIndex: 0,
  startTime: null,
  deadline: null,
  durationMinutes: 60,
  status: 'ready',
  settings: null,
  fileName: '',
  interval: null,
  finishing: false,

  start(questions, settings, fileName) {
    this.questions = questions;
    this.answers = {};
    this.currentIndex = 0;
    this.durationMinutes = settings.durationMinutes;
    this.settings = settings;
    this.fileName = fileName;
    this.startTime = Date.now();
    this.deadline = this.startTime + this.durationMinutes * 60 * 1000;
    this.status = 'in_progress';
    this.finishing = false;

    const session = {
      id: `cbt-${this.startTime}`,
      fileName: this.fileName,
      questions: this.questions,
      answers: this.answers,
      currentIndex: 0,
      durationMinutes: this.durationMinutes,
      startTime: this.startTime,
      deadline: this.deadline,
      status: this.status,
      settings: this.settings,
      submittedAt: null,
    };
    if (!Storage.saveSession(session)) {
      Swal.fire({ icon: 'warning', title: 'Penyimpanan tidak tersedia', text: 'Ujian tetap dapat berjalan, tetapi sesi tidak dapat dipulihkan setelah refresh.' });
    }
    App.showPage('page-quiz');
    this._render();
    this._startTimer();
  },

  resume() {
    const session = Storage.getSession();
    if (!session || !['ready', 'in_progress'].includes(session.status)) return false;
    this.questions = session.questions;
    this.answers = { ...session.answers };
    this.currentIndex = Math.max(0, Math.min(session.currentIndex || 0, this.questions.length - 1));
    this.durationMinutes = session.durationMinutes;
    this.startTime = session.startTime;
    this.deadline = session.deadline;
    this.status = session.status;
    this.settings = session.settings;
    this.fileName = session.fileName || '';
    this.finishing = false;

    if (this.deadline <= Date.now()) {
      this.status = 'expired';
      this._render();
      this._autoSubmit();
      return true;
    }

    App.showPage('page-quiz');
    this._render();
    this._startTimer();
    return true;
  },

  _startTimer() {
    this._stopTimer();
    this._tick();
    this.interval = setInterval(() => this._tick(), 1000);
  },

  _stopTimer() {
    if (this.interval) clearInterval(this.interval);
    this.interval = null;
  },

  _tick() {
    const remaining = Math.max(0, Math.ceil((this.deadline - Date.now()) / 1000));
    this._updateTimerDisplay(remaining);
    if (remaining <= 0) {
      this.status = 'expired';
      this._stopTimer();
      this._autoSubmit();
    }
  },

  _remainingSeconds() {
    return Math.max(0, Math.ceil((this.deadline - Date.now()) / 1000));
  },

  _updateTimerDisplay(remaining) {
    const el = document.getElementById('timer-display');
    const timer = document.getElementById('timer');
    if (!el || !timer) return;
    const minutes = Math.floor(remaining / 60);
    const seconds = remaining % 60;
    el.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    timer.classList.toggle('warning', remaining <= 600 && remaining > 300);
    timer.classList.toggle('danger', remaining <= 300);
  },

  _autoSubmit() {
    if (this.finishing) return;
    Swal.fire({
      icon: 'warning',
      title: 'Waktu habis',
      text: 'Ujian akan dikumpulkan otomatis.',
      confirmButtonText: 'Lihat hasil',
      allowOutsideClick: false,
      allowEscapeKey: false,
    }).then(() => this.finish('expired'));
  },

  attemptFinish() {
    if (this.finishing) return;
    const answered = Object.keys(this.answers).length;
    const unanswered = this.questions.length - answered;
    Swal.fire({
      icon: unanswered ? 'warning' : 'question',
      title: 'Kumpulkan ujian?',
      html: `<strong>${answered}</strong> soal dijawab dan <strong>${unanswered}</strong> soal belum dijawab.`,
      showCancelButton: true,
      confirmButtonText: 'Ya, kumpulkan',
      cancelButtonText: 'Kembali',
      allowOutsideClick: false,
    }).then(result => {
      if (result.isConfirmed) this.finish('submitted');
    });
  },

  finish(status) {
    if (this.finishing) return;
    this.finishing = true;
    this._stopTimer();
    this.status = status;
    const elapsed = Math.min(this.durationMinutes * 60, Math.max(0, Math.floor((Date.now() - this.startTime) / 1000)));
    let correct = 0;
    this.questions.forEach((question, index) => {
      if (this.answers[index] === question.jawaban) correct++;
    });
    const wrong = this.questions.filter((question, index) =>
      this.answers[index] !== undefined && this.answers[index] !== question.jawaban
    ).length;
    const empty = this.questions.length - correct - wrong;
    const score = Math.round(correct / this.questions.length * 100);
    const result = { correct, wrong, empty, score, elapsed, submittedAt: Date.now(), status };

    const session = this._getSessionSnapshot();
    session.status = status;
    session.submittedAt = result.submittedAt;
    session.result = result;
    Storage.saveSession(session);
    App.showResult(result);
  },

  _getSessionSnapshot() {
    const existing = Storage.getSession();
    return {
      id: existing?.id || `cbt-${this.startTime}`,
      fileName: this.fileName,
      questions: this.questions,
      answers: this.answers,
      currentIndex: this.currentIndex,
      durationMinutes: this.durationMinutes,
      startTime: this.startTime,
      deadline: this.deadline,
      status: this.status,
      settings: this.settings,
    };
  },

  selectAnswer(key) {
    if (this.finishing) return;
    this.answers[this.currentIndex] = key;
    const session = this._getSessionSnapshot();
    session.status = 'in_progress';
    session.answers = this.answers;
    if (!Storage.saveSession(session)) App.notifyStorageFailure();
    this._renderOptions();
    this._updateProgress();
  },

  goTo(index) {
    if (index < 0 || index >= this.questions.length) return;
    this.currentIndex = index;
    const session = this._getSessionSnapshot();
    session.status = 'in_progress';
    Storage.saveSession(session);
    this._renderQuestion();
  },

  prev() { this.goTo(this.currentIndex - 1); },
  next() { this.goTo(this.currentIndex + 1); },

  _render() {
    this._buildNav();
    this._renderQuestion();
  },

  _buildNav() {
    const grid = document.getElementById('nav-grid');
    if (!grid) return;
    grid.innerHTML = '';
    this.questions.forEach((_, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'nav-button';
      button.textContent = index + 1;
      button.addEventListener('click', () => {
        this.goTo(index);
        this._closeNav();
      });
      grid.appendChild(button);
    });
    this._updateProgress();
  },

  _renderQuestion() {
    const question = this.questions[this.currentIndex];
    if (!question) return;
    document.getElementById('q-number').textContent = `Soal ${this.currentIndex + 1} dari ${this.questions.length}`;
    const text = document.getElementById('q-text');
    text.textContent = question.soal;
    this._renderOptions();
    document.getElementById('btn-prev').disabled = this.currentIndex === 0;
    const isLast = this.currentIndex === this.questions.length - 1;
    document.getElementById('btn-next').hidden = isLast;
    document.getElementById('submit-exam').hidden = !isLast;
    this._updateProgress();
  },

  _renderOptions() {
    const container = document.getElementById('q-options');
    container.innerHTML = '';
    const question = this.questions[this.currentIndex];
    const selected = this.answers[this.currentIndex];
    ['A', 'B', 'C', 'D'].forEach(key => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = `option-button${selected === key ? ' selected' : ''}`;
      button.setAttribute('aria-pressed', selected === key ? 'true' : 'false');

      const keyElement = document.createElement('span');
      keyElement.className = 'option-key';
      keyElement.textContent = key;
      const textElement = document.createElement('span');
      textElement.className = 'option-text';
      textElement.textContent = question.options[key];
      button.append(keyElement, textElement);
      button.addEventListener('click', () => this.selectAnswer(key));
      container.appendChild(button);
    });
  },

  _updateProgress() {
    const answered = Object.keys(this.answers).filter(key => this.answers[key] !== undefined).length;
    document.getElementById('nav-answered').textContent = answered;
    document.getElementById('nav-total').textContent = this.questions.length;
    document.getElementById('progress-fill').style.width = `${this.questions.length ? answered / this.questions.length * 100 : 0}%`;
    document.querySelectorAll('.nav-button').forEach((button, index) => {
      button.classList.toggle('answered', this.answers[index] !== undefined);
      button.classList.toggle('active', index === this.currentIndex);
    });
  },

  _closeNav() {
    document.getElementById('nav-panel').classList.remove('open');
    document.getElementById('nav-backdrop').classList.remove('open');
  },
};

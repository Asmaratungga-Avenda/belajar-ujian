/**
 * app.js - Main Application Controller for CBT System
 * Manages: page navigation, landing, theme, result rendering, export
 */

/* ════════════════════════════════════════════
   APP STATE
════════════════════════════════════════════ */
const App = {
  loadedQuestions: null,
  loadedFileName: '',
  chart: null,
  excelQuestions: null,
  excelFileName: '',
  selectedSubject: null,
  activeTab: 'preset',

  /* ────────────────────────────────────────
     INIT
  ──────────────────────────────────────── */
  init() {
    this._applyTheme();
    this._bindThemeToggle();
    this._bindLanding();
    this._bindDropZone();
    this._bindModeSelector();
    this._renderPresetSubjects();
    this.switchLandingTab('preset');

    // Check for resumable session
    if (Storage.hasActiveSession()) {
      this._showResumeBanner();
    }
  },

  /* ────────────────────────────────────────
     PAGES
  ──────────────────────────────────────── */
  showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const page = document.getElementById(pageId);
    if (page) {
      page.classList.add('active');
      window.scrollTo(0, 0);
    }
  },

  /* ────────────────────────────────────────
     THEME
  ──────────────────────────────────────── */
  _applyTheme() {
    const theme = Storage.getTheme();
    document.documentElement.setAttribute('data-theme', theme);
    this._updateThemeIcon(theme);
  },

  _bindThemeToggle() {
    const btns = document.querySelectorAll('.theme-toggle-btn');
    if (!btns.length) return;
    
    btns.forEach(btn => {
      btn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        Storage.setTheme(next);
        this._updateThemeIcon(next);

        // Update Chart.js colors if visible
        if (this.chart) {
          this._updateChartTheme();
        }
      });
    });
  },

  _updateThemeIcon(theme) {
    const btns = document.querySelectorAll('.theme-toggle-btn');
    btns.forEach(btn => {
      btn.innerHTML = theme === 'dark' ? '☀️' : '🌙';
      btn.title = theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';
    });
  },

  /* ────────────────────────────────────────
     RESUME SESSION BANNER
  ──────────────────────────────────────── */
  _showResumeBanner() {
    const session = Storage.getSession();
    if (!session) return;

    Swal.fire({
      icon: 'info',
      title: 'Sesi Ujian Ditemukan',
      html: `Terdapat sesi ujian milik <strong>${session.name || 'peserta'}</strong> yang belum selesai.<br>Ingin melanjutkan?`,
      showCancelButton: true,
      confirmButtonText: '▶ Lanjutkan',
      cancelButtonText: '🗑 Mulai Baru',
      allowOutsideClick: false,
    }).then(res => {
      if (res.isConfirmed) {
        this.showPage('page-quiz');
        Quiz.resume();
      } else {
        Storage.clearSession();
      }
    });
  },

  /* ────────────────────────────────────────
     DROP ZONE
  ──────────────────────────────────────── */
  _bindDropZone() {
    const zone = document.getElementById('drop-zone');
    const fileInput = document.getElementById('file-input');
    if (!zone || !fileInput) return;

    // Click to open
    zone.addEventListener('click', () => fileInput.click());

    // File input change
    fileInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        this._handleFile(e.target.files[0]);
      }
    });

    // Drag events
    zone.addEventListener('dragover', (e) => {
      e.preventDefault();
      zone.classList.add('drag-over');
    });
    zone.addEventListener('dragleave', () => zone.classList.remove('drag-over'));
    zone.addEventListener('drop', (e) => {
      e.preventDefault();
      zone.classList.remove('drag-over');
      const file = e.dataTransfer.files[0];
      if (file) this._handleFile(file);
    });
  },

  async _handleFile(file) {
    const zone = document.getElementById('drop-zone');
    const preview = document.getElementById('file-preview');

    // Show loading state
    zone.innerHTML = `
      <span class="drop-icon">⏳</span>
      <div class="drop-zone-text">Memproses file <strong>${this._escHtml(file.name)}</strong>...</div>
    `;

    try {
      const { questions, errors } = await ExcelReader.parse(file);

      this.excelQuestions = questions;
      this.excelFileName = file.name;

      if (this.activeTab === 'custom') {
        this.loadedQuestions = questions;
        this.loadedFileName = file.name;
      }

      // Success state
      zone.innerHTML = `
        <span class="drop-icon">✅</span>
        <div class="drop-zone-text"><strong>${this._escHtml(file.name)}</strong><br>File berhasil dibaca</div>
      `;
      zone.classList.add('success');

      // Show preview
      const firstQ = questions[0];
      preview.innerHTML = `
        <div class="preview-stat">📊 <span>${questions.length} soal</span> berhasil dimuat</div>
        <div class="preview-stat">📝 Preview: <span style="color:var(--text-secondary);font-weight:400">${this._escHtml(firstQ.soal.substring(0, 80))}${firstQ.soal.length > 80 ? '...' : ''}</span></div>
        ${errors.length > 0 ? `<div class="preview-stat">⚠️ <span style="color:var(--yellow-500)">${errors.length} baris dilewati</span></div>` : ''}
      `;
      preview.classList.add('show');
      this._checkStartReady();

      if (errors.length > 0) {
        Swal.fire({
          icon: 'warning',
          title: 'Beberapa baris dilewati',
          html: errors.slice(0, 5).map(e => `<small>• ${e}</small>`).join('<br>') + (errors.length > 5 ? `<br><small>...dan ${errors.length - 5} lainnya</small>` : ''),
          confirmButtonText: 'Lanjutkan',
        });
      }

    } catch (err) {
      // Error state
      zone.innerHTML = `
        <span class="drop-icon">❌</span>
        <div class="drop-zone-text"><strong>Gagal membaca file</strong><br>${this._escHtml(err.message)}</div>
      `;
      zone.classList.remove('success');
      preview.classList.remove('show');
      this.excelQuestions = null;
      this.excelFileName = '';
      if (this.activeTab === 'custom') {
        this.loadedQuestions = null;
        this.loadedFileName = '';
      }
      this._checkStartReady();

      Swal.fire({
        icon: 'error',
        title: 'Error Membaca File',
        text: err.message,
      });
    }
  },

  /* ────────────────────────────────────────
     MODE SELECTOR
  ──────────────────────────────────────── */
  _bindModeSelector() {
    document.querySelectorAll('.mode-option').forEach(opt => {
      opt.addEventListener('click', () => {
        document.querySelectorAll('.mode-option').forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected');
        opt.querySelector('input[type="radio"]').checked = true;
      });
    });
  },

  /* ────────────────────────────────────────
     LANDING FORM
  ──────────────────────────────────────── */
  _bindLanding() {
    const startBtn = document.getElementById('btn-start');
    if (!startBtn) return;

    startBtn.addEventListener('click', () => this._startExam());

    // Enter key & input real-time validation
    const nameInput = document.getElementById('peserta-name');
    if (nameInput) {
      nameInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') this._startExam();
      });
      nameInput.addEventListener('input', () => this._checkStartReady());
    }
  },

  _startExam() {
    const nameInput = document.getElementById('peserta-name');
    const name = nameInput ? nameInput.value.trim() : '';

    if (!name) {
      Swal.fire({ icon: 'warning', title: 'Nama Wajib Diisi', text: 'Masukkan nama peserta sebelum memulai ujian.', confirmButtonText: 'OK' });
      nameInput && nameInput.focus();
      return;
    }

    if (!this.loadedQuestions || this.loadedQuestions.length === 0) {
      const msg = this.activeTab === 'preset'
        ? 'Pilih mata pelajaran terlebih dahulu.'
        : 'Unggah file Excel soal terlebih dahulu.';
      Swal.fire({ icon: 'warning', title: 'Soal Belum Siap', text: msg, confirmButtonText: 'OK' });
      return;
    }

    // Get options
    const modeRandom = document.querySelector('input[name="mode"]:checked')?.value === 'random';
    const shuffleAnswers = document.getElementById('shuffle-answers')?.checked;

    let questions = [...this.loadedQuestions];

    // Shuffle questions
    if (modeRandom) questions = ExcelReader.shuffle(questions);

    // Shuffle options
    if (shuffleAnswers) questions = questions.map(q => ExcelReader.shuffleOptions(q));

    // Re-number after shuffle
    questions = questions.map((q, i) => ({ ...q, displayNo: i + 1 }));

    const sessionData = { name, modeRandom, shuffleAnswers };

    this.showPage('page-quiz');
    Quiz.start(questions, sessionData);
  },

  /* ────────────────────────────────────────
     RESULT
  ──────────────────────────────────────── */
  showResult(questions, answers, sessionData, elapsedSeconds) {
    this.showPage('page-result');

    // Calculate
    let correct = 0;
    questions.forEach((q, i) => {
      if (answers[i] === q.jawaban) correct++;
    });
    const wrong = questions.length - correct;
    const score = Math.round((correct / questions.length) * 100);
    const lulus = score >= 75;

    // Time taken
    const elapsed = this._formatTime(elapsedSeconds);

    // Header
    document.getElementById('result-name').textContent = sessionData?.name || '';
    const scoreEl = document.getElementById('result-score');
    if (scoreEl) scoreEl.textContent = score;
    const scoreCircle = document.getElementById('score-circle');
    if (scoreCircle) {
      scoreCircle.className = 'score-circle ' + (lulus ? 'lulus' : 'gagal');
    }
    const statusEl = document.getElementById('result-status');
    if (statusEl) {
      statusEl.className = 'result-status-badge ' + (lulus ? 'lulus' : 'gagal');
      statusEl.innerHTML = lulus ? '🏆 LULUS' : '❌ TIDAK LULUS';
    }

    // Stats
    this._setStatCard('stat-total', questions.length, '📋');
    this._setStatCard('stat-correct', correct, '✅');
    this._setStatCard('stat-wrong', wrong, '❌');
    this._setStatCard('stat-time', elapsed, '⏱');

    // Chart
    this._renderChart(correct, wrong);

    // Review
    this._renderReview(questions, answers);
  },

  _setStatCard(id, value, icon) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  },

  _renderChart(correct, wrong) {
    const canvas = document.getElementById('result-chart');
    if (!canvas) return;
    if (this.chart) { this.chart.destroy(); this.chart = null; }

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

    this.chart = new Chart(canvas, {
      type: 'doughnut',
      data: {
        labels: ['Benar', 'Salah'],
        datasets: [{
          data: [correct, wrong],
          backgroundColor: ['#22c55e', '#ef4444'],
          borderColor: isDark ? '#112045' : '#ffffff',
          borderWidth: 4,
          hoverOffset: 8,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '68%',
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (ctx) => ` ${ctx.label}: ${ctx.raw} soal`,
            },
            backgroundColor: isDark ? '#112045' : '#ffffff',
            titleColor: isDark ? '#e8eeff' : '#0d1530',
            bodyColor: isDark ? '#a8b8e0' : '#334155',
            borderColor: isDark ? '#1e3060' : '#e2e8f0',
            borderWidth: 1,
          },
        },
        animation: { duration: 800, easing: 'easeInOutQuart' },
      },
    });

    // Legend values
    const cEl = document.getElementById('legend-correct');
    const wEl = document.getElementById('legend-wrong');
    if (cEl) cEl.textContent = correct;
    if (wEl) wEl.textContent = wrong;
  },

  _updateChartTheme() {
    if (!this.chart) return;
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    this.chart.data.datasets[0].borderColor = isDark ? '#112045' : '#ffffff';
    this.chart.options.plugins.tooltip.backgroundColor = isDark ? '#112045' : '#ffffff';
    this.chart.options.plugins.tooltip.titleColor = isDark ? '#e8eeff' : '#0d1530';
    this.chart.options.plugins.tooltip.bodyColor = isDark ? '#a8b8e0' : '#334155';
    this.chart.options.plugins.tooltip.borderColor = isDark ? '#1e3060' : '#e2e8f0';
    this.chart.update();
  },

  _renderReview(questions, answers) {
    const list = document.getElementById('review-list');
    if (!list) return;
    list.innerHTML = '';

    questions.forEach((q, i) => {
      const userAns = answers[i];
      const isCorrect = userAns === q.jawaban;

      const item = document.createElement('div');
      item.className = 'review-item ' + (isCorrect ? 'correct' : 'wrong');

      const badge = isCorrect
        ? '<span class="badge-correct">✓ BENAR</span>'
        : '<span class="badge-wrong">✗ SALAH</span>';

      const userText = userAns ? `${userAns}. ${this._escHtml(q.options[userAns] || '-')}` : '<em>Tidak dijawab</em>';
      const correctText = `${q.jawaban}. ${this._escHtml(q.options[q.jawaban] || '-')}`;

      item.innerHTML = `
        <div class="review-item-header" onclick="App._toggleReview(this)">
          <div class="review-num">${i + 1}</div>
          <div class="review-q-text">${this._escHtml(q.soal.substring(0, 100))}${q.soal.length > 100 ? '...' : ''}</div>
          <div style="flex-shrink:0;margin-left:8px">${badge}</div>
          <div style="color:var(--text-muted);font-size:0.75rem;margin-left:4px;flex-shrink:0">▼</div>
        </div>
        <div class="review-body">
          <div class="review-answer-row">
            <span class="review-answer-label">📝 Jawaban Kamu:</span>
            <span class="review-answer-val ${isCorrect ? '' : 'wrong-ans'}">${userText}</span>
          </div>
          <div class="review-answer-row">
            <span class="review-answer-label">✅ Jawaban Benar:</span>
            <span class="review-answer-val correct-ans">${correctText}</span>
          </div>
          <div class="review-pembahasan">
            <strong>💡 Pembahasan:</strong><br>${this._escHtml(q.pembahasan)}
          </div>
        </div>
      `;
      list.appendChild(item);
    });
  },

  _toggleReview(header) {
    const body = header.nextElementSibling;
    if (!body) return;
    body.classList.toggle('open');
    const arrow = header.querySelector('div:last-child');
    if (arrow) arrow.textContent = body.classList.contains('open') ? '▲' : '▼';
  },

  /* ────────────────────────────────────────
     EXPORT
  ──────────────────────────────────────── */
  exportPDF() {
    Swal.fire({
      icon: 'info',
      title: 'Export PDF',
      text: 'Halaman akan dibuka di mode print. Pilih "Save as PDF" di dialog print.',
      confirmButtonText: 'Buka Print',
      showCancelButton: true,
      cancelButtonText: 'Batal',
    }).then(res => {
      if (res.isConfirmed) window.print();
    });
  },

  exportExcel() {
    const questions = Quiz.questions;
    const answers = Quiz.answers;
    if (!questions || questions.length === 0) return;

    const name = Quiz.sessionData?.name || 'Peserta';
    let correct = 0;

    const rows = questions.map((q, i) => {
      const userAns = answers[i] || '';
      const isCorrect = userAns === q.jawaban;
      if (isCorrect) correct++;
      return {
        'No': i + 1,
        'Soal': q.soal,
        'Jawaban Peserta': userAns ? `${userAns}. ${q.options[userAns]}` : 'Tidak dijawab',
        'Jawaban Benar': `${q.jawaban}. ${q.options[q.jawaban]}`,
        'Status': isCorrect ? 'BENAR' : 'SALAH',
        'Pembahasan': q.pembahasan,
      };
    });

    const score = Math.round((correct / questions.length) * 100);

    // Summary
    const summary = [
      { 'No': '', 'Soal': `Nama: ${name}`, 'Jawaban Peserta': `Nilai: ${score}`, 'Jawaban Benar': `Benar: ${correct}`, 'Status': `Salah: ${questions.length - correct}`, 'Pembahasan': `Status: ${score >= 75 ? 'LULUS' : 'TIDAK LULUS'}` },
      {},
      ...rows,
    ];

    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet(summary);
    XLSX.utils.book_append_sheet(wb, ws, 'Hasil Ujian');
    XLSX.writeFile(wb, `Hasil_CBT_${name.replace(/\s+/g, '_')}.xlsx`);

    Swal.fire({ icon: 'success', title: 'Export Berhasil', text: 'File Excel berhasil diunduh.', timer: 2000, showConfirmButton: false });
  },

  printResult() {
    window.print();
  },

  retryExam() {
    Swal.fire({
      icon: 'question',
      title: 'Mulai Ulang?',
      text: 'Kamu akan kembali ke halaman awal. Data ujian ini akan dihapus.',
      showCancelButton: true,
      confirmButtonText: '↩ Ya, Mulai Ulang',
      cancelButtonText: 'Batal',
    }).then(res => {
      if (res.isConfirmed) {
        Storage.clearSession();
        if (App.chart) { App.chart.destroy(); App.chart = null; }
        // Reset file drop zone
        const zone = document.getElementById('drop-zone');
        if (zone) {
          zone.className = 'drop-zone';
          zone.innerHTML = `
            <input type="file" id="file-input" accept=".xlsx,.xls" style="position:absolute;inset:0;opacity:0;cursor:pointer">
            <span class="drop-icon">📂</span>
            <div class="drop-zone-text">Seret file Excel ke sini atau <strong>klik untuk memilih</strong><br><small>Format didukung: .xlsx</small></div>
          `;
          this._bindDropZone();
        }
        const preview = document.getElementById('file-preview');
        if (preview) preview.classList.remove('show');
        const startBtn = document.getElementById('btn-start');
        if (startBtn) startBtn.disabled = true;

        this.selectedSubject = null;
        this.excelQuestions = null;
        this.excelFileName = '';
        this.loadedQuestions = null;
        this.loadedFileName = '';

        const banner = document.getElementById('selected-subject-banner');
        if (banner) banner.style.display = 'none';

        document.querySelectorAll('.subject-card').forEach(c => c.classList.remove('selected'));

        const nameInput = document.getElementById('peserta-name');
        if (nameInput) nameInput.value = '';

        this.switchLandingTab('preset');
        this.showPage('page-landing');
      }
    });
  },

  /* ────────────────────────────────────────
     HELPERS
  ──────────────────────────────────────── */
  _formatTime(seconds) {
    if (!seconds || seconds < 0) return '0:00';
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  },

  _escHtml(str) {
    if (typeof str !== 'string') return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  },

  _renderPresetSubjects() {
    const grid = document.getElementById('subjects-grid');
    if (!grid) return;
    grid.innerHTML = '';
    Object.keys(QUESTIONS_DATA).forEach(key => {
      const sub = QUESTIONS_DATA[key];
      const card = document.createElement('div');
      card.className = 'subject-card';
      card.id = `subject-card-${key}`;
      card.innerHTML = `
        <div class="subject-icon-wrap" style="background:${sub.color}">${sub.icon}</div>
        <div class="subject-details">
          <h3 class="subject-title">${sub.title}</h3>
          <p class="subject-desc">${sub.desc}</p>
        </div>
      `;
      card.addEventListener('click', () => this.selectSubject(key));
      grid.appendChild(card);
    });
  },

  selectSubject(key) {
    this.selectedSubject = key;
    this.loadedQuestions = QUESTIONS_DATA[key].questions;
    this.loadedFileName = `built-in:${key}`;

    document.querySelectorAll('.subject-card').forEach(c => c.classList.remove('selected'));
    const card = document.getElementById(`subject-card-${key}`);
    if (card) card.classList.add('selected');

    const banner = document.getElementById('selected-subject-banner');
    const nameEl = document.getElementById('selected-subject-name');
    if (banner && nameEl) {
      nameEl.textContent = QUESTIONS_DATA[key].title;
      banner.style.display = 'block';
    }

    this._checkStartReady();
  },

  switchLandingTab(tabId) {
    this.activeTab = tabId;
    
    const tabPreset = document.getElementById('tab-preset');
    const tabCustom = document.getElementById('tab-custom');
    const panePreset = document.getElementById('pane-preset');
    const paneCustom = document.getElementById('pane-custom');
    
    if (tabId === 'preset') {
      tabPreset && tabPreset.classList.add('active');
      tabCustom && tabCustom.classList.remove('active');
      panePreset && panePreset.classList.add('active');
      paneCustom && paneCustom.classList.remove('active');
      
      if (this.selectedSubject) {
        this.loadedQuestions = QUESTIONS_DATA[this.selectedSubject].questions;
        this.loadedFileName = `built-in:${this.selectedSubject}`;
      } else {
        this.loadedQuestions = null;
        this.loadedFileName = '';
      }
    } else {
      tabPreset && tabPreset.classList.remove('active');
      tabCustom && tabCustom.classList.add('active');
      panePreset && panePreset.classList.remove('active');
      paneCustom && paneCustom.classList.add('active');
      
      if (this.excelQuestions) {
        this.loadedQuestions = this.excelQuestions;
        this.loadedFileName = this.excelFileName;
      } else {
        this.loadedQuestions = null;
        this.loadedFileName = '';
      }
    }
    
    this._checkStartReady();
  },

  _checkStartReady() {
    const nameInput = document.getElementById('peserta-name');
    const startBtn = document.getElementById('btn-start');
    if (!startBtn) return;
    
    const hasName = nameInput && nameInput.value.trim().length > 0;
    const hasQuestions = this.loadedQuestions && this.loadedQuestions.length > 0;
    
    startBtn.disabled = !(hasName && hasQuestions);
  },
};

/* ════════════════════════════════════════════
   RESULT MODULE
════════════════════════════════════════════ */
const Result = {
  show(questions, answers, sessionData, elapsed) {
    App.showResult(questions, answers, sessionData, elapsed);
  },
};

/* ════════════════════════════════════════════
   DOM READY
════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});

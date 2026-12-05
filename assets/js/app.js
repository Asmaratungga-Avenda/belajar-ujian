const App = {
  loadedQuestions: null,
  loadedFileName: '',
  chart: null,

  init() {
    if (!Storage.available()) {
      Swal.fire({ icon: 'warning', title: 'LocalStorage tidak tersedia', text: 'Sesi tidak dapat disimpan atau dipulihkan pada browser ini.' });
    }
    this.applyTheme();
    this.bindEvents();
    this.checkExistingSession();
  },

  bindEvents() {
    document.querySelectorAll('.theme-toggle').forEach(button => button.addEventListener('click', () => this.toggleTheme()));
    document.getElementById('brand-home').addEventListener('click', event => { event.preventDefault(); this.goHome(); });
    document.getElementById('download-template').addEventListener('click', () => ExcelReader.createTemplate());
    document.getElementById('setup-back').addEventListener('click', () => this.goHome());
    document.getElementById('start-exam').addEventListener('click', () => this.confirmStart());
    document.getElementById('submit-exam').addEventListener('click', () => Quiz.attemptFinish());
    document.getElementById('btn-prev').addEventListener('click', () => Quiz.prev());
    document.getElementById('btn-next').addEventListener('click', () => Quiz.next());
    document.getElementById('open-nav').addEventListener('click', () => this.openNav());
    document.getElementById('close-nav').addEventListener('click', () => this.closeNav());
    document.getElementById('nav-backdrop').addEventListener('click', () => this.closeNav());
    document.getElementById('export-excel').addEventListener('click', () => this.exportExcel());
    document.getElementById('export-pdf').addEventListener('click', () => window.print());
    document.getElementById('retry-exam').addEventListener('click', () => this.retryExam());
    document.getElementById('back-home').addEventListener('click', () => this.goHome(true));
    document.getElementById('duration-select').addEventListener('change', event => {
      document.getElementById('setup-estimate').textContent = `${event.target.value} menit`;
    });
    this.bindDropZone();
  },

  checkExistingSession() {
    const session = Storage.getSession();
    if (!session) return;
    if (session.status === 'submitted' || session.status === 'expired') {
      if (session.result) {
        this.loadedQuestions = session.questions;
        this.loadedFileName = session.fileName || '';
        Quiz.questions = session.questions;
        Quiz.answers = session.answers || {};
        Quiz.settings = session.settings || {};
        Quiz.startTime = session.startTime;
        Quiz.durationMinutes = session.durationMinutes;
        Quiz.fileName = session.fileName || '';
        this.showResult(session.result);
      }
      return;
    }
    Swal.fire({
      icon: 'info',
      title: 'Sesi ujian ditemukan',
      text: 'Ujian yang belum selesai dapat dilanjutkan.',
      showCancelButton: true,
      confirmButtonText: 'Lanjutkan',
      cancelButtonText: 'Mulai baru',
      allowOutsideClick: false,
    }).then(result => {
      if (result.isConfirmed) Quiz.resume();
      else Storage.clearSession();
    });
  },

  applyTheme() {
    const theme = Storage.getTheme();
    document.documentElement.setAttribute('data-theme', theme);
    document.querySelectorAll('.theme-toggle').forEach(button => {
      button.textContent = theme === 'dark' ? '☀️' : '🌙';
      button.setAttribute('aria-label', theme === 'dark' ? 'Ganti ke light mode' : 'Ganti ke dark mode');
    });
  },

  toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    Storage.setTheme(next);
    this.applyTheme();
    if (this.chart) this.updateChartTheme();
  },

  showPage(id) {
    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    document.getElementById(id)?.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'instant' });
  },

  bindDropZone() {
    const zone = document.getElementById('drop-zone');
    const input = document.getElementById('file-input');
    zone.addEventListener('click', () => input.click());
    zone.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        input.click();
      }
    });
    input.addEventListener('change', event => {
      if (event.target.files[0]) this.handleFile(event.target.files[0]);
    });
    zone.addEventListener('dragover', event => {
      event.preventDefault();
      zone.classList.add('drag-over');
    });
    zone.addEventListener('dragleave', () => zone.classList.remove('drag-over'));
    zone.addEventListener('drop', event => {
      event.preventDefault();
      zone.classList.remove('drag-over');
      if (event.dataTransfer.files[0]) this.handleFile(event.dataTransfer.files[0]);
    });
  },

  async handleFile(file) {
    const zone = document.getElementById('drop-zone');
    const preview = document.getElementById('file-preview');
    zone.classList.remove('success');
    zone.querySelector('.upload-icon').textContent = '...';
    zone.querySelector('h2').textContent = 'Memproses file';
    preview.hidden = true;

    try {
      const { questions, errors } = await ExcelReader.parse(file);
      this.loadedQuestions = questions;
      this.loadedFileName = file.name;
      zone.classList.add('success');
      zone.querySelector('.upload-icon').textContent = '✓';
      zone.querySelector('h2').textContent = file.name;
      zone.querySelector('p').textContent = 'File berhasil divalidasi';
      preview.hidden = false;
      preview.innerHTML = '';

      const count = document.createElement('div');
      count.className = 'preview-row';
      const countLabel = document.createElement('span');
      countLabel.textContent = 'Jumlah soal';
      const countValue = document.createElement('strong');
      countValue.textContent = questions.length;
      count.append(countLabel, countValue);
      preview.appendChild(count);

      if (errors.length) {
        const errorRow = document.createElement('div');
        errorRow.className = 'preview-row warning';
        const errorLabel = document.createElement('span');
        errorLabel.textContent = `${errors.length} baris dilewati`;
        errorRow.appendChild(errorLabel);
        preview.appendChild(errorRow);
      }

      document.getElementById('setup-file').textContent = file.name;
      document.getElementById('setup-count').textContent = questions.length;
      const minutes = Number(document.getElementById('duration-select').value);
      document.getElementById('setup-estimate').textContent = `${minutes} menit`;
      this.showPage('page-setup');

      if (errors.length) {
        Swal.fire({
          icon: 'warning',
          title: 'Beberapa baris dilewati',
          html: errors.slice(0, 5).map(error => this.escape(error)).join('<br>'),
        });
      }
    } catch (error) {
      zone.classList.remove('success');
      zone.querySelector('.upload-icon').textContent = '!';
      zone.querySelector('h2').textContent = 'File tidak dapat digunakan';
      zone.querySelector('p').textContent = error.message;
      preview.hidden = true;
      this.loadedQuestions = null;
      this.loadedFileName = '';
      Swal.fire({ icon: 'error', title: 'Validasi gagal', text: error.message });
    }
  },

  confirmStart() {
    if (!this.loadedQuestions?.length) {
      Swal.fire({ icon: 'warning', title: 'Soal belum tersedia', text: 'Unggah file Excel terlebih dahulu.' });
      return;
    }
    const durationMinutes = Number(document.getElementById('duration-select').value);
    const shuffleQuestions = document.getElementById('shuffle-questions').checked;
    const shuffleAnswers = document.getElementById('shuffle-answers').checked;
    const showExplanation = document.getElementById('show-explanation').checked;

    Swal.fire({
      icon: 'question',
      title: 'Mulai ujian?',
      html: `Durasi <strong>${durationMinutes} menit</strong><br>Jumlah soal <strong>${this.loadedQuestions.length}</strong>`,
      showCancelButton: true,
      confirmButtonText: 'Mulai sekarang',
      cancelButtonText: 'Kembali',
    }).then(result => {
      if (!result.isConfirmed) return;
      let questions = [...this.loadedQuestions];
      if (shuffleQuestions) questions = ExcelReader.shuffle(questions);
      if (shuffleAnswers) questions = questions.map(question => ExcelReader.shuffleOptions(question));
      questions = questions.map((question, index) => ({ ...question, no: index + 1 }));
      Quiz.start(questions, { durationMinutes, shuffleQuestions, shuffleAnswers, showExplanation }, this.loadedFileName);
    });
  },

  showResult(result) {
    this.showPage('page-result');
    document.getElementById('result-score').textContent = result.score;
    document.getElementById('stat-correct').textContent = result.correct;
    document.getElementById('stat-wrong').textContent = result.wrong;
    document.getElementById('stat-empty').textContent = result.empty;
    document.getElementById('stat-time').textContent = this.formatTime(result.elapsed);
    document.getElementById('score-ring').classList.toggle('success', result.score >= 75);
    document.getElementById('score-ring').classList.toggle('danger', result.score < 75);

    const performance = result.score >= 85 ? 'Sangat baik' : result.score >= 75 ? 'Baik' : result.score >= 60 ? 'Cukup' : 'Perlu latihan';
    document.getElementById('performance-label').textContent = performance;
    document.getElementById('performance-detail').textContent =
      `${result.correct} dari ${result.correct + result.wrong + result.empty} soal dijawab benar.`;
    this.renderChart(result.correct, result.wrong, result.empty);
    this.renderReview();
  },

  renderChart(correct, wrong, empty) {
    if (this.chart) this.chart.destroy();
    const canvas = document.getElementById('result-chart');
    if (!canvas || typeof Chart === 'undefined') return;
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    this.chart = new Chart(canvas, {
      type: 'doughnut',
      data: {
        labels: ['Benar', 'Salah', 'Tidak dijawab'],
        datasets: [{
          data: [correct, wrong, empty],
          backgroundColor: ['#16a34a', '#dc2626', '#94a3b8'],
          borderColor: dark ? '#111827' : '#ffffff',
          borderWidth: 4,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '68%',
        plugins: { legend: { position: 'bottom' } },
      },
    });
  },

  updateChartTheme() {
    if (!this.chart) return;
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    this.chart.data.datasets[0].borderColor = dark ? '#111827' : '#ffffff';
    this.chart.update();
  },

  renderReview() {
    const list = document.getElementById('review-list');
    list.innerHTML = '';
    const showExplanation = Quiz.settings?.showExplanation !== false;
    Quiz.questions.forEach((question, index) => {
      const answer = Quiz.answers[index];
      const correct = answer === question.jawaban;
      const item = document.createElement('article');
      item.className = `review-item ${correct ? 'correct' : answer === undefined ? 'empty' : 'wrong'}`;
      const head = document.createElement('button');
      head.type = 'button';
      head.className = 'review-head';
      const number = document.createElement('span');
      number.textContent = `${index + 1}`;
      const text = document.createElement('span');
      text.textContent = question.soal;
      const status = document.createElement('strong');
      status.textContent = correct ? 'Benar' : answer === undefined ? 'Tidak dijawab' : 'Salah';
      head.append(number, text, status);
      const body = document.createElement('div');
      body.className = 'review-body';
      body.hidden = true;
      const yourAnswer = document.createElement('p');
      yourAnswer.textContent = `Jawaban Anda: ${answer ? `${answer}. ${question.options[answer]}` : 'Tidak dijawab'}`;
      const keyAnswer = document.createElement('p');
      keyAnswer.textContent = `Kunci jawaban: ${question.jawaban}. ${question.options[question.jawaban]}`;
      body.append(yourAnswer, keyAnswer);
      if (showExplanation) {
        const explanation = document.createElement('p');
        explanation.textContent = `Pembahasan: ${question.pembahasan}`;
        body.appendChild(explanation);
      }
      head.addEventListener('click', () => {
        body.hidden = !body.hidden;
        head.classList.toggle('open', !body.hidden);
      });
      item.append(head, body);
      list.appendChild(item);
    });
  },

  exportExcel() {
    const rows = Quiz.questions.map((question, index) => {
      const answer = Quiz.answers[index];
      return {
        'No': index + 1,
        'Pertanyaan': question.soal,
        'Jawaban Peserta': answer ? `${answer}. ${question.options[answer]}` : 'Tidak dijawab',
        'Kunci Jawaban': `${question.jawaban}. ${question.options[question.jawaban]}`,
        'Status': answer === question.jawaban ? 'BENAR' : answer === undefined ? 'TIDAK DIJAWAB' : 'SALAH',
        'Pembahasan': question.pembahasan,
      };
    });
    const workbook = XLSX.utils.book_new();
    const sheet = XLSX.utils.json_to_sheet(rows);
    XLSX.utils.book_append_sheet(workbook, sheet, 'Hasil Ujian');
    XLSX.writeFile(workbook, 'Hasil_CBT.xlsx');
  },

  retryExam() {
    Swal.fire({
      icon: 'question',
      title: 'Ulangi ujian?',
      text: 'Sesi baru akan dibuat dan hasil saat ini tetap ditampilkan sampai dipindahkan.',
      showCancelButton: true,
      confirmButtonText: 'Mulai ulang',
      cancelButtonText: 'Batal',
    }).then(result => {
      if (!result.isConfirmed) return;
      const session = Storage.getSession();
      Storage.clearSession();
      if (session?.questions) {
        this.loadedQuestions = session.questions;
        this.loadedFileName = session.fileName || '';
        this.goSetupFromRetry(session);
      } else this.goHome(true);
    });
  },

  goSetupFromRetry(session) {
    document.getElementById('setup-file').textContent = session.fileName || 'File ujian';
    document.getElementById('setup-count').textContent = session.questions.length;
    document.getElementById('duration-select').value = String(session.durationMinutes || 60);
    document.getElementById('shuffle-questions').checked = !!session.settings?.shuffleQuestions;
    document.getElementById('shuffle-answers').checked = session.settings?.shuffleAnswers !== false;
    document.getElementById('show-explanation').checked = session.settings?.showExplanation !== false;
    document.getElementById('setup-estimate').textContent = `${session.durationMinutes || 60} menit`;
    this.showPage('page-setup');
  },

  goHome(clear = false) {
    if (clear) Storage.clearSession();
    this.loadedQuestions = null;
    this.loadedFileName = '';
    this.resetUpload();
    this.showPage('page-home');
  },

  resetUpload() {
    const zone = document.getElementById('drop-zone');
    zone.classList.remove('success', 'drag-over');
    zone.querySelector('.upload-icon').textContent = '↑';
    zone.querySelector('h2').textContent = 'Unggah file soal';
    zone.querySelector('p').innerHTML = 'Seret file ke sini atau <strong>pilih file</strong>';
    document.getElementById('file-preview').hidden = true;
    document.getElementById('file-input').value = '';
  },

  openNav() {
    document.getElementById('nav-panel').classList.add('open');
    document.getElementById('nav-backdrop').classList.add('open');
  },

  closeNav() {
    document.getElementById('nav-panel').classList.remove('open');
    document.getElementById('nav-backdrop').classList.remove('open');
  },

  notifyStorageFailure() {
    Swal.fire({ icon: 'warning', title: 'Jawaban belum tersimpan', text: 'Browser tidak dapat menyimpan perubahan ke localStorage.' });
  },

  formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainder = seconds % 60;
    return `${minutes}:${String(remainder).padStart(2, '0')}`;
  },

  escape(value) {
    return String(value).replace(/[&<>"']/g, character => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;',
    }[character]));
  },
};

document.addEventListener('DOMContentLoaded', () => App.init());

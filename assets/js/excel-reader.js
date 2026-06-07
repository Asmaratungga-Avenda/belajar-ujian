/**
 * excel-reader.js - Excel File Parser for CBT System
 * Reads .xlsx files using SheetJS and validates format
 */

const ExcelReader = {

  REQUIRED_COLS: ['No', 'Soal', 'A', 'B', 'C', 'D', 'Jawaban', 'Pembahasan'],
  VALID_ANSWERS: ['A', 'B', 'C', 'D'],

  /**
   * Parse an uploaded File object
   * @param {File} file
   * @returns {Promise<{questions: Array, errors: Array}>}
   */
  async parse(file) {
    return new Promise((resolve, reject) => {
      if (!file) {
        reject(new Error('File tidak ditemukan.'));
        return;
      }

      const ext = file.name.split('.').pop().toLowerCase();
      if (ext !== 'xlsx' && ext !== 'xls') {
        reject(new Error('Format file tidak didukung. Gunakan file .xlsx'));
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const result = this._processWorkbook(e.target.result);
          resolve(result);
        } catch (err) {
          reject(err);
        }
      };
      reader.onerror = () => reject(new Error('Gagal membaca file.'));
      reader.readAsArrayBuffer(file);
    });
  },

  /**
   * Process ArrayBuffer from FileReader
   */
  _processWorkbook(buffer) {
    const data = new Uint8Array(buffer);
    const workbook = XLSX.read(data, { type: 'array' });

    if (!workbook.SheetNames || workbook.SheetNames.length === 0) {
      throw new Error('File Excel kosong atau tidak memiliki sheet.');
    }

    // Use first sheet
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];
    const rows = XLSX.utils.sheet_to_json(sheet, { defval: '' });

    if (!rows || rows.length === 0) {
      throw new Error('Sheet Excel kosong. Pastikan terdapat data soal.');
    }

    // Validate columns
    const firstRow = rows[0];
    const missing = this.REQUIRED_COLS.filter(col => !(col in firstRow));
    if (missing.length > 0) {
      throw new Error(`Kolom wajib tidak ditemukan: ${missing.join(', ')}.\nFormat: No | Soal | A | B | C | D | Jawaban | Pembahasan`);
    }

    // Parse questions
    const questions = [];
    const errors = [];

    rows.forEach((row, idx) => {
      const lineNum = idx + 2; // +2 because row 1 is header

      // Skip completely empty rows
      const vals = Object.values(row).map(v => String(v).trim());
      if (vals.every(v => v === '')) return;

      const soal = String(row['Soal'] || '').trim();
      const a = String(row['A'] || '').trim();
      const b = String(row['B'] || '').trim();
      const c = String(row['C'] || '').trim();
      const d = String(row['D'] || '').trim();
      const jawaban = String(row['Jawaban'] || '').trim().toUpperCase();
      const pembahasan = String(row['Pembahasan'] || '').trim();

      if (!soal) {
        errors.push(`Baris ${lineNum}: Kolom "Soal" kosong.`);
        return;
      }
      if (!a || !b || !c || !d) {
        errors.push(`Baris ${lineNum}: Pilihan jawaban (A/B/C/D) tidak lengkap.`);
        return;
      }
      if (!this.VALID_ANSWERS.includes(jawaban)) {
        errors.push(`Baris ${lineNum}: Kolom "Jawaban" tidak valid. Gunakan A, B, C, atau D.`);
        return;
      }

      questions.push({
        no: questions.length + 1,
        soal,
        options: { A: a, B: b, C: c, D: d },
        jawaban,
        pembahasan: pembahasan || 'Tidak ada pembahasan.',
      });
    });

    if (questions.length === 0) {
      throw new Error('Tidak ada soal yang valid ditemukan. Periksa format file Excel.');
    }

    return { questions, errors };
  },

  /**
   * Shuffle array (Fisher-Yates)
   */
  shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },

  /**
   * Shuffle answer options while updating correct answer key
   * @param {Object} question - original question object
   * @returns {Object} - new question with shuffled options
   */
  shuffleOptions(question) {
    const keys = ['A', 'B', 'C', 'D'];
    const correctText = question.options[question.jawaban];
    const shuffledKeys = this.shuffle(keys);

    const newOptions = {};
    shuffledKeys.forEach((origKey, newIdx) => {
      newOptions[keys[newIdx]] = question.options[origKey];
    });

    // Find new key for correct answer
    let newJawaban = 'A';
    keys.forEach((k, i) => {
      if (newOptions[k] === correctText) newJawaban = k;
    });

    return { ...question, options: newOptions, jawaban: newJawaban };
  },
};

const ExcelReader = {
  REQUIRED_COLS: ['Pertanyaan', 'A', 'B', 'C', 'D', 'Kunci'],
  VALID_ANSWERS: ['A', 'B', 'C', 'D'],

  parse(file) {
    return new Promise((resolve, reject) => {
      if (!file) return reject(new Error('File tidak ditemukan.'));
      const ext = file.name.split('.').pop().toLowerCase();
      if (!['xlsx', 'xls'].includes(ext)) return reject(new Error('Gunakan file berformat .xlsx atau .xls.'));
      if (file.size > 10 * 1024 * 1024) return reject(new Error('Ukuran file melebihi 10 MB.'));

      const reader = new FileReader();
      reader.onload = event => {
        try { resolve(this._processWorkbook(event.target.result)); }
        catch (error) { reject(error); }
      };
      reader.onerror = () => reject(new Error('Gagal membaca file.'));
      reader.readAsArrayBuffer(file);
    });
  },

  _processWorkbook(buffer) {
    if (typeof XLSX === 'undefined') throw new Error('Library SheetJS tidak tersedia.');
    let workbook;
    try { workbook = XLSX.read(new Uint8Array(buffer), { type: 'array' }); }
    catch { throw new Error('File Excel rusak atau tidak dapat dibaca.'); }
    if (!workbook.SheetNames?.length) throw new Error('File Excel tidak memiliki sheet.');

    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const rows = XLSX.utils.sheet_to_json(sheet, { defval: '', raw: false });
    if (!rows.length) throw new Error('Sheet Excel kosong.');

    const missing = this.REQUIRED_COLS.filter(column => !(column in rows[0]));
    if (missing.length) throw new Error(`Kolom wajib tidak ditemukan: ${missing.join(', ')}.`);

    const questions = [];
    const errors = [];
    rows.forEach((row, index) => {
      const line = index + 2;
      if (Object.values(row).every(value => String(value).trim() === '')) return;

      const soal = String(row.Pertanyaan || '').trim();
      const options = {
        A: String(row.A || '').trim(),
        B: String(row.B || '').trim(),
        C: String(row.C || '').trim(),
        D: String(row.D || '').trim(),
      };
      const jawaban = String(row.Kunci || '').trim().toUpperCase();
      const pembahasan = String(row.Pembahasan || '').trim();

      if (!soal) errors.push(`Baris ${line}: Pertanyaan kosong.`);
      else if (Object.values(options).some(value => !value)) errors.push(`Baris ${line}: Pilihan A-D harus lengkap.`);
      else if (!this.VALID_ANSWERS.includes(jawaban)) errors.push(`Baris ${line}: Kunci harus A, B, C, atau D.`);
      else questions.push({
        no: questions.length + 1,
        soal,
        options,
        jawaban,
        pembahasan: pembahasan || 'Tidak ada pembahasan.',
      });
    });

    if (questions.length > 200) throw new Error('Maksimal 200 soal diperbolehkan.');
    if (!questions.length) throw new Error('Tidak ada soal valid. Periksa format dan isian file.');
    return { questions, errors };
  },

  shuffle(items) {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  },

  shuffleOptions(question) {
    const keys = ['A', 'B', 'C', 'D'];
    const entries = keys.map(id => ({ id, text: question.options[id] }));
    const shuffled = this.shuffle(entries);
    const options = {};
    let jawaban = 'A';
    shuffled.forEach((entry, index) => {
      const newKey = keys[index];
      options[newKey] = entry.text;
      if (entry.id === question.jawaban) jawaban = newKey;
    });
    return { ...question, options, jawaban };
  },

  createTemplate() {
    const rows = [
      ['Pertanyaan', 'A', 'B', 'C', 'D', 'Kunci', 'Pembahasan'],
      ['Contoh pertanyaan?', 'Pilihan A', 'Pilihan B', 'Pilihan C', 'Pilihan D', 'A', 'Penjelasan jawaban'],
    ];
    const sheet = XLSX.utils.aoa_to_sheet(rows);
    sheet['!cols'] = [{ wch: 38 }, { wch: 18 }, { wch: 18 }, { wch: 18 }, { wch: 18 }, { wch: 10 }, { wch: 38 }];
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, sheet, 'Soal');
    XLSX.writeFile(workbook, 'Template_CBT.xlsx');
  },
};

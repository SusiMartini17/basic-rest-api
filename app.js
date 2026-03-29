const express = require('express');
const app = express();
const port = 3000;

// Middleware membaca body JSON
app.use(express.json());

// Data dummy mahasiswa
let students = [
  { id: 1, nama: "Andi", jurusan: "Informatika" },
  { id: 2, nama: "Budi", jurusan: "Sistem Informasi" },
  { id: 3, nama: "Citra", jurusan: "Teknik Komputer" }
];

// HOME ENDPOINT
app.get('/', (req, res) => {
  res.send('API Mahasiswa berjalan');
});

// GET semua mahasiswa
app.get('/students', (req, res) => {
  res.json(students);
});

// GET mahasiswa berdasarkan id
app.get('/students/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const student = students.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({ message: 'Mahasiswa tidak ditemukan' });
  }

  res.json(student);
});

// POST tambah mahasiswa
app.post('/students', (req, res) => {
  const { nama, jurusan } = req.body;

  const newStudent = {
    id: students.length + 1,
    nama,
    jurusan
  };

  students.push(newStudent);

  res.status(201).json({
    message: 'Mahasiswa berhasil ditambahkan',
    data: newStudent
  });
});

// PUT update mahasiswa
app.put('/students/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { nama, jurusan } = req.body;

  const student = students.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({ message: 'Mahasiswa tidak ditemukan' });
  }

  student.nama = nama;
  student.jurusan = jurusan;

  res.json({
    message: 'Mahasiswa berhasil diupdate',
    data: student
  });
});

// DELETE mahasiswa
app.delete('/students/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = students.findIndex(s => s.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Mahasiswa tidak ditemukan' });
  }

  const deleted = students.splice(index, 1);

  res.json({
    message: 'Mahasiswa berhasil dihapus',
    data: deleted[0]
  });
});

// Jalankan server
app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});

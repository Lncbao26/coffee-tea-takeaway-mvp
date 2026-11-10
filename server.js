const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Khởi tạo SQLite Database
const db = new sqlite3.Database('./coffee.db', (err) => {
  if (err) console.error("Lỗi kết nối DB:", err.message);
  else console.log("Đã kết nối Database SQLite thành công.");
});

// Tạo bảng drinks và seed dữ liệu ban đầu
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS drinks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    price INTEGER NOT NULL,
    category TEXT NOT NULL,
    image TEXT
  )`);

  db.get(`SELECT COUNT(*) as count FROM drinks`, (err, row) => {
    if (row && row.count === 0) {
      const stmt = db.prepare(`INSERT INTO drinks (name, price, category, image) VALUES (?, ?, ?, ?)`);
      stmt.run("Cà phê sữa đá", 29000, "Coffee", "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=600&q=80");
stmt.run("Bạc xỉu Sài Gòn", 32000, "Coffee", "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=600&q=80");
stmt.run("Trà đào cam sả", 35000, "Tea", "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80");
stmt.run("Trà sữa trân châu đường đen", 39000, "Tea", "https://images.unsplash.com/photo-1558857563-b37fe68eb785?auto=format&fit=crop&w=600&q=80");
      stmt.finalize();
      console.log("Đã khởi tạo bảng và dữ liệu mẫu.");
    }
  });
});

// API lấy danh sách thức uống từ CSDL
app.get('/api/drinks', (req, res) => {
  db.all(`SELECT * FROM drinks`, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
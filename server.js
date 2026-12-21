const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// =========================================================
// KHỐI 1: KẾT NỐI VÀ KHỞI TẠO CƠ SỞ DỮ LIỆU SQLITE
// =========================================================
const db = new sqlite3.Database('./coffee.db', (err) => {
  if (err) console.error('Lỗi kết nối DB:', err.message);
  else console.log('Đã kết nối Database SQLite thành công.');
});

db.serialize(() => {
  // Bảng thực đơn thức uống
  db.run(`CREATE TABLE IF NOT EXISTS drinks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    price INTEGER NOT NULL,
    category TEXT NOT NULL,
    image TEXT
  )`);

  // Bảng người dùng & phân quyền (CUSTOMER / ADMIN)
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT NOT NULL,
    phone TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT DEFAULT 'CUSTOMER',
    points INTEGER DEFAULT 0
  )`);

  // Bảng đơn hàng
  db.run(`CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_code TEXT UNIQUE NOT NULL,
    user_id INTEGER DEFAULT NULL,
    customer_name TEXT NOT NULL,
    customer_phone TEXT NOT NULL,
    order_type TEXT DEFAULT 'Nhận tại quầy',
    total_amount INTEGER NOT NULL,
    payment_method TEXT NOT NULL,
    status TEXT DEFAULT 'Chờ thanh toán',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Bảng chi tiết từng món trong đơn
  db.run(`CREATE TABLE IF NOT EXISTS order_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER NOT NULL,
    drink_name TEXT NOT NULL,
    quantity INTEGER NOT NULL,
    price INTEGER NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id)
  )`);

  // Nạp dữ liệu mẫu cho bảng drinks
  db.get('SELECT COUNT(*) as count FROM drinks', (err, row) => {
    if (row && row.count === 0) {
      const stmt = db.prepare('INSERT INTO drinks (name, price, category, image) VALUES (?, ?, ?, ?)');
      stmt.run('Cà phê sữa đá Sài Gòn', 29000, 'Coffee', 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=600&q=80');
      stmt.run('Bạc xỉu kem sữa', 32000, 'Coffee', 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=600&q=80');
      stmt.run('Trà đào cam sả', 35000, 'Tea', 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80');
      stmt.run('Trà sữa trân châu đường đen', 39000, 'Tea', 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80');
      stmt.run('Bánh mỳ giòn Pate Thịt nguội', 25000, 'Bánh mỳ', 'https://images.unsplash.com/photo-1600454021970-351eff4a6554?auto=format&fit=crop&w=600&q=80');
      stmt.run('Bánh mỳ que Hải Phòng cay giòn', 15000, 'Bánh mỳ', 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80');
      stmt.run('Bánh bông lan trứng muối mềm', 35000, 'Bánh ngọt', 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80');
      stmt.run('Bánh gối chiên giòn nhân thịt', 22000, 'Đồ ăn nhanh', 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80');
      stmt.finalize();
      console.log('Đã khởi tạo thực đơn 8 món nước & bánh thành công.');
    }
  });

  // Tự động tạo sẵn 1 tài khoản Admin mặc định bên trong db.serialize()
  db.get("SELECT COUNT(*) AS count FROM users WHERE role = 'ADMIN'", (err, row) => {
    if (row && row.count === 0) {
      db.run(
        'INSERT INTO users (full_name, phone, password, role, points) VALUES (?, ?, ?, ?, ?)',
        ['Quản Trị Viên (Admin)', 'admin', '123456', 'ADMIN', 0]
      );
      console.log('Đã tạo tài khoản Admin mặc định: admin / 123456');
    }
  });
});

// =========================================================
// KHỐI 2: API ĐĂNG KÝ, ĐĂNG NHẬP & PHÂN QUYỀN (USERS)
// =========================================================
app.post('/api/register', (req, res) => {
  const { full_name, phone, password } = req.body;
  if (!full_name || !phone || !password) {
    return res.status(400).json({ error: 'Vui lòng nhập đầy đủ Họ tên, SĐT và Mật khẩu.' });
  }

  db.run(
    "INSERT INTO users (full_name, phone, password, role, points) VALUES (?, ?, ?, 'CUSTOMER', 0)",
    [full_name, phone, password],
    function (err) {
      if (err) {
        return res.status(400).json({ error: 'Số điện thoại này đã được đăng ký!' });
      }
      res.json({
        success: true,
        user: { id: this.lastID, full_name, phone, role: 'CUSTOMER', points: 0 },
      });
    }
  );
});

app.post('/api/login', (req, res) => {
  const { phone, password } = req.body;
  db.get(
    'SELECT id, full_name, phone, role, points FROM users WHERE phone = ? AND password = ?',
    [phone, password],
    (err, user) => {
      if (err) return res.status(500).json({ error: err.message });
      if (!user) {
        return res.status(401).json({ error: 'Sai tài khoản/SĐT hoặc mật khẩu!' });
      }
      res.json({ success: true, user });
    }
  );
});

// =========================================================
// KHỐI 3: API QUẢN LÝ THỰC ĐƠN (DRINKS - CRUD)
// =========================================================
app.get('/api/drinks', (req, res) => {
  db.all('SELECT * FROM drinks ORDER BY id DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/drinks', (req, res) => {
  const { name, price, category, image } = req.body;
  if (!name || !price) return res.status(400).json({ error: 'Thiếu tên hoặc giá món' });

  const defaultImg = image || 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80';
  db.run(
    'INSERT INTO drinks (name, price, category, image) VALUES (?, ?, ?, ?)',
    [name, price, category || 'Coffee', defaultImg],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ success: true, id: this.lastID });
    }
  );
});

app.put('/api/drinks/:id', (req, res) => {
  const { name, price, category, image } = req.body;
  if (!name || !price) return res.status(400).json({ error: 'Thiếu tên hoặc giá món' });

  const finalImg = image || 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80';
  db.run(
    'UPDATE drinks SET name = ?, price = ?, category = ?, image = ? WHERE id = ?',
    [name, price, category || 'Coffee', finalImg, req.params.id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ success: true, updated: this.changes });
    }
  );
});

app.delete('/api/drinks/:id', (req, res) => {
  db.run('DELETE FROM drinks WHERE id = ?', [req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true, deleted: this.changes });
  });
});

// =========================================================
// KHỐI 4: API ĐẶT HÀNG, TÍCH ĐIỂM & TẠO MÃ VIETQR (ORDERS)
// =========================================================
app.post('/api/orders', (req, res) => {
  const { user_id, customer_name, customer_phone, order_type, payment_method, items, total_amount } = req.body;
  if (!customer_name || !customer_phone || !items || items.length === 0) {
    return res.status(400).json({ error: 'Vui lòng nhập đủ thông tin và chọn ít nhất 1 món.' });
  }

  const order_code = 'DH' + Math.floor(100000 + Math.random() * 900000);
  const status = payment_method === 'VietQR' ? 'Chờ thanh toán' : 'Chờ xử lý';

  db.run(
    `INSERT INTO orders (order_code, user_id, customer_name, customer_phone, order_type, total_amount, payment_method, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [order_code, user_id || null, customer_name, customer_phone, order_type || 'Nhận tại quầy', total_amount, payment_method, status],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });

      const orderId = this.lastID;
      const stmt = db.prepare('INSERT INTO order_items (order_id, drink_name, quantity, price) VALUES (?, ?, ?, ?)');
      items.forEach((item) => {
        stmt.run(orderId, item.name, item.quantity, item.price);
      });
      stmt.finalize();

      // Cộng điểm tích lũy nếu khách hàng đã đăng nhập
      if (user_id) {
        const earnedPoints = Math.floor(total_amount / 1000);
        db.run('UPDATE users SET points = points + ? WHERE id = ?', [earnedPoints, user_id]);
      }

      const qr_url = `https://qr.sepay.vn/img?acc=0866767146&bank=MBBank&amount=${total_amount}&des=${order_code}`;
      res.json({ success: true, order_id: orderId, order_code, qr_url });
    }
  );
});

app.get('/api/orders', (req, res) => {
  db.all('SELECT * FROM orders ORDER BY id DESC', [], (err, orders) => {
    if (err) return res.status(500).json({ error: err.message });
    db.all('SELECT * FROM order_items', [], (err2, items) => {
      if (err2) return res.status(500).json({ error: err2.message });
      const result = orders.map((o) => ({
        ...o,
        items: items.filter((i) => i.order_id === o.id),
      }));
      res.json(result);
    });
  });
});

app.put('/api/orders/:id/status', (req, res) => {
  db.run('UPDATE orders SET status = ? WHERE id = ?', [req.body.status, req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true });
  });
});

// =========================================================
// KHỐI 5: WEBHOOK NHẬN THANH TOÁN TỰ ĐỘNG TỪ SEPAY
// =========================================================
app.post('/api/sepay-webhook', (req, res) => {
  const { content, transferType } = req.body;
  if (transferType === 'in' && content) {
    const match = content.match(/DH\d{6}/i);
    if (match) {
      const orderCode = match[0].toUpperCase();
      db.run("UPDATE orders SET status = 'Đã thanh toán' WHERE order_code = ?", [orderCode]);
      console.log(`Webhook SePay: Đơn ${orderCode} đã thanh toán!`);
    }
  }
  res.json({ success: true });
});

// =========================================================
// KHỐI 6: KHỞI ĐỘNG SERVER (LUÔN ĐẶT Ở CUỐI FILE)
// =========================================================
app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});




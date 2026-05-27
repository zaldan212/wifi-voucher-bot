// ==========================================
// WiFi VOUCHER SYSTEM - BACKEND API
// Template Node.js + Express
// ==========================================

// INSTALL DEPENDENCIES:
// npm install express cors dotenv axios midtrans-client jsonwebtoken bcryptjs

// ==========================================
// 1. SETUP SERVER
// ==========================================

const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const jwt = require('jsonwebtoken');

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// ==========================================
// 2. DUMMY DATABASE (Ganti dengan Database Sebenarnya)
// ==========================================

const users = [];
const transactions = [];
const vouchers = [];

const packages = {
  '1jam': { name: '1 Jam', price: 2000, duration: 1, unit: 'hour' },
  '3jam': { name: '3 Jam', price: 5000, duration: 3, unit: 'hour' },
  '12jam': { name: '12 Jam', price: 10000, duration: 12, unit: 'hour' },
  '24jam': { name: '24 Jam', price: 15000, duration: 24, unit: 'hour' },
  'minggu': { name: '1 Minggu', price: 50000, duration: 7, unit: 'day' }
};

// ==========================================
// 3. MIDDLEWARE
// ==========================================

// Middleware untuk verifikasi JWT token
const verifyToken = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: 'Token tidak ditemukan' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret-key');
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(403).json({ error: 'Token tidak valid' });
  }
};

// ==========================================
// 4. AUTH ENDPOINTS
// ==========================================

// Register user
app.post('/api/auth/register', (req, res) => {
  const { phone, password } = req.body;

  if (!phone || !password) {
    return res.status(400).json({ error: 'Phone dan password harus diisi' });
  }

  if (users.find(u => u.phone === phone)) {
    return res.status(400).json({ error: 'Nomor telepon sudah terdaftar' });
  }

  const newUser = {
    id: Date.now().toString(),
    phone,
    password: password, // Dalam production, harus di-hash dengan bcryptjs
    createdAt: new Date()
  };

  users.push(newUser);

  res.status(201).json({
    status: 'success',
    message: 'Registrasi berhasil',
    user: { id: newUser.id, phone: newUser.phone }
  });
});

// Login user
app.post('/api/auth/login', (req, res) => {
  const { phone, password } = req.body;

  const user = users.find(u => u.phone === phone && u.password === password);

  if (!user) {
    return res.status(401).json({ error: 'Phone atau password salah' });
  }

  const token = jwt.sign(
    { id: user.id, phone: user.phone },
    process.env.JWT_SECRET || 'secret-key',
    { expiresIn: '24h' }
  );

  res.json({
    status: 'success',
    message: 'Login berhasil',
    token,
    user: { id: user.id, phone: user.phone }
  });
});

// ==========================================
// 5. PACKAGE ENDPOINTS
// ==========================================

// Get all packages
app.get('/api/packages', (req, res) => {
  res.json({
    status: 'success',
    data: packages
  });
});

// Get package by ID
app.get('/api/packages/:id', (req, res) => {
  const pkg = packages[req.params.id];

  if (!pkg) {
    return res.status(404).json({ error: 'Paket tidak ditemukan' });
  }

  res.json({
    status: 'success',
    data: pkg
  });
});

// ==========================================
// 6. PAYMENT ENDPOINTS
// ==========================================

// Initiate payment
app.post('/api/payments/initiate', verifyToken, (req, res) => {
  const { packageId } = req.body;
  const pkg = packages[packageId];

  if (!pkg) {
    return res.status(404).json({ error: 'Paket tidak ditemukan' });
  }

  // Generate QRIS code (dalam production, gunakan library qrcode atau Midtrans)
  const paymentId = Date.now().toString();
  const transaction = {
    id: paymentId,
    userId: req.user.id,
    packageId,
    amount: pkg.price,
    status: 'pending', // pending, success, failed
    qrisCode: `https://qris.example.com/qr/${paymentId}`,
    createdAt: new Date(),
    expiresAt: new Date(Date.now() + 10 * 60000) // 10 menit
  };

  transactions.push(transaction);

  res.json({
    status: 'success',
    message: 'Payment initiated',
    data: {
      paymentId,
      amount: pkg.price,
      packageName: pkg.name,
      qrisCode: transaction.qrisCode,
      expiresAt: transaction.expiresAt
    }
  });
});

// Verify payment
app.post('/api/payments/verify', verifyToken, (req, res) => {
  const { paymentId } = req.body;

  const transaction = transactions.find(t => t.id === paymentId);

  if (!transaction) {
    return res.status(404).json({ error: 'Transaksi tidak ditemukan' });
  }

  if (transaction.userId !== req.user.id) {
    return res.status(403).json({ error: 'Anda tidak berhak mengakses transaksi ini' });
  }

  // Dalam production, verifikasi dengan payment gateway (Midtrans, GoPay, dll)
  // Simulasi payment success
  transaction.status = 'success';

  // Generate voucher
  const voucher = generateVoucher(transaction);
  vouchers.push(voucher);

  res.json({
    status: 'success',
    message: 'Pembayaran berhasil',
    voucher: {
      code: voucher.code,
      username: voucher.username,
      password: voucher.password,
      expiresAt: voucher.expiresAt,
      duration: packages[transaction.packageId].name
    }
  });
});

// Get payment status
app.get('/api/payments/:paymentId', verifyToken, (req, res) => {
  const transaction = transactions.find(t => t.id === req.params.paymentId);

  if (!transaction) {
    return res.status(404).json({ error: 'Transaksi tidak ditemukan' });
  }

  if (transaction.userId !== req.user.id) {
    return res.status(403).json({ error: 'Anda tidak berhak mengakses transaksi ini' });
  }

  res.json({
    status: 'success',
    data: {
      paymentId: transaction.id,
      amount: transaction.amount,
      status: transaction.status,
      createdAt: transaction.createdAt
    }
  });
});

// ==========================================
// 7. VOUCHER ENDPOINTS
// ==========================================

// Function untuk generate voucher
function generateVoucher(transaction) {
  const pkg = packages[transaction.packageId];
  const code = generateRandomCode(8);
  const username = `WIFI${Date.now().toString().slice(-5)}`;
  const password = generateRandomCode(6);

  const expiresAt = new Date();
  if (pkg.unit === 'hour') {
    expiresAt.setHours(expiresAt.getHours() + pkg.duration);
  } else if (pkg.unit === 'day') {
    expiresAt.setDate(expiresAt.getDate() + pkg.duration);
  }

  return {
    code,
    username,
    password,
    transactionId: transaction.id,
    userId: transaction.userId,
    packageId: transaction.packageId,
    status: 'active', // active, used, expired
    createdAt: new Date(),
    expiresAt
  };
}

function generateRandomCode(length) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

// Redeem voucher
app.post('/api/vouchers/:code/redeem', (req, res) => {
  const voucher = vouchers.find(v => v.code === req.params.code);

  if (!voucher) {
    return res.status(404).json({ error: 'Voucher tidak ditemukan' });
  }

  if (voucher.status === 'used') {
    return res.status(400).json({ error: 'Voucher sudah digunakan' });
  }

  if (new Date() > voucher.expiresAt) {
    return res.status(400).json({ error: 'Voucher sudah expired' });
  }

  voucher.status = 'used';
  voucher.usedAt = new Date();

  res.json({
    status: 'success',
    message: 'Voucher berhasil diredeemkan',
    data: {
      username: voucher.username,
      password: voucher.password,
      expiresAt: voucher.expiresAt
    }
  });
});

// Get voucher status
app.get('/api/vouchers/:code', verifyToken, (req, res) => {
  const voucher = vouchers.find(v => v.code === req.params.code && v.userId === req.user.id);

  if (!voucher) {
    return res.status(404).json({ error: 'Voucher tidak ditemukan' });
  }

  const remainingTime = voucher.expiresAt - new Date();
  const isExpired = remainingTime <= 0;

  res.json({
    status: 'success',
    data: {
      code: voucher.code,
      status: isExpired ? 'expired' : voucher.status,
      expiresAt: voucher.expiresAt,
      remainingMinutes: Math.floor(remainingTime / 60000)
    }
  });
});

// ==========================================
// 8. TRANSACTION ENDPOINTS
// ==========================================

// Get user transaction history
app.get('/api/transactions', verifyToken, (req, res) => {
  const userTransactions = transactions.filter(t => t.userId === req.user.id);

  res.json({
    status: 'success',
    data: userTransactions.map(t => ({
      id: t.id,
      packageName: packages[t.packageId].name,
      amount: t.amount,
      status: t.status,
      createdAt: t.createdAt
    }))
  });
});

// Get transaction detail
app.get('/api/transactions/:id', verifyToken, (req, res) => {
  const transaction = transactions.find(t => t.id === req.params.id);

  if (!transaction) {
    return res.status(404).json({ error: 'Transaksi tidak ditemukan' });
  }

  if (transaction.userId !== req.user.id) {
    return res.status(403).json({ error: 'Anda tidak berhak mengakses transaksi ini' });
  }

  res.json({
    status: 'success',
    data: transaction
  });
});

// ==========================================
// 9. USER ENDPOINTS
// ==========================================

// Get user profile
app.get('/api/users/me', verifyToken, (req, res) => {
  const user = users.find(u => u.id === req.user.id);

  if (!user) {
    return res.status(404).json({ error: 'User tidak ditemukan' });
  }

  res.json({
    status: 'success',
    data: {
      id: user.id,
      phone: user.phone,
      createdAt: user.createdAt
    }
  });
});

// ==========================================
// 10. ERROR HANDLING
// ==========================================

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({
    status: 'error',
    message: 'Internal server error',
    error: err.message
  });
});

// ==========================================
// 11. START SERVER
// ==========================================

app.listen(PORT, () => {
  console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
  console.log(`
  📚 API Documentation:
  
  AUTH:
  - POST /api/auth/register
  - POST /api/auth/login
  
  PACKAGES:
  - GET /api/packages
  - GET /api/packages/:id
  
  PAYMENTS:
  - POST /api/payments/initiate
  - POST /api/payments/verify
  - GET /api/payments/:paymentId
  
  VOUCHERS:
  - GET /api/vouchers/:code
  - POST /api/vouchers/:code/redeem
  
  TRANSACTIONS:
  - GET /api/transactions
  - GET /api/transactions/:id
  
  USERS:
  - GET /api/users/me
  `);
});

module.exports = app;

╔══════════════════════════════════════════════════════════════╗
║   QUICK SETUP CHECKLIST - WiFi Voucher System                ║
║   Windows • Frontend + Backend • Untuk Pemula                ║
╚══════════════════════════════════════════════════════════════╝

═══════════════════════════════════════════════════════════════
FASE 1: PERSIAPAN (Sebelum Mulai)
═══════════════════════════════════════════════════════════════

☐ Persiapan
  ├─ [ ] Windows 7+ installed
  ├─ [ ] Internet connection ready
  ├─ [ ] Admin access ke komputer
  ├─ [ ] Buat folder: D:\wifi-voucher-system\
  └─ [ ] Copy semua file ke folder tersebut

☐ Yang Anda Butuhkan
  ├─ [ ] Browser (Chrome, Firefox, Edge)
  ├─ [ ] Notepad atau VS Code
  ├─ [ ] File Explorer
  └─ [ ] Command Prompt (built-in Windows)

═══════════════════════════════════════════════════════════════
FASE 2: INSTALL NODE.JS (5 Menit)
═══════════════════════════════════════════════════════════════

☐ Download Node.js
  ├─ [ ] 1. Buka: https://nodejs.org/
  ├─ [ ] 2. Klik tombol hijau "LTS"
  ├─ [ ] 3. File .msi akan download otomatis
  └─ [ ] 4. Tunggu sampai selesai

☐ Install Node.js
  ├─ [ ] 1. Double-click file node-vXXX-x64.msi
  ├─ [ ] 2. Klik "I Agree"
  ├─ [ ] 3. Klik Next sampai Finish
  ├─ [ ] 4. Biarkan setting default
  ├─ [ ] 5. Klik "Install"
  ├─ [ ] 6. Tunggu 2 menit
  └─ [ ] 7. Klik "Finish"

☐ Verifikasi Install
  ├─ [ ] 1. Buka Command Prompt (Windows key + R, ketik: cmd)
  ├─ [ ] 2. Ketik: node --version
  ├─ [ ] 3. Seharusnya muncul: v18.XXXX atau lebih tinggi
  ├─ [ ] 4. Ketik: npm --version
  └─ [ ] 5. Seharusnya muncul: 9.XXXX atau lebih tinggi

  ✅ Jika muncul versi = OK!
  ❌ Jika error = Tutup CMD dan buka ulang, coba lagi

═══════════════════════════════════════════════════════════════
FASE 3: DOWNLOAD & SETUP FOLDER (2 Menit)
═══════════════════════════════════════════════════════════════

☐ Siapkan Folder Project
  ├─ [ ] 1. Buka File Explorer
  ├─ [ ] 2. Pergi ke D:\ atau drive pilihan
  ├─ [ ] 3. Klik kanan → New → Folder
  ├─ [ ] 4. Beri nama: wifi-voucher-system
  ├─ [ ] 5. Double-click folder untuk masuk
  └─ [ ] 6. Folder siap menerima file

☐ Copy File Aplikasi
  ├─ [ ] 1. Ambil semua 9 file dari saya:
  │   ├─ wifi_voucher_app.html
  │   ├─ wifi_voucher_app_advanced.html
  │   ├─ backend_template.js
  │   ├─ package.json
  │   ├─ .env
  │   ├─ README.md
  │   ├─ DOKUMENTASI.md
  │   ├─ SETUP_GUIDE.md
  │   └─ FILE_INDEX.md
  ├─ [ ] 2. Copy semua file ke D:\wifi-voucher-system\
  ├─ [ ] 3. Verify semua file sudah ada
  └─ [ ] 4. Done!

═══════════════════════════════════════════════════════════════
FASE 4: INSTALL DEPENDENCIES (5 Menit)
═══════════════════════════════════════════════════════════════

☐ Buka Terminal di Folder Project
  ├─ [ ] 1. Buka File Explorer → navigate ke folder project
  ├─ [ ] 2. Tekan Ctrl+L (address bar akan fokus)
  ├─ [ ] 3. Ketik: cmd
  ├─ [ ] 4. Tekan Enter
  └─ [ ] 5. Terminal terbuka di folder project

  💡 Anda akan lihat: D:\wifi-voucher-system>

☐ Install Dependencies
  ├─ [ ] 1. Di terminal, ketik:
  │       npm install
  ├─ [ ] 2. Tekan Enter
  ├─ [ ] 3. JANGAN TUTUP TERMINAL sambil proses
  ├─ [ ] 4. Tunggu 2-3 menit...
  ├─ [ ] 5. Akan muncul banyak text (itu normal)
  ├─ [ ] 6. Tunggu sampai muncul: "up to date"
  └─ [ ] 7. Selesai! Folder node_modules otomatis dibuat

  ⏳ TIPS: Jangan close terminal sampai "up to date"

═══════════════════════════════════════════════════════════════
FASE 5: SETUP FILE .ENV (2 Menit)
═══════════════════════════════════════════════════════════════

☐ Edit File .env
  ├─ [ ] 1. Cari file bernama ".env" di folder
  ├─ [ ] 2. Klik kanan → Open with → Notepad
  ├─ [ ] 3. File akan terbuka di Notepad
  └─ [ ] 4. Edit isi file menjadi:

  ┌─────────────────────────────────────────┐
  │ PORT=5000                               │
  │ NODE_ENV=development                    │
  │ JWT_SECRET=your-secret-key-dev          │
  │ DATABASE_URL=./voucher.db               │
  └─────────────────────────────────────────┘

  ├─ [ ] 5. Save file (Ctrl+S)
  ├─ [ ] 6. Close Notepad
  └─ [ ] 7. Done!

  💡 TIPS: Jangan ubah PORT, gunakan 5000

═══════════════════════════════════════════════════════════════
FASE 6: JALANKAN BACKEND (2 Menit)
═══════════════════════════════════════════════════════════════

☐ Start Backend Server
  ├─ [ ] 1. Di terminal (yang masih terbuka), ketik:
  │       npm run dev
  ├─ [ ] 2. Tekan Enter
  ├─ [ ] 3. Tunggu beberapa detik
  ├─ [ ] 4. Seharusnya muncul text seperti:
  │       🚀 Server berjalan di http://localhost:5000
  │       📚 API Documentation:
  │       ...
  ├─ [ ] 5. Server sudah jalan!
  └─ [ ] 6. ⚠️ JANGAN TUTUP TERMINAL INI!

  ✅ Jika muncul "Server berjalan" = BERHASIL!
  ❌ Jika error = Scroll up, lihat error message

═══════════════════════════════════════════════════════════════
FASE 7: JALANKAN FRONTEND (2 Menit)
═══════════════════════════════════════════════════════════════

☐ Buka Frontend di Browser
  ├─ [ ] 1. Buka File Explorer → folder project
  ├─ [ ] 2. Cari file: wifi_voucher_app.html
  ├─ [ ] 3. Klik kanan → Open with → Chrome/Firefox/Edge
  ├─ [ ] 4. Browser membuka aplikasi
  ├─ [ ] 5. Anda akan lihat interface WiFi Voucher System
  └─ [ ] 6. Aplikasi sudah jalan!

  ✅ Jika muncul chat interface = BERHASIL!
  ❌ Jika blank/error = Scroll down di frontend file, cek console

═══════════════════════════════════════════════════════════════
FASE 8: TEST APLIKASI (5 Menit)
═══════════════════════════════════════════════════════════════

☐ Test Menu Utama
  ├─ [ ] 1. Buka aplikasi di browser
  ├─ [ ] 2. Klik menu: 📡 Paket Internet
  ├─ [ ] 3. Seharusnya muncul daftar paket WiFi
  └─ [ ] 4. ✅ Jika muncul = OK!

☐ Test Pembelian Paket
  ├─ [ ] 1. Pilih salah satu paket (misal: 24 Jam)
  ├─ [ ] 2. Seharusnya muncul QR Code dummy
  ├─ [ ] 3. Klik tombol "✅ Sudah Bayar"
  ├─ [ ] 4. Seharusnya muncul voucher dengan:
  │       - Username: WIFI12345
  │       - Password: ABCD123
  │       - Durasi: 24 Jam
  └─ [ ] 5. ✅ Jika muncul = OK!

☐ Test Riwayat Transaksi
  ├─ [ ] 1. Klik menu: 💰 Riwayat Transaksi
  ├─ [ ] 2. Seharusnya muncul transaksi yang baru dibuat
  ├─ [ ] 3. Lihat tanggal, paket, dan harga
  └─ [ ] 4. ✅ Jika muncul = OK!

☐ Test Menu Lain
  ├─ [ ] 1. Klik: ✅ Cek Status Voucher
  ├─ [ ] 2. Klik: ℹ️ Bantuan/Info
  ├─ [ ] 3. Klik: 💬 Chat Admin
  └─ [ ] 4. ✅ Semua menu bisa diklik = OK!

═══════════════════════════════════════════════════════════════
FASE 9: CUSTOMIZE APLIKASI (5 Menit) - OPTIONAL
═══════════════════════════════════════════════════════════════

☐ Ubah Warna Aplikasi
  ├─ [ ] 1. Buka wifi_voucher_app.html dengan Notepad
  ├─ [ ] 2. Tekan Ctrl+F → cari: ":root"
  ├─ [ ] 3. Ubah nilai warna:
  │       --primary: #25D366     (hijau WhatsApp)
  │       --secondary: #128C7E   (teal)
  │       --accent: #667eea      (ungu)
  ├─ [ ] 4. Untuk ubah warna, ganti kode hex:
  │       Merah: #dc3545
  │       Biru: #0066cc
  │       Oranye: #ff8c00
  │       Hijau Tua: #006400
  ├─ [ ] 5. Save (Ctrl+S)
  ├─ [ ] 6. Refresh browser (Ctrl+R)
  └─ [ ] 7. Lihat warna berubah

☐ Ubah Nama Aplikasi
  ├─ [ ] 1. Tekan Ctrl+F → cari: "WiFi Voucher System"
  ├─ [ ] 2. Ganti dengan nama brand Anda
  ├─ [ ] 3. Cari: "TRANSAKSI VOUCHER WIFI + PEMBAYARAN QRIS"
  ├─ [ ] 4. Ganti dengan tagline Anda
  ├─ [ ] 5. Save dan refresh browser
  └─ [ ] 6. Nama aplikasi berubah

☐ Ubah Harga Paket
  ├─ [ ] 1. Tekan Ctrl+F → cari: "packages = {"
  ├─ [ ] 2. Ubah nilai price sesuai kebutuhan
  │       Contoh:
  │       '1jam': { name: '1 Jam', price: 2000 },
  │       '3jam': { name: '3 Jam', price: 5000 },
  │       dst
  ├─ [ ] 3. Save dan refresh browser
  └─ [ ] 4. Harga berubah di aplikasi

═══════════════════════════════════════════════════════════════
FASE 10: SHUTDOWN & RESTART (Setiap Kali)
═══════════════════════════════════════════════════════════════

☐ Setelah Selesai (Shutdown)
  ├─ [ ] 1. Klik terminal backend
  ├─ [ ] 2. Tekan Ctrl+C
  ├─ [ ] 3. Ketik: Y (yes)
  ├─ [ ] 4. Tekan Enter
  ├─ [ ] 5. Terminal akan tutup
  └─ [ ] 6. Aplikasi berhenti

☐ Saat Ingin Pakai Lagi (Restart)
  ├─ [ ] 1. Buka Command Prompt
  ├─ [ ] 2. Navigate ke folder project: cd D:\wifi-voucher-system
  ├─ [ ] 3. Ketik: npm run dev
  ├─ [ ] 4. Tunggu sampai "Server berjalan" muncul
  ├─ [ ] 5. Buka file HTML di browser
  └─ [ ] 6. Aplikasi sudah jalan lagi

═══════════════════════════════════════════════════════════════
TROUBLESHOOTING QUICK REFERENCE
═══════════════════════════════════════════════════════════════

❌ PROBLEM                      ✅ SOLUTION
─────────────────────────────────────────────────────────────
node is not recognized          Restart komputer & CMD
npm install error               npm cache clean --force
Port 5000 already in use        Ubah PORT di .env jadi 5001
Cannot find module              npm install (ulangi)
Frontend blank/error            Refresh browser (Ctrl+R)
Backend error saat npm run dev  Cek error message di terminal
File tidak bisa di-edit         Administrator access needed

═══════════════════════════════════════════════════════════════
FILE YANG PERLU ANDA KETAHUI
═══════════════════════════════════════════════════════════════

📁 FOLDER YANG PENTING:
├── node_modules/        (Otomatis dibuat, jangan ubah)
├── wifi_voucher_app.html  (Frontend aplikasi - BUKA INI)
├── backend_template.js  (Backend logic)
├── package.json        (List dependencies)
└── .env               (Setting backend)

📄 FILE YANG MUNGKIN ANDA UBAH:
├── wifi_voucher_app.html  (Edit warna, nama, harga)
└── .env                   (Edit PORT, JWT_SECRET)

═══════════════════════════════════════════════════════════════
USEFUL SHORTCUTS
═══════════════════════════════════════════════════════════════

🖥️ TERMINAL
├── Ctrl+C           = Stop backend
├── Ctrl+L           = Clear terminal
├── Arrow Up         = Repeat command sebelumnya
└── cd nama_folder   = Change directory

🌐 BROWSER
├── Ctrl+R           = Refresh halaman
├── F12              = Buka Developer Tools (debug)
├── Ctrl+Shift+Del   = Clear cache
└── Ctrl+L           = Focus address bar

📝 NOTEPAD
├── Ctrl+S           = Save
├── Ctrl+F           = Find/Replace
├── Ctrl+A           = Select all
└── Ctrl+H           = Replace semua

═══════════════════════════════════════════════════════════════
COMPLETION CHECKLIST - TANDAI JIKA SUDAH SELESAI
═══════════════════════════════════════════════════════════════

INSTALLATION:
☐ Node.js installed
☐ npm installed & verified
☐ Folder project dibuat
☐ Semua file di-copy

BACKEND SETUP:
☐ npm install selesai
☐ File .env dibuat
☐ npm run dev berjalan
☐ Terminal tidak ditutup

FRONTEND SETUP:
☐ File HTML bisa dibuka di browser
☐ Chat interface muncul
☐ Menu bisa diklik

TESTING:
☐ Paket bisa dipilih
☐ Voucher bisa dibuat
☐ Transaksi bisa dilihat
☐ Semua menu berfungsi

OPTIONAL:
☐ Warna sudah dikustomisasi
☐ Nama aplikasi sudah diganti
☐ Harga paket sudah disesuaikan

═══════════════════════════════════════════════════════════════
STATUS: JIKA SEMUA ✅ = SETUP BERHASIL! 🎉
═══════════════════════════════════════════════════════════════

Selamat! Anda sudah berhasil setup:
✅ Frontend aplikasi WiFi Voucher
✅ Backend server Node.js
✅ Sistem transaksi lengkap
✅ Voucher generation otomatis

Sekarang Anda bisa:
🎯 Menjalankan aplikasi kapan saja
🎨 Mengcustomize sesuai kebutuhan
💾 Menyimpan data transaksi
🚀 Siap untuk next step (database, payment gateway, deploy)

═══════════════════════════════════════════════════════════════

NEXT STEPS:
1. Baca DOKUMENTASI.md untuk understand kode lebih dalam
2. Coba ubah harga & paket sesuai kebutuhan
3. Invite teman untuk test aplikasi
4. Backup semua file ke cloud storage
5. Siapkan database jika ingin menyimpan data permanen

═══════════════════════════════════════════════════════════════

SELAMAT MENGGUNAKAN! 🚀
Jika ada pertanyaan, jangan ragu untuk bertanya!

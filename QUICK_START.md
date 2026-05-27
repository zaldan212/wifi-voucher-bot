╔═══════════════════════════════════════════════════════════════╗
║   QUICK START - 5 LANGKAH UTAMA (Yang Paling Penting)       ║
║   WiFi Voucher System • Windows • ~30 Menit                  ║
╚═══════════════════════════════════════════════════════════════╝

🎯 TUJUAN: Setup aplikasi WiFi Voucher agar bisa dipakai

─────────────────────────────────────────────────────────────

LANGKAH 1: INSTALL NODE.JS ⏰ 5 menit
═════════════════════════════════════════════════════════════

1️⃣ Buka browser → https://nodejs.org/
2️⃣ Klik tombol hijau besar "LTS" (download otomatis)
3️⃣ Double-click file yang di-download (.msi)
4️⃣ Klik "I Agree" → Next → Next → Finish
5️⃣ Tunggu instalasi selesai

✅ VERIFIKASI:
   - Buka Command Prompt (Windows Start → ketik "cmd")
   - Ketik: node --version
   - Seharusnya muncul: v18.XXXX (atau lebih tinggi)
   - Jika muncul, berarti BERHASIL! ✅

❌ JIKA ERROR:
   - Tutup Command Prompt dan buka ulang
   - Atau restart komputer
   - Coba lagi: node --version

─────────────────────────────────────────────────────────────

LANGKAH 2: SIAPKAN FOLDER PROJECT ⏰ 2 menit
═════════════════════════════════════════════════════════════

1️⃣ Buka File Explorer
2️⃣ Pergi ke D:\ (atau drive pilihan)
3️⃣ Klik kanan → New → Folder
4️⃣ Beri nama: wifi-voucher-system
5️⃣ Double-click folder untuk masuk
6️⃣ Copy SEMUA 9 file dari saya ke sini:
   ✓ wifi_voucher_app.html
   ✓ wifi_voucher_app_advanced.html
   ✓ backend_template.js
   ✓ package.json
   ✓ .env
   ✓ README.md
   ✓ DOKUMENTASI.md
   ✓ SETUP_GUIDE.md
   ✓ FILE_INDEX.md

✅ VERIFIKASI:
   - Lihat folder berisi 9 file tersebut
   - Jika semua ada, lanjut ke langkah 3

─────────────────────────────────────────────────────────────

LANGKAH 3: INSTALL DEPENDENCIES ⏰ 5 menit
═════════════════════════════════════════════════════════════

1️⃣ Buka File Explorer → folder wifi-voucher-system
2️⃣ Tekan Ctrl+L (address bar fokus)
3️⃣ Ketik: cmd
4️⃣ Tekan Enter (terminal membuka)
5️⃣ Di terminal, ketik:
   npm install
6️⃣ Tekan Enter
7️⃣ ⏳ TUNGGU 2-3 MENIT (jangan tutup terminal!)
8️⃣ Tunggu sampai muncul: "up to date"

✅ VERIFIKASI:
   - Folder "node_modules" otomatis dibuat
   - Muncul "up to date" di terminal
   - Jika ada, berarti BERHASIL! ✅

❌ JIKA ERROR:
   - npm ERR! → Coba: npm cache clean --force
   - Tunggu 1 menit
   - Coba: npm install lagi

─────────────────────────────────────────────────────────────

LANGKAH 4: JALANKAN BACKEND ⏰ 2 menit
═════════════════════════════════════════════════════════════

1️⃣ Di terminal (yang masih terbuka), ketik:
   npm run dev
2️⃣ Tekan Enter
3️⃣ Tunggu beberapa detik
4️⃣ Seharusnya muncul:
   🚀 Server berjalan di http://localhost:5000

✅ VERIFIKASI:
   - Muncul "Server berjalan" = BERHASIL! ✅
   - ⚠️ JANGAN TUTUP TERMINAL INI!

❌ JIKA ERROR:
   - "Port 5000 already in use" → Ubah PORT di .env jadi 5001
   - Lalu jalankan npm run dev lagi

─────────────────────────────────────────────────────────────

LANGKAH 5: BUKA FRONTEND ⏰ 2 menit
═════════════════════════════════════════════════════════════

1️⃣ File Explorer → folder wifi-voucher-system
2️⃣ Cari file: wifi_voucher_app.html
3️⃣ Double-click file (atau klik kanan → Open with → Chrome)
4️⃣ Browser membuka aplikasi
5️⃣ Seharusnya muncul interface chat WiFi Voucher System

✅ VERIFIKASI:
   - Aplikasi membuka di browser
   - Ada menu: 📡 Paket Internet, ✅ Status, etc
   - Jika ada, berarti BERHASIL! ✅

❌ JIKA BLANK/ERROR:
   - Tekan F12 (Developer Tools)
   - Lihat tab "Console"
   - Jika ada error, cari solusinya di Google
   - Atau coba: Ctrl+Shift+Delete (clear cache) → Refresh

─────────────────────────────────────────────────────────────

🎉 SEKARANG APLIKASI SUDAH BERJALAN!
═════════════════════════════════════════════════════════════

Coba fitur-fitur:
  📡 Klik "Paket Internet"
  → Pilih paket WiFi
  → Klik "Sudah Bayar"
  → Lihat voucher dengan username & password

  💰 Klik "Riwayat Transaksi"
  → Lihat transaksi yang baru dibuat

  ✅ Klik "Cek Status"
  → Lihat status voucher

  ℹ️ Klik "Bantuan/Info"
  → Lihat informasi

Semua fitur berjalan? SEMPURNA! ✅

─────────────────────────────────────────────────────────────

💡 TIPS PENTING:
═════════════════════════════════════════════════════════════

1. JANGAN TUTUP TERMINAL BACKEND
   ⚠️ Jika ditutup, aplikasi berhenti
   ❌ Jangan: Klik X di terminal
   ✅ Boleh: Minimize (sembunyikan)

2. JIKA INGIN MATIKAN BACKEND
   ✅ Cara benar: Ctrl+C → Y → Enter
   ❌ Jangan: Paksa tutup

3. KALAU INGIN PAKAI LAGI BESOK
   ✅ Buka Command Prompt
   ✅ cd D:\wifi-voucher-system
   ✅ npm run dev
   ✅ Buka HTML file di browser

4. JIKA APLIKASI TIDAK BERUBAH
   ✅ Tekan Ctrl+R (refresh browser)
   ✅ Atau Ctrl+Shift+R (hard refresh)

5. JIKA MAU UBAH WARNA/HARGA
   ✅ Buka wifi_voucher_app.html dengan Notepad
   ✅ Edit warna atau harga
   ✅ Save (Ctrl+S)
   ✅ Refresh browser (Ctrl+R)

─────────────────────────────────────────────────────────────

❓ TROUBLESHOOTING CEPAT:
═════════════════════════════════════════════════════════════

MASALAH                          SOLUSI
──────────────────────────────────────────────────────────────
"node is not recognized"         → Restart komputer
npm install error                → npm cache clean --force
Port 5000 already in use          → Ubah PORT di .env ke 5001
Backend tidak jalan               → Cek apakah npm run dev error
Frontend blank/error              → Tekan F12 lihat console
File .env tidak bisa di-edit     → Open with Notepad (admin)
Terminal tertutup (backend stop)  → Buka terminal baru, npm run dev lagi

Jika masih error:
1. Copy error message
2. Cari di Google
3. Atau coba lagi langkah sebelumnya

─────────────────────────────────────────────────────────────

📋 FINAL CHECKLIST:
═════════════════════════════════════════════════════════════

Tandai jika sudah selesai:

☐ Node.js installed (cek dengan node --version)
☐ Folder project dibuat: D:\wifi-voucher-system
☐ 9 file di-copy ke folder project
☐ npm install selesai (ada folder node_modules)
☐ Backend running (npm run dev menampilkan "Server jalan")
☐ Frontend membuka di browser
☐ Menu aplikasi bisa diklik
☐ Paket bisa dipilih
☐ Voucher bisa dilihat

JIKA SEMUA ☑️ = SETUP BERHASIL! 🎉

─────────────────────────────────────────────────────────────

🚀 SELAMAT SETUP SELESAI!
═════════════════════════════════════════════════════════════

Anda sekarang punya:
✅ Aplikasi web WiFi Voucher yang berjalan
✅ Backend server yang aktif
✅ Sistem transaksi lengkap
✅ Voucher generation otomatis

Yang bisa Anda lakukan:
🎯 Menjalankan aplikasi kapan saja
🎨 Mengcustomize warna dan harga
💾 Membuat transaksi dan voucher
🚀 Siap untuk pengembangan lebih lanjut

─────────────────────────────────────────────────────────────

📚 LANGKAH BERIKUTNYA (Opsional):
═════════════════════════════════════════════════════════════

Minggu depan Anda bisa:
1. Baca DOKUMENTASI.md untuk mengerti kode
2. Ubah warna sesuai brand Anda
3. Ubah harga paket sesuai kebutuhan
4. Tambah paket baru jika mau
5. Setup database untuk menyimpan data permanen
6. Integrasi payment gateway (Midtrans)
7. Deploy ke hosting online

Tapi sekarang, nikmati dulu aplikasi yang sudah berjalan! 😄

─────────────────────────────────────────────────────────────

Jika ada yang tidak jelas atau error:

1. ✅ Baca ulang 5 langkah di atas
2. ✅ Cek checklist apakah semua sudah selesai
3. ✅ Lihat bagian "Troubleshooting Cepat"
4. ✅ Buka SETUP_STEP_BY_STEP.md untuk detail lebih lengkap
5. ✅ Buka VISUAL_GUIDE.md untuk gambar/diagram
6. ✅ Tanya di forum atau Google error message Anda

Jangan malu untuk tanya! Semua orang pernah pemula 😊

─────────────────────────────────────────────────────────────

═══════════════════════════════════════════════════════════════
QUICK COMMAND REFERENCE (Save this for later!)
═══════════════════════════════════════════════════════════════

Pertama kali setup:
$ cd D:\wifi-voucher-system
$ npm install
$ npm run dev

Setiap kali ingin pakai:
$ cd D:\wifi-voucher-system
$ npm run dev
(Tekan: Ctrl+C untuk stop)

Jika ada error dependencies:
$ npm install --legacy-peer-deps

Jika cache corrupt:
$ npm cache clean --force

═══════════════════════════════════════════════════════════════

🎓 BELAJAR LEBIH LANJUT:

Website:
- Node.js: https://nodejs.org/
- JavaScript: https://javascript.info/
- Tutorials: https://www.w3schools.com/

YouTube:
- "Node.js Tutorial for Beginners"
- "JavaScript Basics"
- "Command Prompt Tutorial"

─────────────────────────────────────────────────────────────

SELESAI! 🎉

Anda sudah berhasil setup WiFi Voucher System!

Ini adalah pencapaian yang bagus karena:
✨ Anda belajar command prompt
✨ Anda belajar npm & Node.js
✨ Anda punya aplikasi working
✨ Anda siap untuk development lebih lanjut

Selamat! 🚀

═══════════════════════════════════════════════════════════════

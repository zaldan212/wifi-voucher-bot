╔════════════════════════════════════════════════════════════════╗
║   PANDUAN SETUP WiFi VOUCHER SYSTEM                           ║
║   Windows + Frontend + Backend (Untuk Pemula)                 ║
║   Waktu Estimasi: 45 menit                                    ║
╚════════════════════════════════════════════════════════════════╝

====== PERSIAPAN AWAL (5 MENIT) ======

Sebelum mulai, pastikan:
✅ Windows 7 atau lebih baru
✅ Internet connection stabil
✅ Administrator access
✅ Folder khusus untuk project (misal: D:\Projects)

---

## STEP 1: INSTALL NODE.JS (5 MENIT)

Node.js adalah "mesin" yang menjalankan backend aplikasi Anda.

### LANGKAH 1.1: Download Node.js
1. Buka browser → https://nodejs.org/
2. Klik tombol besar berwarna hijau "LTS" (Long Term Support)
3. File akan otomatis download (.msi file)
4. Tunggu sampai selesai

   💡 TIPS: Pilih versi LTS karena lebih stabil

### LANGKAH 1.2: Install Node.js
1. Buka folder Download → cari file "node-vXXX-x64.msi"
2. Double-click file tersebut
3. Klik "I agree to the licenses" → Next
4. Klik Next terus sampai finish
5. Biarkan semua setting default
6. Klik "Install" → wait...
7. Klik "Finish"

   ⏳ Tunggu ~2 menit proses instalasi

### LANGKAH 1.3: Verifikasi Instalasi
1. Buka Windows Start Menu
2. Ketik: "Command Prompt" → Enter (atau cari "cmd")
3. Ketik ini dan tekan Enter:
   ```
   node --version
   ```
4. Seharusnya muncul: v18.XXXX (versi nomor)
5. Ketik ini dan tekan Enter:
   ```
   npm --version
   ```
6. Seharusnya muncul: 9.XXXX (versi nomor)

   ✅ Jika muncul versi, berarti instalasi BERHASIL!

   ❌ Jika error? Tutup CMD dan buka ulang, coba lagi

---

## STEP 2: DOWNLOAD APLIKASI (2 MENIT)

### LANGKAH 2.1: Buat Folder Project
1. Buka File Explorer (Windows logo + E)
2. Navigasi ke drive yang ingin (misal: D:\)
3. Klik kanan → New → Folder
4. Beri nama: "wifi-voucher-system"
5. Double-click folder untuk masuk ke dalamnya

### LANGKAH 2.2: Download File Aplikasi
Anda seharusnya sudah punya 9 file dari saya:
- wifi_voucher_app.html
- backend_template.js
- package.json
- .env
- SETUP_GUIDE.md
- dll

1. Copy semua file tersebut
2. Paste ke folder: D:\wifi-voucher-system\

   ✅ Sekarang folder Anda berisi semua file

---

## STEP 3: SETUP BACKEND (20 MENIT)

### LANGKAH 3.1: Buka Terminal di Folder Project
1. Buka File Explorer → navigasi ke D:\wifi-voucher-system\
2. Tekan Ctrl+L (address bar akan fokus)
3. Ketik: cmd
4. Tekan Enter

   ✅ Terminal akan membuka di folder project Anda
   Anda akan lihat: D:\wifi-voucher-system>

### LANGKAH 3.2: Install Dependencies
Ini seperti "mengunduh peralatan" yang dibutuhkan aplikasi.

1. Di terminal, ketik ini dan tekan Enter:
   ```
   npm install
   ```

2. Tunggu proses selesai... (~2-3 menit)
3. Akan muncul banyak text, itu normal
4. Tunggu sampai selesai dan muncul: "up to date"

   ⏳ JANGAN TUTUP TERMINAL sambil proses!
   ✅ Folder baru "node_modules" akan muncul otomatis

### LANGKAH 3.3: Cek File .env
File .env adalah "setting" untuk backend Anda.

1. Buka file `.env` dengan Notepad
   - Klik kanan file → Open with → Notepad
2. Isi file dengan ini:
   ```
   PORT=5000
   NODE_ENV=development
   JWT_SECRET=your-secret-key-dev
   ```
3. Save (Ctrl+S)

   ✅ Backend sudah siap!

### LANGKAH 3.4: Jalankan Backend
1. Di terminal yang sama, ketik:
   ```
   npm run dev
   ```

2. Tunggu beberapa detik, seharusnya muncul:
   ```
   🚀 Server berjalan di http://localhost:5000
   ```

   ✅ BACKEND SUDAH JALAN!
   💡 JANGAN TUTUP TERMINAL INI

---

## STEP 4: SETUP FRONTEND (5 MENIT)

Backend sudah jalan. Sekarang frontend!

### LANGKAH 4.1: Buka File HTML
1. Buka File Explorer → D:\wifi-voucher-system\
2. Cari file: wifi_voucher_app.html
3. Klik kanan → Open with → Google Chrome (atau browser pilihan)

   ✅ Aplikasi akan membuka di browser!

### LANGKAH 4.2: Update API URL (Penting!)
File HTML perlu tahu di mana backend-nya.

1. Buka file `wifi_voucher_app.html` dengan Notepad
   - Klik kanan → Open with → Notepad
2. Tekan Ctrl+F (Find) → cari: "API_BASE_URL"
3. Jika ada, pastikan isinya:
   ```javascript
   const API_BASE_URL = 'http://localhost:5000/api';
   ```
4. Jika tidak ada, tidak apa-apa, aplikasi bisa jalan dengan mode lokal
5. Save (Ctrl+S)

---

## STEP 5: TEST APLIKASI (10 MENIT)

Sekarang kita test aplikasi sudah bisa dipakai!

### LANGKAH 5.1: Test Frontend
Di browser yang sudah membuka aplikasi:

1. Klik menu: 📡 Paket Internet
2. Pilih salah satu paket
3. Klik tombol "Sudah Bayar"
4. Seharusnya muncul voucher dengan username & password

   ✅ Jika berhasil, frontend OK!

### LANGKAH 5.2: Test Backend (Optional)
Jika Anda ingin test API backend:

1. Buka browser baru
2. Ketik di address bar:
   ```
   http://localhost:5000/api/packages
   ```
3. Tekan Enter
4. Seharusnya muncul JSON data packages

   ✅ Jika muncul data, backend OK!

### LANGKAH 5.3: Lihat Data Transaksi
Di aplikasi browser:

1. Klik menu "💰 Riwayat Transaksi"
2. Seharusnya muncul transaksi yang Anda buat tadi

   ✅ Semua sudah berfungsi!

---

## STEP 6: CUSTOMIZE APLIKASI (Bonus - 5 MENIT)

Sekarang mari ubah warna dan teks sesuai brand Anda!

### LANGKAH 6.1: Edit Warna Aplikasi
1. Buka `wifi_voucher_app.html` dengan Notepad
2. Tekan Ctrl+F → cari: ":root"
3. Anda akan melihat:
   ```css
   :root {
       --primary: #25D366;      /* Warna hijau WhatsApp */
       --secondary: #128C7E;    /* Warna teal */
       --accent: #667eea;       /* Warna ungu */
   }
   ```

4. Ubah sesuai brand Anda:
   - Untuk merah: #dc3545
   - Untuk biru: #0066cc
   - Untuk oranye: #ff8c00
   - Untuk hijau tua: #006400

5. Save dan refresh browser (Ctrl+R)

### LANGKAH 6.2: Edit Nama & Teks
1. Cari: "WiFi Voucher System"
2. Ganti dengan nama brand Anda
3. Cari: "TRANSAKSI VOUCHER WIFI + PEMBAYARAN QRIS"
4. Ganti dengan tagline Anda
5. Save dan refresh browser

---

## STEP 7: MENYIMPAN & SHUTDOWN (2 MENIT)

### LANGKAH 7.1: Matikan Backend (Setiap Selesai)
1. Klik terminal backend
2. Tekan Ctrl+C
3. Ketik: Y → Enter
4. Terminal akan tutup

### LANGKAH 7.2: Buka Ulang Backend (Saat Dibutuhkan)
1. Buka Terminal di folder project
2. Ketik: npm run dev
3. Backend jalan lagi

---

## TROUBLESHOOTING - JIKA ADA MASALAH

### ❌ Masalah: "node is not recognized"
**Solusi**:
1. Tutup semua Command Prompt
2. Install ulang Node.js
3. Restart komputer
4. Buka Command Prompt baru dan coba lagi

### ❌ Masalah: "npm install error"
**Solusi**:
1. Pastikan koneksi internet stabil
2. Coba ketik: npm cache clean --force
3. Coba npm install lagi
4. Jika masih error, gunakan: npm install --legacy-peer-deps

### ❌ Masalah: "Port 5000 already in use"
**Solusi**:
1. Ada aplikasi lain pakai port 5000
2. Ubah PORT di file .env menjadi 5001
3. Jalankan npm run dev lagi

### ❌ Masalah: Frontend tidak connect ke backend
**Solusi**:
1. Pastikan backend sudah jalan (lihat terminal)
2. Pastikan URL di HTML benar: http://localhost:5000/api
3. Refresh browser (Ctrl+R)

### ❌ Masalah: "Cannot find module 'express'"
**Solusi**:
1. Pastikan Anda sudah npm install
2. Jika sudah, coba: npm install express cors dotenv

---

## CHECKLIST SETUP LENGKAP ✅

- [ ] Node.js sudah install (cek dengan node --version)
- [ ] npm sudah install (cek dengan npm --version)
- [ ] Folder project sudah dibuat
- [ ] Semua file sudah di-copy ke folder
- [ ] npm install sudah dijalankan (ada folder node_modules)
- [ ] File .env sudah dibuat dengan isi PORT=5000
- [ ] Backend berjalan (npm run dev)
- [ ] Frontend bisa dibuka di browser
- [ ] Menu aplikasi bisa diklik
- [ ] Transaksi bisa dibuat
- [ ] Voucher bisa dilihat

Jika semua ✅ = Setup SELESAI!

---

## NEXT STEPS SETELAH SETUP

### Minggu Depan: Customization
- [ ] Ubah warna sesuai brand
- [ ] Ubah nama aplikasi
- [ ] Ubah harga paket
- [ ] Tambah/kurangi paket

### Minggu Ke-2: Database Setup
- [ ] Install SQLite atau PostgreSQL
- [ ] Connect database ke backend
- [ ] Setup tabel untuk transaksi

### Minggu Ke-3: Payment Gateway
- [ ] Daftar ke Midtrans
- [ ] Integrasi payment gateway
- [ ] Test pembayaran dengan uang asli

### Minggu Ke-4: Deploy
- [ ] Setup ke hosting (Heroku/AWS)
- [ ] Setup domain
- [ ] Go live!

---

## HELPFUL SHORTCUTS

Buat hidup lebih mudah:

### Terminal Shortcuts
- Ctrl+C = Stop backend
- Ctrl+L = Clear terminal
- Arrow Up = Repeat command sebelumnya
- Ctrl+A = Select all text

### Browser Shortcuts
- Ctrl+R = Refresh halaman
- F12 = Buka Developer Tools (untuk debug)
- Ctrl+Shift+Delete = Clear cache
- Ctrl+L = Focus address bar

### Notepad Shortcuts
- Ctrl+S = Save
- Ctrl+F = Find/Replace
- Ctrl+H = Replace
- Ctrl+A = Select all

---

## TIPS UNTUK PEMULA

1. **Baca Error Messages** - Jangan takut dengan error, baca pesan errornya
2. **Google It** - Jika error, copy-paste error message ke Google
3. **Stacktrace** - Perhatikan nomor line yang error
4. **Ask ChatGPT** - Jika bingung, tanya ke ChatGPT dengan detail
5. **Take Break** - Jika pusing, istirahat 5 menit

---

## RESOURCES YANG BERGUNA

📚 Belajar lebih lanjut:
- https://nodejs.org/ (Node.js official)
- https://www.w3schools.com/ (HTML/CSS/JS tutorial)
- https://stackoverflow.com/ (Tanya jawab programming)
- https://discord.gg/nodejs (Node.js community)

---

## NEED HELP?

Jika ada yang tidak jelas:
1. Baca ulang step ini
2. Cek troubleshooting section
3. Tonton video tutorial Node.js di YouTube
4. Tanya di forum developer lokal
5. Copy error message dan cari solusinya

---

🎉 SELAMAT SETUP! 🎉

Jika semua langkah selesai, Anda sudah punya aplikasi WiFi Voucher yang working!

Sekarang Anda bisa:
✅ Melihat aplikasi berjalan
✅ Membuat transaksi
✅ Generate voucher
✅ Customize sesuai kebutuhan
✅ Siap untuk production later

Anda sudah hebat! 🚀

---

Questions? Hubungi saya untuk bantuan lebih lanjut!

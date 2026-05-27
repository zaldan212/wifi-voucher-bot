╔═══════════════════════════════════════════════════════════════╗
║   COMMAND REFERENCE & HELPFUL RESOURCES                       ║
║   WiFi Voucher System - Setup Guide                           ║
╚═══════════════════════════════════════════════════════════════╝

═══════════════════════════════════════════════════════════════
PART 1: COMMAND REFERENCE
═══════════════════════════════════════════════════════════════

Semua command yang Anda butuhkan di Windows Command Prompt:

### NAVIGASI FOLDER
─────────────────────────────────────────────────────────────

Command: cd nama_folder
Fungsi: Masuk ke dalam folder
Contoh:
  cd D:\
  cd wifi-voucher-system
  cd Desktop

Command: cd ..
Fungsi: Keluar dari folder (ke parent folder)
Contoh:
  Jika di: D:\wifi-voucher-system
  Ketik: cd ..
  Hasilnya: D:\

Command: dir
Fungsi: Lihat daftar file & folder di current folder
Contoh:
  dir
  (Akan muncul list file & folder)

Command: cls
Fungsi: Clear/membersihkan terminal
Contoh:
  cls
  (Terminal jadi kosong, bersih)

---

### NODE.JS & NPM COMMANDS
─────────────────────────────────────────────────────────────

Command: node --version
Fungsi: Lihat versi Node.js yang terinstall
Contoh:
  node --version
  Output: v18.17.0

Command: npm --version
Fungsi: Lihat versi npm yang terinstall
Contoh:
  npm --version
  Output: 9.6.7

Command: npm install
Fungsi: Install semua dependencies dari package.json
Waktu: 2-3 menit
Contoh:
  npm install
  (Akan membuat folder node_modules)

Command: npm install [package-name]
Fungsi: Install package tertentu
Contoh:
  npm install express
  npm install axios
  npm install bcryptjs

Command: npm run dev
Fungsi: Jalankan backend dalam mode development
Waktu: Run sampai Anda tekan Ctrl+C
Contoh:
  npm run dev
  Output: 🚀 Server berjalan di http://localhost:5000

Command: npm start
Fungsi: Jalankan aplikasi (untuk production)
Contoh:
  npm start

Command: npm cache clean --force
Fungsi: Bersihkan cache npm jika ada error
Waktu: 1-2 menit
Contoh:
  npm cache clean --force

Command: npm list
Fungsi: Lihat daftar semua dependencies yang terinstall
Contoh:
  npm list
  (Akan muncul tree structure)

---

### STOP & KILL COMMANDS
─────────────────────────────────────────────────────────────

Command: Ctrl+C
Fungsi: Stop aplikasi/server yang sedang jalan
Contoh:
  Jika npm run dev sedang jalan
  Tekan: Ctrl+C
  Muncul: Terminate batch job (Y/N)? Y
  Output: Backend akan stop

Command: Ctrl+Z
Fungsi: Suspend aplikasi (tidak recommended, gunakan Ctrl+C)
Contoh:
  (Jangan gunakan ini)

---

### HELPFUL UTILITIES
─────────────────────────────────────────────────────────────

Command: ipconfig
Fungsi: Lihat IP address komputer Anda
Contoh:
  ipconfig
  (Akan muncul local IP seperti 192.168.1.X)

Command: netstat -ano | findstr :5000
Fungsi: Cek apakah port 5000 sedang dipakai
Contoh:
  netstat -ano | findstr :5000
  Jika muncul sesuatu = port sedang dipakai

Command: taskkill /PID [PID] /F
Fungsi: Force kill process tertentu
Contoh:
  taskkill /PID 12345 /F
  (Ganti 12345 dengan PID dari netstat)

---

### QUICK COMMAND REFERENCE TABLE
─────────────────────────────────────────────────────────────

COMMAND                     | FUNGSI
──────────────────────────────────────────────────────────────
cd [folder]                 | Masuk ke folder
cd ..                       | Keluar dari folder
dir                         | Lihat file di folder
cls                         | Clear terminal
node --version              | Cek Node.js version
npm --version               | Cek npm version
npm install                 | Install dependencies
npm run dev                 | Jalankan backend (dev)
npm start                   | Jalankan backend (prod)
Ctrl+C                      | Stop server/app
Ctrl+L                      | Clear terminal (alternative)
npm cache clean --force     | Bersihkan cache

═══════════════════════════════════════════════════════════════
PART 2: FILE EDITING REFERENCE
═══════════════════════════════════════════════════════════════

### UBAH WARNA APLIKASI
─────────────────────────────────────────────────────────────

File: wifi_voucher_app.html
Location: Baris ~20-35 (cari ":root {")

FIND THIS:
```css
:root {
    --primary: #25D366;
    --secondary: #128C7E;
    --accent: #667eea;
    --danger: #dc3545;
    --success: #28a745;
}
```

UBAH MENJADI (contoh dengan red theme):
```css
:root {
    --primary: #dc3545;      /* Merah */
    --secondary: #c82333;    /* Merah Tua */
    --accent: #e74c3c;       /* Oranye Merah */
    --danger: #a71930;       /* Danger Merah Tua */
    --success: #27ae60;       /* Success Hijau */
}
```

PILIHAN WARNA POPULER:
├─ Brand Colors
│  ├─ Apple: #000000, #FFFFFF
│  ├─ Google: #4285F4, #EA4335, #FBBC04, #34A853
│  ├─ Facebook: #1877F2, #0A66C2
│  ├─ Amazon: #FF9900, #146EB4
│  └─ Uber: #000000, #FFFFFF
│
├─ Material Design
│  ├─ Indigo: #3F51B5
│  ├─ Teal: #009688
│  ├─ Orange: #FF9800
│  ├─ Pink: #E91E63
│  └─ Purple: #9C27B0
│
├─ Simple & Professional
│  ├─ Navy: #000080
│  ├─ Dark Blue: #003366
│  ├─ Forest Green: #228B22
│  ├─ Dark Red: #8B0000
│  └─ Charcoal: #36454F

---

### UBAH NAMA APLIKASI
─────────────────────────────────────────────────────────────

File: wifi_voucher_app.html

FIND #1: Header Title
```html
<h1>📱 WiFi Voucher System</h1>
```
UBAH MENJADI:
```html
<h1>📱 Nama Brand Anda</h1>
```

FIND #2: Header Subtitle
```html
<p>TRANSAKSI VOUCHER WIFI + PEMBAYARAN QRIS</p>
```
UBAH MENJADI:
```html
<p>TAGLINE ATAU DESKRIPSI ANDA</p>
```

FIND #3: Browser Title
```html
<title>WiFi Voucher System</title>
```
UBAH MENJADI:
```html
<title>Nama Brand Anda</title>
```

---

### UBAH HARGA PAKET
─────────────────────────────────────────────────────────────

File: wifi_voucher_app.html
Location: Cari "const packages = {"

FIND THIS:
```javascript
const packages = {
    '1jam': { name: '1 Jam', price: 2000, duration: '1 Jam' },
    '3jam': { name: '3 Jam', price: 5000, duration: '3 Jam' },
    '12jam': { name: '12 Jam', price: 10000, duration: '12 Jam' },
    '24jam': { name: '24 Jam', price: 15000, duration: '24 Jam' },
    'minggu': { name: '1 Minggu', price: 50000, duration: '1 Minggu' }
};
```

UBAH PRICE SAJA:
```javascript
const packages = {
    '1jam': { name: '1 Jam', price: 3000, duration: '1 Jam' },
    '3jam': { name: '3 Jam', price: 7000, duration: '3 Jam' },
    '12jam': { name: '12 Jam', price: 12000, duration: '12 Jam' },
    '24jam': { name: '24 Jam', price: 18000, duration: '24 Jam' },
    'minggu': { name: '1 Minggu', price: 60000, duration: '1 Minggu' }
};
```

---

### UBAH .ENV FILE
─────────────────────────────────────────────────────────────

File: .env

CURRENT:
```
PORT=5000
NODE_ENV=development
JWT_SECRET=your-secret-key-dev
```

JIKA INGIN UBAH PORT:
```
PORT=5001                    # Ubah ke 5001 atau 8000
NODE_ENV=development
JWT_SECRET=your-secret-key-dev
```

JIKA INGIN UBAH SECRET:
```
PORT=5000
NODE_ENV=development
JWT_SECRET=my-super-secret-key-12345   # Ubah dengan passphrase unik
```

---

### MENAMBAH PAKET BARU
─────────────────────────────────────────────────────────────

Jika Anda ingin tambah paket 2 jam (harga Rp3.500):

FIND:
```javascript
'1jam': { name: '1 Jam', price: 2000, duration: '1 Jam' },
'3jam': { name: '3 Jam', price: 5000, duration: '3 Jam' },
```

UBAH MENJADI:
```javascript
'1jam': { name: '1 Jam', price: 2000, duration: '1 Jam' },
'2jam': { name: '2 Jam', price: 3500, duration: '2 Jam' },
'3jam': { name: '3 Jam', price: 5000, duration: '3 Jam' },
```

Paket baru akan langsung muncul di aplikasi!

---

### MENGUBAH MENU TEXT
─────────────────────────────────────────────────────────────

File: wifi_voucher_app.html
Location: Cari fungsi "showMenuUtama()"

FIND:
```html
<button class="menu-item" data-action="menu_1">📡 Paket Internet</button>
<button class="menu-item" data-action="menu_2">✅ Cek Status Voucher</button>
<button class="menu-item" data-action="menu_3">💰 Riwayat Transaksi</button>
```

UBAH MENJADI:
```html
<button class="menu-item" data-action="menu_1">📡 Beli Paket</button>
<button class="menu-item" data-action="menu_2">✅ Status Aktif</button>
<button class="menu-item" data-action="menu_3">💰 Transaksi Saya</button>
```

═══════════════════════════════════════════════════════════════
PART 3: HELPFUL RESOURCES & LINKS
═══════════════════════════════════════════════════════════════

### OFFICIAL WEBSITES
─────────────────────────────────────────────────────────────

📍 Node.js Official
   URL: https://nodejs.org/
   → Download Node.js
   → Documentation
   → News & Updates

📍 npm Official
   URL: https://www.npmjs.com/
   → Search packages
   → Documentation
   → CLI reference

📍 JavaScript Learning
   URL: https://www.w3schools.com/
   → HTML, CSS, JavaScript tutorials
   → Try it Editor
   → Reference guides

📍 Stack Overflow
   URL: https://stackoverflow.com/
   → Tanya jawab programming
   → Search common problems
   → Community driven

---

### VIDEO TUTORIALS (YouTube)
─────────────────────────────────────────────────────────────

Jika Anda lebih suka belajar dari video:

🎥 Node.js Beginner Tutorial
   Search: "Node.js Tutorial for Beginners" di YouTube
   Duration: 1-2 jam
   Best for: Understand konsep

🎥 Express.js Tutorial
   Search: "Express.js Tutorial" di YouTube
   Duration: 2-3 jam
   Best for: Understand backend

🎥 JavaScript Basics
   Search: "JavaScript Basics for Beginners" di YouTube
   Duration: 4-5 jam
   Best for: Fundamental JS

🎥 HTML CSS Basics
   Search: "HTML CSS Tutorial for Beginners" di YouTube
   Duration: 2-3 jam
   Best for: Frontend basics

---

### COMMON ERROR SOLUTIONS
─────────────────────────────────────────────────────────────

ERROR: "node is not recognized as an internal or external command"
SOLUTION:
  1. Restart komputer
  2. Buka Command Prompt baru
  3. Cek dengan: node --version
  4. Jika masih error, reinstall Node.js

ERROR: "npm ERR! code EACCES"
SOLUTION:
  1. Tutup antivirus sementara
  2. Buka Command Prompt as Administrator
  3. Coba npm install lagi

ERROR: "Port 5000 is already in use"
SOLUTION:
  1. Cek dengan: netstat -ano | findstr :5000
  2. Ubah PORT di .env menjadi 5001
  3. Atau kill process yang pakai port 5000

ERROR: "Cannot find module 'express'"
SOLUTION:
  1. Coba: npm install express
  2. Atau: npm install --legacy-peer-deps
  3. Pastikan sudah npm install semua dependencies

ERROR: "ENOENT: no such file or directory"
SOLUTION:
  1. Cek path folder benar
  2. Pastikan file ada di folder
  3. Coba: npm install lagi

---

### TEXT EDITORS RECOMMENDATION
─────────────────────────────────────────────────────────────

Untuk edit file, Anda bisa gunakan:

1. Notepad (Built-in Windows)
   ✓ Sederhana
   ✓ Selalu tersedia
   ✗ Tidak ada syntax highlighting
   Best for: Cepat edit file

2. Notepad++ (Free)
   URL: https://notepad-plus-plus.org/
   ✓ Syntax highlighting
   ✓ Lightweight
   ✓ Good for beginners
   Best for: Casual editing

3. Visual Studio Code (Free, Recommended!)
   URL: https://code.visualstudio.com/
   ✓ Professional
   ✓ Syntax highlighting
   ✓ Extensions
   ✓ Integrated terminal
   ✗ Sedikit lebih berat
   Best for: Serious development

4. Sublime Text
   URL: https://www.sublimetext.com/
   ✓ Fast
   ✓ Professional
   ✗ Berbayar (ada trial gratis)
   Best for: Advanced users

---

### BROWSER DEVELOPER TOOLS
─────────────────────────────────────────────────────────────

Untuk debug aplikasi, gunakan Developer Tools:

Chrome/Edge/Firefox: Tekan F12 atau Ctrl+Shift+I

Penting tabs:
├─ Console → Lihat error & log
├─ Network → Lihat request ke API
├─ Sources → Debug code
├─ Application → Lihat local storage
└─ Elements → Lihat HTML structure

Tips:
- Jika blank/error, buka Console (F12)
- Lihat error message yang muncul
- Google error message untuk solusi

---

### USEFUL CHROME EXTENSIONS
─────────────────────────────────────────────────────────────

Untuk development, install extensions ini:

1. React Developer Tools
   URL: Chrome Web Store
   Fungsi: Debug React apps

2. REST Client
   URL: Chrome Web Store
   Fungsi: Test API requests

3. JSON Formatter
   URL: Chrome Web Store
   Fungsi: Format JSON response

4. Lighthouse
   URL: Chrome Web Store (built-in Chrome)
   Fungsi: Check website performance

---

### HELPFUL WEBSITES
─────────────────────────────────────────────────────────────

📚 Documentation
   - MDN Web Docs: https://developer.mozilla.org/
   - JavaScript.info: https://javascript.info/
   - Express.js Docs: https://expressjs.com/

🎓 Learning Platforms
   - Codecademy: https://www.codecademy.com/
   - FreeCodeCamp: https://www.freecodecamp.org/
   - Udemy: https://www.udemy.com/ (ada kursus gratis)

🔍 Search & Reference
   - Google: https://www.google.com/
   - Stack Overflow: https://stackoverflow.com/
   - GitHub: https://github.com/ (lihat code examples)

🎯 Community
   - Dev.to: https://dev.to/
   - Hashnode: https://hashnode.com/
   - Reddit: https://www.reddit.com/r/learnprogramming/

═══════════════════════════════════════════════════════════════
PART 4: KEYBOARD SHORTCUTS CHEATSHEET
═══════════════════════════════════════════════════════════════

### WINDOWS SHORTCUTS
─────────────────────────────────────────────────────────────
Windows key + E        → Buka File Explorer
Windows key + V        → Buka clipboard (paste history)
Windows key + X        → Power menu
Alt + Tab              → Switch between apps
Alt + F4               → Close window
Ctrl + Shift + Esc     → Buka Task Manager
F2                     → Rename file

### COMMAND PROMPT SHORTCUTS
─────────────────────────────────────────────────────────────
Ctrl + C               → Stop running command
Ctrl + L               → Clear screen (Windows 10+)
Ctrl + A               → Select all text
Ctrl + V               → Paste
Ctrl + C               → Copy selected text
Up/Down Arrow          → Navigate command history
Tab                    → Auto-complete filename

### NOTEPAD/TEXT EDITOR SHORTCUTS
─────────────────────────────────────────────────────────────
Ctrl + S               → Save
Ctrl + A               → Select all
Ctrl + C               → Copy
Ctrl + V               → Paste
Ctrl + X               → Cut
Ctrl + Z               → Undo
Ctrl + Y               → Redo
Ctrl + F               → Find
Ctrl + H               → Replace
Ctrl + G               → Go to line (VS Code)

### BROWSER SHORTCUTS
─────────────────────────────────────────────────────────────
Ctrl + R               → Refresh page
Ctrl + Shift + R       → Hard refresh (clear cache)
F12                    → Developer Tools
Ctrl + Shift + I       → Developer Tools (alternative)
Ctrl + J               → Downloads
Ctrl + Shift + Delete  → Clear browsing data
Ctrl + L               → Focus address bar
Ctrl + Tab             → Next tab
Ctrl + Shift + Tab     → Previous tab
Ctrl + T               → New tab
Ctrl + N               → New window
Ctrl + W               → Close tab

═══════════════════════════════════════════════════════════════
PART 5: COMMON MISTAKES & HOW TO AVOID
═══════════════════════════════════════════════════════════════

❌ MISTAKE #1: Closing terminal while npm install
→ CONSEQUENCE: Installation incomplete, broken dependencies
→ FIX: Don't close terminal! Wait for "up to date"

❌ MISTAKE #2: Typo dalam command
→ CONSEQUENCE: Command tidak bekerja
→ FIX: Copy-paste command, jangan ketik manual

❌ MISTAKE #3: Changing port without restart
→ CONSEQUENCE: Old port masih dipakai
→ FIX: Stop backend (Ctrl+C), restart npm run dev

❌ MISTAKE #4: Saving file di dalam .env tanpa nama
→ CONSEQUENCE: File jadi "new file" bukan ".env"
→ FIX: Save as → .env → "All files" type

❌ MISTAKE #5: Opening backend file dengan browser
→ CONSEQUENCE: Blank/error page
→ FIX: Open HTML file saja, bukan JS file

❌ MISTAKE #6: Forgetting to copy files to project folder
→ CONSEQUENCE: "File not found" errors
→ FIX: Copy semua 9 file ke project folder

❌ MISTAKE #7: Using 'npm install' without cd to folder
→ CONSEQUENCE: Dependencies install di wrong location
→ FIX: Always cd to project folder first

❌ MISTAKE #8: Modifying node_modules folder
→ CONSEQUENCE: Dependencies broken, app crashes
→ FIX: Never touch node_modules! Just use npm install

═══════════════════════════════════════════════════════════════

REMEMBER: 
- Take your time, don't rush
- Read error messages carefully
- Google the error message
- Ask for help if needed
- Practice makes perfect!

Happy Coding! 🚀

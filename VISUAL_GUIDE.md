╔═══════════════════════════════════════════════════════════════╗
║   VISUAL SETUP GUIDE - WiFi Voucher System                   ║
║   Windows • Frontend + Backend • Pemula                       ║
╚═══════════════════════════════════════════════════════════════╝

═══════════════════════════════════════════════════════════════
VISUAL #1: SETUP FLOW DIAGRAM
═══════════════════════════════════════════════════════════════

                    START SETUP
                        |
                        ▼
            ┌─────────────────────────┐
            │   1. Install Node.js    │ (5 min)
            │   download + install    │
            └────────────┬────────────┘
                         |
                         ▼
            ┌─────────────────────────┐
            │  2. Create Project      │ (2 min)
            │  folder + copy files    │
            └────────────┬────────────┘
                         |
                         ▼
            ┌─────────────────────────┐
            │  3. npm install         │ (5 min)
            │  install dependencies   │
            └────────────┬────────────┘
                         |
                         ▼
            ┌─────────────────────────┐
            │  4. Setup .env file     │ (2 min)
            │  configure backend      │
            └────────────┬────────────┘
                         |
                         ▼
            ┌─────────────────────────┐
            │  5. npm run dev         │ (2 min)
            │  start backend server   │
            └────────────┬────────────┘
                         |
                         ▼
            ┌─────────────────────────┐
            │  6. Open HTML file      │ (2 min)
            │  start frontend app     │
            └────────────┬────────────┘
                         |
                         ▼
            ┌─────────────────────────┐
            │  7. Test aplikasi       │ (5 min)
            │  verify everything ok   │
            └────────────┬────────────┘
                         |
                         ▼
            ┌─────────────────────────┐
            │  8. Customize (opt)     │ (5 min)
            │  change colors & text   │
            └────────────┬────────────┘
                         |
                         ▼
                    SETUP COMPLETE ✅
                   Total: ~30 minutes

═══════════════════════════════════════════════════════════════
VISUAL #2: FOLDER STRUCTURE AFTER SETUP
═══════════════════════════════════════════════════════════════

D:\wifi-voucher-system\              ← PROJECT FOLDER
│
├── 📄 wifi_voucher_app.html         ← OPEN THIS IN BROWSER
├── 📄 wifi_voucher_app_advanced.html
├── 📄 backend_template.js
├── 📄 package.json
├── 📄 .env
│
├── 📁 node_modules\                 ← AUTO CREATED (DON'T TOUCH!)
│   ├── express/
│   ├── cors/
│   ├── dotenv/
│   └── ... (100+ folders)
│
├── 📄 README.md
├── 📄 DOKUMENTASI.md
└── ... (other files)

✅ After npm install: node_modules folder appears
❌ NEVER modify/delete node_modules manually!

═══════════════════════════════════════════════════════════════
VISUAL #3: WHAT HAPPENS WHEN YOU RUN 'npm run dev'
═══════════════════════════════════════════════════════════════

You type: npm run dev
           |
           ▼
    ┌──────────────────┐
    │ Read package.json│
    │ Find: npm run dev│
    └────────┬─────────┘
             |
             ▼
    ┌──────────────────┐
    │ Execute: node    │
    │ server.js        │
    └────────┬─────────┘
             |
             ▼
    ┌──────────────────┐
    │ Load dependencies│
    │ (express, cors)  │
    └────────┬─────────┘
             |
             ▼
    ┌──────────────────┐
    │ Read .env file   │
    │ PORT=5000        │
    └────────┬─────────┘
             |
             ▼
    ┌──────────────────┐
    │ Start server on  │
    │ http://localhost │
    │ :5000            │
    └────────┬─────────┘
             |
             ▼
    ┌──────────────────┐
    │ Ready to accept  │
    │ requests!        │
    └────────┬─────────┘
             |
             ▼
    📌 OUTPUT IN TERMINAL:
    🚀 Server berjalan di http://localhost:5000
    
    ✅ Now you can:
       - Open HTML file in browser
       - Make API requests
       - Test the application

    ❌ Do NOT close this terminal!
       Close terminal = Backend stops

═══════════════════════════════════════════════════════════════
VISUAL #4: HOW FRONTEND & BACKEND COMMUNICATE
═══════════════════════════════════════════════════════════════

┌──────────────────────────┐
│                          │
│   YOUR BROWSER           │
│  (wifi_voucher_app.html) │
│                          │
│   User clicks menu:      │
│   📡 Paket Internet      │
│                          │
│   Frontend shows list    │
│   of packages            │
│                          │
└────────────┬─────────────┘
             │
             │ (if API enabled)
             │ Request:
             │ GET /api/packages
             │
             ▼
┌──────────────────────────┐
│                          │
│   YOUR BACKEND           │
│  (npm run dev running)   │
│  http://localhost:5000   │
│                          │
│   Receives request       │
│   GET /api/packages      │
│                          │
│   Finds packages data    │
│                          │
│   Sends back JSON:       │
│   {                      │
│    "1jam": {...},        │
│    "3jam": {...},        │
│    ...                   │
│   }                      │
│                          │
└────────────┬─────────────┘
             │
             │ Response
             │ (JSON data)
             │
             ▼
┌──────────────────────────┐
│                          │
│   BROWSER               │
│                          │
│   Receives data         │
│   Shows packages list   │
│   to user               │
│                          │
│   User can pick one     │
│   and continue          │
│                          │
└──────────────────────────┘

NOTE: In current setup, frontend works
      OFFLINE (without backend requests)
      Backend is ready for future integration

═══════════════════════════════════════════════════════════════
VISUAL #5: WINDOWS COMMAND PROMPT BASICS
═══════════════════════════════════════════════════════════════

Your screen akan seperti:

┌────────────────────────────────────────────────────────┐
│ C:\Users\YourName>_                                   │
└────────────────────────────────────────────────────────┘

Ini adalah PROMPT (tempat Anda ketik command)

IMPORTANT SYMBOLS:
─────────────────
> atau $ = Command prompt siap menerima input
│        = Output dari command
...      = Proses berjalan, tunggu...
C:\      = Current folder (biasanya C: drive)
D:\      = Folder di D: drive

NAVIGATING FOLDERS:
──────────────────

You:     C:\Users\YourName> cd D:\
Output:  D:\>

You:     D:\> cd wifi-voucher-system
Output:  D:\wifi-voucher-system>

You:     D:\wifi-voucher-system> dir
Output:  (list of files in folder)

RUNNING COMMANDS:
────────────────

You:     D:\wifi-voucher-system> npm install
Output:  
         added XXX packages, and audited XXX packages
         ...
         up to date

You:     D:\wifi-voucher-system> npm run dev
Output:
         🚀 Server berjalan di http://localhost:5000
         📚 API Documentation:
         ...

STOPPING COMMAND:
─────────────────

You:     (press Ctrl+C)
Output:  Terminate batch job (Y/N)? Y
         
         D:\wifi-voucher-system>

═══════════════════════════════════════════════════════════════
VISUAL #6: BROWSER SCREENSHOT (Expected Output)
═══════════════════════════════════════════════════════════════

When you open wifi_voucher_app.html, you'll see:

╔═══════════════════════════════════════════════════════════╗
║                  [Back] [Refresh] [+]                     ║
║  http://file:///D:/wifi-voucher-system/wifi_voucher...  ║
╠═══════════════════════════════════════════════════════════╣
║                                                           ║
║  ╔─────────────────────────────────────────────────────╗ ║
║  │  📱 WiFi Voucher System                            │ ║
║  │  TRANSAKSI VOUCHER WIFI + PEMBAYARAN QRIS          │ ║
║  ╚─────────────────────────────────────────────────────╝ ║
║                                                           ║
║  ┌─────────────────────────────────────────────────────┐ ║
║  │ 🤖 Halo! Selamat datang di WiFi Voucher System     │ ║
║  └─────────────────────────────────────────────────────┘ ║
║                                                           ║
║  ┌─────────────────────────────────────────────────────┐ ║
║  │ 🤖 Apa yang ingin Anda lakukan?                    │ ║
║  │                                                     │ ║
║  │ ┌──────────────────┐ ┌──────────────────┐         │ ║
║  │ │📡 Paket Internet │ │✅ Cek Status    │         │ ║
║  │ └──────────────────┘ └──────────────────┘         │ ║
║  │                                                     │ ║
║  │ ┌──────────────────┐ ┌──────────────────┐         │ ║
║  │ │💰 Riwayat       │ │ℹ️ Bantuan/Info  │         │ ║
║  │ └──────────────────┘ └──────────────────┘         │ ║
║  │                                                     │ ║
║  │ ┌──────────────────┐                              │ ║
║  │ │💬 Chat Admin    │                              │ ║
║  │ └──────────────────┘                              │ ║
║  └─────────────────────────────────────────────────────┘ ║
║                                                           ║
║  ┌──────────────────────────┬──────────┐                ║
║  │ Ketik pesan...          │ [📤 Send] │                ║
║  └──────────────────────────┴──────────┘                ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝

This is what success looks like! ✅

═══════════════════════════════════════════════════════════════
VISUAL #7: TERMINAL SUCCESS OUTPUT
═══════════════════════════════════════════════════════════════

When you run: npm run dev

Expected output:

┌────────────────────────────────────────────────────────┐
│ D:\wifi-voucher-system> npm run dev                   │
│                                                        │
│ > wifi-voucher-system@1.0.0 dev                       │
│ > nodemon server.js                                   │
│                                                        │
│ [nodemon] 2.0.20                                      │
│ [nodemon] to restart at any time, enter `rs`          │
│ [nodemon] watching path(s): *.*                       │
│ [nodemon] watching extensions: js,json                │
│ [nodemon] starting `node server.js`                   │
│                                                        │
│ 🚀 Server berjalan di http://localhost:5000           │
│                                                        │
│ 📚 API Documentation:                                 │
│                                                        │
│ AUTH:                                                 │
│ - POST /api/auth/register                            │
│ - POST /api/auth/login                               │
│                                                        │
│ PACKAGES:                                            │
│ - GET /api/packages                                  │
│ - GET /api/packages/:id                              │
│                                                        │
│ PAYMENTS:                                            │
│ - POST /api/payments/initiate                        │
│ - POST /api/payments/verify                          │
│ - GET /api/payments/:paymentId                       │
│                                                        │
│ VOUCHERS:                                            │
│ - GET /api/vouchers/:code                            │
│ - POST /api/vouchers/:code/redeem                    │
│                                                        │
│ TRANSACTIONS:                                        │
│ - GET /api/transactions                              │
│ - GET /api/transactions/:id                          │
│                                                        │
│ USERS:                                               │
│ - GET /api/users/me                                  │
│                                                        │
│ ✅ Backend is ready! Open frontend now...            │
│                                                        │
│ D:\wifi-voucher-system>                              │
│                                                        │
└────────────────────────────────────────────────────────┘

✅ This means backend is RUNNING and READY!

═══════════════════════════════════════════════════════════════
VISUAL #8: WHAT IF SOMETHING GOES WRONG?
═══════════════════════════════════════════════════════════════

SCENARIO 1: npm install fails
──────────────────────────────
Problem:  npm ERR! code E404
Reason:   Package not found / internet issue
Solution: 1. Check internet
          2. npm cache clean --force
          3. npm install again
          4. Or use: npm install --legacy-peer-deps

SCENARIO 2: npm run dev error
──────────────────────────────
Problem:  Cannot find module 'express'
Reason:   Dependencies not installed properly
Solution: 1. npm install express
          2. Or delete node_modules folder
          3. Run: npm install again

SCENARIO 3: Port 5000 already in use
─────────────────────────────────────
Problem:  listen EADDRINUSE :::5000
Reason:   Another app using port 5000
Solution: 1. Change PORT in .env to 5001
          2. Or find & kill process using 5000
          3. Restart: npm run dev

SCENARIO 4: Browser shows blank
────────────────────────────────
Problem:  HTML file opens but blank/error
Reason:   Browser cache or console error
Solution: 1. Press F12 → Console
          2. Check for error messages
          3. Press Ctrl+Shift+Delete → Clear cache
          4. Refresh: Ctrl+R
          5. Or open in incognito window

═══════════════════════════════════════════════════════════════
VISUAL #9: FILE EDITING EXAMPLES
═══════════════════════════════════════════════════════════════

EDITING IN NOTEPAD - FIND & REPLACE:

Original:
┌────────────────────────────────────────┐
│ :root {                                │
│   --primary: #25D366;    ← UBAH INI   │
│   --secondary: #128C7E;                │
│ }                                      │
└────────────────────────────────────────┘

After:
┌────────────────────────────────────────┐
│ :root {                                │
│   --primary: #FF5733;    ← MENJADI INI│
│   --secondary: #128C7E;                │
│ }                                      │
└────────────────────────────────────────┘

CHANGING PACKAGE PRICE:

Original:
┌────────────────────────────────────────┐
│ '24jam': {                             │
│   name: '24 Jam',                      │
│   price: 15000,    ← UBAH INI         │
│   duration: '24 Jam'                   │
│ }                                      │
└────────────────────────────────────────┘

After:
┌────────────────────────────────────────┐
│ '24jam': {                             │
│   name: '24 Jam',                      │
│   price: 18000,    ← MENJADI INI      │
│   duration: '24 Jam'                   │
│ }                                      │
└────────────────────────────────────────┘

═══════════════════════════════════════════════════════════════
VISUAL #10: DAILY USAGE WORKFLOW
═══════════════════════════════════════════════════════════════

SETIAP KALI MAU PAKAI APLIKASI:

Step 1: Open Command Prompt
─────────────────────────────
[Windows Start] → type "cmd" → Enter

Step 2: Navigate to Folder
───────────────────────────
Type: cd D:\wifi-voucher-system
Press: Enter

Step 3: Start Backend
──────────────────────
Type: npm run dev
Press: Enter
Wait: Until "Server berjalan" muncul

Step 4: Leave Terminal Open
────────────────────────────
⚠️ DO NOT CLOSE THIS TERMINAL!

Step 5: Open HTML File in Browser
──────────────────────────────────
Open File Explorer
Go to: D:\wifi-voucher-system\
Double-click: wifi_voucher_app.html
Browser opens ✅

Step 6: Use Application
───────────────────────
Click menus
Make transactions
Test features

Step 7: When Done - Stop Backend
─────────────────────────────────
Click terminal
Press: Ctrl+C
Type: Y
Press: Enter
Terminal closes

Next time: Repeat from Step 1!

═══════════════════════════════════════════════════════════════
VISUAL #11: KEYBOARD LAYOUT REFERENCE
═══════════════════════════════════════════════════════════════

Important keys untuk memudahkan:

┌─────────────────────────────────────────────────────────┐
│  Ctrl = Control key (kiri bawah keyboard)              │
│  Shift = Shift key (kiri atau kanan)                   │
│  Alt = Alt key (samping space bar)                     │
│  Tab = Tab key (atas Caps Lock)                        │
│  Enter = Enter/Return key (kanan keyboard)             │
│  Esc = Escape key (kiri atas keyboard)                 │
│  Backspace = Delete key (backspace/delete)             │
│  Windows = Windows logo key (kiri bawah)               │
│  F12 = Function key F12 (atas keyboard)                │
└─────────────────────────────────────────────────────────┘

COMMON SHORTCUTS:

Ctrl + C  = Copy (or Stop running command in terminal)
Ctrl + V  = Paste
Ctrl + X  = Cut
Ctrl + Z  = Undo
Ctrl + S  = Save
Ctrl + R  = Refresh (browser)
Ctrl + L  = Clear (terminal)
Ctrl + F  = Find (in file)
Ctrl + H  = Replace
Windows + E = Open File Explorer
Windows + R = Open Run dialog

═══════════════════════════════════════════════════════════════

REMEMBER:
✅ Take your time
✅ Read error messages
✅ Google for solutions
✅ Don't rush, be careful with commands
✅ Backup your files
✅ Ask for help if stuck

You got this! 🚀

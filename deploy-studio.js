/**
 * ==============================================================================
 * HRIS YIQUL - DESKTOP DEPLOY CENTER (Obsidian Glass Local GUI)
 * Yayasan Islam Qudwatul Ummah Lebak (BUSdigit Engine)
 * ==============================================================================
 * Aplikasi kontrol lokal untuk push ke Google Apps Script (clasp) & GitHub
 * dengan 1 klik tanpa mengetik terminal / copy-paste manual.
 * Keamanan: Hanya bind ke 127.0.0.1 (localhost), tidak menyimpan kredensial
 * di repo, dan selalu memvalidasi sintaks js.html sebelum push.
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const vm = require('vm');
const { spawn, exec } = require('child_process');

const HOST = '127.0.0.1';
const INITIAL_PORT = parseInt(process.env.DEPLOY_PORT, 10) || 3090;
const ROOT_DIR = __dirname;
const CLASP_ENTRY = path.join(ROOT_DIR, 'node_modules', '@google', 'clasp', 'build', 'src', 'index.js');
const CLASP_JSON_PATH = path.join(ROOT_DIR, '.clasp.json');
const CLASPRC_PATH = path.join(os.homedir(), '.clasprc.json');

let isBusy = false;
let activeTaskName = '';

/* ------------------------------------------------------------------
   HELPERS: VALIDASI, STATUS, & EKSEKUSI PERINTAH AMAN
   ------------------------------------------------------------------ */

function verifyJsSyntax() {
  const jsPath = path.join(ROOT_DIR, 'js.html');
  if (!fs.existsSync(jsPath)) {
    return { ok: false, message: 'File js.html tidak ditemukan.' };
  }
  try {
    const raw = fs.readFileSync(jsPath, 'utf8')
      .replace(/^\s*<script[^>]*>/i, '')
      .replace(/<\/script>\s*$/i, '');
    new vm.Script(raw);

    const requiredTemplates = ['index.html', 'css.html', 'views.html', 'modals.html', 'js.html', 'appsscript.json'];
    const missing = requiredTemplates.filter((f) => !fs.existsSync(path.join(ROOT_DIR, f)));
    if (missing.length > 0) {
      return { ok: false, message: 'File wajib tidak ditemukan: ' + missing.join(', ') };
    }
    return { ok: true, message: 'Sintaks js.html & seluruh template utama valid.' };
  } catch (err) {
    return { ok: false, message: 'SyntaxError di js.html: ' + err.message };
  }
}

function readClaspConfig() {
  if (!fs.existsSync(CLASP_JSON_PATH)) return null;
  try {
    const data = JSON.parse(fs.readFileSync(CLASP_JSON_PATH, 'utf8'));
    if (data && typeof data.scriptId === 'string' && data.scriptId.trim().length > 0) {
      return data;
    }
  } catch (_) {}
  return null;
}

function maskId(id) {
  if (!id || id.length < 10) return '****';
  return id.slice(0, 5) + '••••••' + id.slice(-4);
}

function runProcess(cmd, args, options = {}) {
  return new Promise((resolve) => {
    const child = spawn(cmd, args, {
      cwd: ROOT_DIR,
      windowsHide: options.windowsHide !== false,
      env: process.env
    });

    let stdout = '';
    let stderr = '';

    if (child.stdout) {
      child.stdout.on('data', (d) => { stdout += d.toString(); });
    }
    if (child.stderr) {
      child.stderr.on('data', (d) => { stderr += d.toString(); });
    }

    const timeoutMs = options.timeoutMs || 90000;
    const timer = setTimeout(() => {
      try { child.kill(); } catch (_) {}
      resolve({
        code: -1,
        stdout,
        stderr: stderr + '\n[TIMEOUT] Perintah melebihi batas waktu (' + Math.round(timeoutMs / 1000) + ' detik).'
      });
    }, timeoutMs);

    child.on('error', (err) => {
      clearTimeout(timer);
      resolve({ code: 1, stdout, stderr: err.message });
    });

    child.on('close', (code) => {
      clearTimeout(timer);
      resolve({ code: code === null ? 1 : code, stdout, stderr });
    });
  });
}

function runClasp(args, timeoutMs = 90000) {
  if (!fs.existsSync(CLASP_ENTRY)) {
    return Promise.resolve({
      code: 1,
      stdout: '',
      stderr: '@google/clasp belum terpasang di node_modules. Jalankan npm install terlebih dahulu.'
    });
  }
  return runProcess(process.execPath, [CLASP_ENTRY, ...args], { timeoutMs });
}

async function getFullStatus() {
  const jsCheck = verifyJsSyntax();
  const claspCfg = readClaspConfig();
  const claspInstalled = fs.existsSync(CLASP_ENTRY);
  const claspLoggedIn = fs.existsSync(CLASPRC_PATH);

  const gitBranchRes = await runProcess('git', ['rev-parse', '--abbrev-ref', 'HEAD'], { timeoutMs: 8000 });
  const gitStatusRes = await runProcess('git', ['status', '--short'], { timeoutMs: 8000 });
  const gitChanges = gitStatusRes.code === 0
    ? gitStatusRes.stdout.split(/\r?\n/).map((l) => l.trim()).filter(Boolean)
    : [];

  return {
    jsValid: jsCheck.ok,
    jsMessage: jsCheck.message,
    claspInstalled,
    claspLoggedIn,
    hasScriptId: Boolean(claspCfg),
    maskedScriptId: claspCfg ? maskId(claspCfg.scriptId.trim()) : null,
    gitBranch: gitBranchRes.code === 0 ? gitBranchRes.stdout.trim() : '-',
    gitChangesCount: gitChanges.length,
    gitChanges: gitChanges.slice(0, 30),
    isBusy,
    activeTaskName
  };
}

function openExternalUrl(url) {
  if (process.platform === 'win32') {
    exec(`start "" "${url}"`);
  } else if (process.platform === 'darwin') {
    exec(`open "${url}"`);
  } else {
    exec(`xdg-open "${url}"`);
  }
}

function openAppWindow(url) {
  if (process.platform !== 'win32') {
    openExternalUrl(url);
    return;
  }
  const candidates = [
    path.join(process.env['ProgramFiles(x86)'] || 'C:\\Program Files (x86)', 'Microsoft\\Edge\\Application\\msedge.exe'),
    path.join(process.env.ProgramFiles || 'C:\\Program Files', 'Microsoft\\Edge\\Application\\msedge.exe'),
    path.join(process.env.ProgramFiles || 'C:\\Program Files', 'Google\\Chrome\\Application\\chrome.exe'),
    path.join(process.env['ProgramFiles(x86)'] || 'C:\\Program Files (x86)', 'Google\\Chrome\\Application\\chrome.exe')
  ];
  const browserExe = candidates.find((p) => fs.existsSync(p));
  if (browserExe) {
    const child = spawn(browserExe, [`--app=${url}`, '--window-size=1060,760'], {
      detached: true,
      stdio: 'ignore'
    });
    child.unref();
  } else {
    openExternalUrl(url);
  }
}

function readJsonBody(req) {
  return new Promise((resolve) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 64 * 1024) req.destroy();
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (_) {
        resolve({});
      }
    });
    req.on('error', () => resolve({}));
  });
}

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(JSON.stringify(payload));
}

function formatNow() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

/* ------------------------------------------------------------------
   DESKTOP DEPLOY CENTER HTML UI (OBSIDIAN GLASS)
   ------------------------------------------------------------------ */

function renderDesktopHtml() {
  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>HRIS YIQUL — Desktop Deploy Center</title>
  <link rel="icon" type="image/png" href="/logo.png">
  <style>
    :root {
      --bg: #07090f;
      --frame: #0e121a;
      --card: rgba(20, 25, 37, 0.88);
      --border: rgba(255, 255, 255, 0.10);
      --text: #f8fafc;
      --muted: #94a3b8;
      --gold: #fde68a;
      --green: #34d399;
      --red: #f87171;
      --blue: #60a5fa;
      --accent: #dc2626;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
      background:
        radial-gradient(720px circle at 86% 6%, rgba(226, 203, 134, 0.14), transparent 55%),
        radial-gradient(640px circle at 10% 35%, rgba(59, 130, 246, 0.12), transparent 55%),
        var(--bg);
      color: var(--text);
      min-height: 100vh;
      padding: 18px;
    }
    .shell {
      max-width: 1000px;
      margin: 0 auto;
      background: var(--frame);
      border: 1px solid var(--border);
      border-radius: 26px;
      padding: 18px;
      box-shadow: 0 28px 70px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.08);
    }
    .topbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 12px 16px;
      background: rgba(255,255,255,0.03);
      border: 1px solid var(--border);
      border-radius: 18px;
      margin-bottom: 16px;
      flex-wrap: wrap;
    }
    .brand { display: flex; align-items: center; gap: 12px; }
    .brand img {
      width: 40px; height: 40px; border-radius: 12px; object-fit: cover;
      border: 1px solid rgba(255,255,255,0.18);
    }
    .brand h1 { font-size: 16px; font-weight: 800; letter-spacing: 0.02em; }
    .brand p { font-size: 11.5px; color: var(--muted); margin-top: 2px; }
    .top-links { display: flex; gap: 8px; flex-wrap: wrap; }
    .btn-chip {
      background: rgba(255,255,255,0.06);
      border: 1px solid rgba(255,255,255,0.12);
      color: #e2e8f0;
      padding: 8px 13px;
      border-radius: 9999px;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s ease;
    }
    .btn-chip:hover { background: rgba(255,255,255,0.13); transform: translateY(-1px); }

    .status-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 12px;
      margin-bottom: 16px;
    }
    .stat-card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 18px;
      padding: 14px 15px;
    }
    .stat-label { font-size: 11px; color: var(--muted); text-transform: uppercase; letter-spacing: 0.06em; font-weight: 700; }
    .stat-val { font-size: 14px; font-weight: 700; margin-top: 6px; display: flex; align-items: center; gap: 7px; }
    .dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
    .dot.ok { background: var(--green); box-shadow: 0 0 10px var(--green); }
    .dot.warn { background: #fbbf24; box-shadow: 0 0 10px #fbbf24; }
    .dot.err { background: var(--red); box-shadow: 0 0 10px var(--red); }
    .stat-sub { font-size: 11px; color: var(--muted); margin-top: 4px; word-break: break-word; }

    .main-grid {
      display: grid;
      grid-template-columns: 1.15fr 0.85fr;
      gap: 14px;
      margin-bottom: 14px;
    }
    .panel {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 20px;
      padding: 18px;
    }
    .panel h2 { font-size: 15px; font-weight: 700; margin-bottom: 4px; }
    .panel-desc { font-size: 12px; color: var(--muted); margin-bottom: 14px; line-height: 1.5; }

    .input-group { margin-bottom: 12px; }
    .input-group label { display: block; font-size: 11.5px; color: #cbd5e1; font-weight: 600; margin-bottom: 6px; }
    .input-row { display: flex; gap: 8px; }
    input[type="text"] {
      width: 100%;
      background: rgba(7, 10, 18, 0.8);
      border: 1px solid rgba(255,255,255,0.14);
      border-radius: 12px;
      padding: 10px 13px;
      color: #fff;
      font-size: 13px;
      outline: none;
      transition: border-color 0.2s;
    }
    input[type="text"]:focus { border-color: var(--gold); }

    .action-stack { display: flex; flex-direction: column; gap: 10px; }
    .btn-primary {
      width: 100%;
      padding: 13px 18px;
      border-radius: 14px;
      border: none;
      background: linear-gradient(135deg, #ffffff 0%, #e2e8f0 100%);
      color: #0b0e14;
      font-size: 13.5px;
      font-weight: 800;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      box-shadow: 0 10px 26px rgba(0,0,0,0.35);
      transition: transform 0.2s, opacity 0.2s;
    }
    .btn-primary:hover:not(:disabled) { transform: translateY(-2px); }
    .btn-gas {
      width: 100%;
      padding: 12px 18px;
      border-radius: 14px;
      border: 1px solid rgba(96, 165, 250, 0.35);
      background: linear-gradient(135deg, #1d4ed8 0%, #1e3a8a 100%);
      color: #fff;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
      transition: transform 0.2s, opacity 0.2s;
    }
    .btn-gas:hover:not(:disabled) { transform: translateY(-1.5px); }
    .btn-row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .btn-sec {
      padding: 10px 12px;
      border-radius: 12px;
      border: 1px solid rgba(255,255,255,0.14);
      background: rgba(255,255,255,0.06);
      color: #f1f5f9;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.2s, transform 0.2s;
    }
    .btn-sec:hover:not(:disabled) { background: rgba(255,255,255,0.12); transform: translateY(-1px); }
    .btn-warn {
      padding: 10px 12px;
      border-radius: 12px;
      border: 1px solid rgba(251, 191, 36, 0.35);
      background: rgba(245, 158, 11, 0.14);
      color: #fde68a;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
    }
    .btn-warn:hover:not(:disabled) { background: rgba(245, 158, 11, 0.24); }
    button:disabled { opacity: 0.52; cursor: not-allowed; }

    .setup-step {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 10px 12px;
      border-radius: 12px;
      background: rgba(255,255,255,0.03);
      border: 1px solid rgba(255,255,255,0.08);
      margin-bottom: 10px;
      font-size: 12px;
    }
    .setup-step strong { color: #fff; display: block; margin-bottom: 2px; }
    .setup-step span { color: var(--muted); font-size: 11px; }

    .console-panel {
      background: #06080e;
      border: 1px solid rgba(255,255,255,0.10);
      border-radius: 18px;
      overflow: hidden;
    }
    .console-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 10px 15px;
      background: rgba(255,255,255,0.03);
      border-bottom: 1px solid rgba(255,255,255,0.08);
      font-size: 12px;
      font-weight: 700;
      color: #cbd5e1;
    }
    .console-body {
      padding: 14px 15px;
      font-family: Consolas, 'Cascadia Code', monospace;
      font-size: 12px;
      line-height: 1.55;
      min-height: 165px;
      max-height: 250px;
      overflow-y: auto;
      white-space: pre-wrap;
      color: #cbd5e1;
    }
    .log-ok { color: #34d399; }
    .log-err { color: #f87171; }
    .log-info { color: #93c5fd; }
    .log-warn { color: #fde68a; }

    @media (max-width: 820px) {
      .status-grid { grid-template-columns: repeat(2, 1fr); }
      .main-grid { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>
  <div class="shell">
    <div class="topbar">
      <div class="brand">
        <img src="/logo.png" alt="Logo YIQUL" onerror="this.style.display='none'">
        <div>
          <h1>HRIS YIQUL — Desktop Deploy Center</h1>
          <p>Push Google Apps Script (Clasp) &amp; GitHub dalam 1 Klik • Tanpa Copas</p>
        </div>
      </div>
      <div class="top-links">
        <button class="btn-chip" onclick="openExternal('local_preview')">🌐 Preview Lokal</button>
        <button class="btn-chip" onclick="openExternal('gas_editor')">📜 Editor Apps Script</button>
        <button class="btn-chip" onclick="openExternal('github_repo')">🐙 GitHub</button>
        <button class="btn-chip" onclick="refreshStatus()">🔄 Refresh</button>
      </div>
    </div>

    <div class="status-grid">
      <div class="stat-card">
        <div class="stat-label">Sintaks JS</div>
        <div class="stat-val" id="stJs"><span class="dot warn"></span>Memeriksa...</div>
        <div class="stat-sub" id="stJsSub">js.html &amp; template</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Login Clasp</div>
        <div class="stat-val" id="stLogin"><span class="dot warn"></span>Memeriksa...</div>
        <div class="stat-sub" id="stLoginSub">Akun Google Apps Script</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Target Script ID</div>
        <div class="stat-val" id="stScript"><span class="dot warn"></span>Memeriksa...</div>
        <div class="stat-sub" id="stScriptSub">.clasp.json lokal</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Status Git</div>
        <div class="stat-val" id="stGit"><span class="dot warn"></span>Memeriksa...</div>
        <div class="stat-sub" id="stGitSub">Branch main</div>
      </div>
    </div>

    <div class="main-grid">
      <!-- PANEL KIRI: AKSI PUSH UTAMA -->
      <div class="panel">
        <h2>🚀 Aksi Push &amp; Deploy</h2>
        <p class="panel-desc">Semua push otomatis memvalidasi sintaks <code>js.html</code> terlebih dahulu dan hanya mengirim tepat 11 file GAS sesuai <code>.claspignore</code>.</p>

        <div class="input-group">
          <label for="commitMsg">Pesan Commit GitHub (opsional — kosongkan untuk otomatis bertanggal)</label>
          <input type="text" id="commitMsg" placeholder="Contoh: Update tampilan landing page & fitur presensi">
        </div>

        <div class="action-stack">
          <button class="btn-primary" id="btnPushAll" onclick="runAction('/api/push-all', 'Push GitHub + Apps Script', { commitMessage: document.getElementById('commitMsg').value })">
            ⚡ Push GitHub + Apps Script Sekaligus
          </button>

          <button class="btn-gas" id="btnPushGas" onclick="runAction('/api/clasp/push', 'Push ke Google Apps Script')">
            ☁️ Push ke Google Apps Script Saja (clasp push)
          </button>

          <div class="btn-row">
            <button class="btn-sec" id="btnPushGit" onclick="runAction('/api/git/push', 'Push ke GitHub', { commitMessage: document.getElementById('commitMsg').value })">
              🐙 Push GitHub Saja
            </button>
            <button class="btn-sec" id="btnCheckFiles" onclick="runAction('/api/clasp/status', 'Cek 11 File Target')">
              📋 Cek File Target GAS
            </button>
          </div>

          <div class="btn-row">
            <button class="btn-sec" id="btnDeployments" onclick="runAction('/api/clasp/deployments', 'Daftar Deployment GAS')">
              📦 Lihat Deployment
            </button>
            <button class="btn-warn" id="btnDeployExec" onclick="promptDeployExec()">
              🏷️ Update Versi Produksi (/exec)
            </button>
          </div>
        </div>
      </div>

      <!-- PANEL KANAN: SETUP KONEKSI 1X -->
      <div class="panel">
        <h2>🔧 Setup Koneksi Apps Script (1x Saja)</h2>
        <p class="panel-desc">Lakukan 3 langkah cepat ini sekali saja untuk menghubungkan komputer Anda ke proyek Google Apps Script HRIS YIQUL.</p>

        <div class="setup-step">
          <div>
            <strong>1. Aktifkan Google Apps Script API</strong>
            <span>Setel toggle ke ON di pengaturan akun Google Anda.</span>
          </div>
          <button class="btn-sec" onclick="openExternal('gas_api_settings')">Buka</button>
        </div>

        <div class="setup-step">
          <div>
            <strong>2. Login Akun Google (Clasp)</strong>
            <span>Membuka jendela browser untuk izin akses Apps Script.</span>
          </div>
          <button class="btn-sec" id="btnClaspLogin" onclick="runAction('/api/clasp/login', 'Login Google Clasp')">Login</button>
        </div>

        <div class="input-group" style="margin-top: 12px;">
          <label for="scriptIdInput">3. Tempel Script ID Proyek HRIS YIQUL (dari Setelan Proyek)</label>
          <div class="input-row">
            <input type="text" id="scriptIdInput" placeholder="Tempel Script ID di sini..." autocomplete="off">
            <button class="btn-sec" style="white-space:nowrap;" onclick="saveScriptId()">Simpan</button>
          </div>
        </div>

        <p style="font-size:11px; color:#94a3b8; line-height:1.5; margin-top:8px;">
          🔒 <strong>Aman:</strong> Script ID disimpan di <code>.clasp.json</code> lokal dan token login di profil Windows Anda — keduanya diblokir oleh <code>.gitignore</code> sehingga tidak pernah ikut ter-upload ke GitHub.
        </p>
      </div>
    </div>

    <!-- LIVE OUTPUT CONSOLE -->
    <div class="console-panel">
      <div class="console-head">
        <span id="consoleTitle">🖥️ Log Aktivitas Real-Time</span>
        <button class="btn-chip" style="padding:4px 10px; font-size:11px;" onclick="clearConsole()">Bersihkan Log</button>
      </div>
      <div class="console-body" id="consoleOut">Siap digunakan. Klik "Refresh" atau jalankan aksi push di atas.</div>
    </div>
  </div>

  <script>
    const consoleOut = document.getElementById('consoleOut');
    const consoleTitle = document.getElementById('consoleTitle');

    function appendLog(text, type = '') {
      const span = document.createElement('div');
      if (type) span.className = 'log-' + type;
      span.textContent = text;
      consoleOut.appendChild(span);
      consoleOut.scrollTop = consoleOut.scrollHeight;
    }

    function clearConsole() {
      consoleOut.innerHTML = '';
      appendLog('Log dibersihkan.', 'info');
    }

    function setButtonsDisabled(disabled) {
      document.querySelectorAll('.panel button').forEach((b) => { b.disabled = disabled; });
    }

    async function refreshStatus() {
      try {
        const res = await fetch('/api/status');
        const st = await res.json();

        document.getElementById('stJs').innerHTML = st.jsValid
          ? '<span class="dot ok"></span>Valid &amp; Aman'
          : '<span class="dot err"></span>Error Sintaks';
        document.getElementById('stJsSub').textContent = st.jsMessage || '';

        document.getElementById('stLogin').innerHTML = st.claspLoggedIn
          ? '<span class="dot ok"></span>Sudah Login'
          : '<span class="dot warn"></span>Belum Login';
        document.getElementById('stLoginSub').textContent = st.claspInstalled
          ? (st.claspLoggedIn ? 'Token lokal siap' : 'Klik tombol Login di kanan')
          : '@google/clasp belum terpasang';

        document.getElementById('stScript').innerHTML = st.hasScriptId
          ? '<span class="dot ok"></span>Terhubung'
          : '<span class="dot warn"></span>Belum Diisi';
        document.getElementById('stScriptSub').textContent = st.hasScriptId
          ? 'ID: ' + st.maskedScriptId
          : 'Tempel Script ID di panel kanan';

        document.getElementById('stGit').innerHTML = st.gitChangesCount === 0
          ? '<span class="dot ok"></span>Bersih (' + st.gitBranch + ')'
          : '<span class="dot warn"></span>' + st.gitChangesCount + ' File Berubah';
        document.getElementById('stGitSub').textContent = st.gitChangesCount > 0
          ? st.gitChanges.slice(0, 3).join(', ') + (st.gitChangesCount > 3 ? '...' : '')
          : 'Siap sinkronisasi ke origin/' + st.gitBranch;
      } catch (e) {
        appendLog('[ERROR] Gagal membaca status server lokal: ' + e.message, 'err');
      }
    }

    async function runAction(endpoint, label, payload = {}) {
      setButtonsDisabled(true);
      consoleTitle.textContent = '⏳ Menjalankan: ' + label + '...';
      appendLog('\n=== [' + new Date().toLocaleTimeString('id-ID') + '] ' + label + ' ===', 'info');

      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await res.json();

        if (data.output) appendLog(data.output, data.ok ? '' : 'warn');
        if (data.error) appendLog(data.error, 'err');
        appendLog(data.ok ? '✅ SELESAI: ' + (data.message || label + ' berhasil!') : '❌ GAGAL: ' + (data.message || 'Periksa pesan di atas.'), data.ok ? 'ok' : 'err');
      } catch (e) {
        appendLog('❌ Gagal terhubung ke server lokal: ' + e.message, 'err');
      } finally {
        consoleTitle.textContent = '🖥️ Log Aktivitas Real-Time';
        setButtonsDisabled(false);
        refreshStatus();
      }
    }

    async function saveScriptId() {
      const val = document.getElementById('scriptIdInput').value.trim();
      if (!val) {
        appendLog('⚠️ Tempel Script ID terlebih dahulu sebelum klik Simpan.', 'warn');
        return;
      }
      await runAction('/api/clasp/save-script-id', 'Simpan Script ID Lokal', { scriptId: val });
      document.getElementById('scriptIdInput').value = '';
    }

    async function promptDeployExec() {
      const desc = prompt('Masukkan keterangan versi rilis baru (contoh: Landing Page v2):', 'Rilis HRIS YIQUL ' + new Date().toLocaleDateString('id-ID'));
      if (desc === null) return;
      const depId = prompt('Opsional: Tempel Deployment ID (/exec) yang ingin diperbarui agar URL tidak berubah.\n(Kosongkan jika ingin melihat atau membuat deployment baru — klik Lihat Deployment dulu untuk menyalin ID):', '');
      if (depId === null) return;
      const okConfirm = confirm('Konfirmasi Update Deployment Google Apps Script?\n\nDeskripsi: ' + desc + '\nTarget ID: ' + (depId.trim() || '(Deployment Baru)'));
      if (!okConfirm) return;
      await runAction('/api/clasp/deploy', 'Deploy Versi Google Apps Script', {
        description: desc.trim(),
        deploymentId: depId.trim()
      });
    }

    async function openExternal(target) {
      try {
        const res = await fetch('/api/open-url', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ target })
        });
        const data = await res.json();
        if (!data.ok) appendLog('⚠️ ' + data.message, 'warn');
      } catch (e) {
        appendLog('❌ Gagal membuka tautan: ' + e.message, 'err');
      }
    }

    refreshStatus();
  </script>
</body>
</html>`;
}

/* ------------------------------------------------------------------
   HTTP SERVER ROUTER (127.0.0.1 ONLY)
   ------------------------------------------------------------------ */

const server = http.createServer(async (req, res) => {
  const parsedUrl = new URL(req.url, `http://${HOST}`);
  const pathname = parsedUrl.pathname;
  const method = req.method;

  // UI Utama
  if (method === 'GET' && (pathname === '/' || pathname === '/index.html')) {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(renderDesktopHtml());
    return;
  }

  // Logo statis
  if (method === 'GET' && pathname === '/logo.png') {
    const logoPath = path.join(ROOT_DIR, 'logo.png');
    if (fs.existsSync(logoPath)) {
      res.writeHead(200, { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=3600' });
      fs.createReadStream(logoPath).pipe(res);
    } else {
      res.writeHead(404);
      res.end();
    }
    return;
  }

  // API Status
  if (method === 'GET' && pathname === '/api/status') {
    const status = await getFullStatus();
    sendJson(res, 200, status);
    return;
  }

  // API Verify
  if (method === 'POST' && pathname === '/api/verify') {
    const check = verifyJsSyntax();
    sendJson(res, check.ok ? 200 : 400, check);
    return;
  }

  // API Open Whitelisted URL
  if (method === 'POST' && pathname === '/api/open-url') {
    const body = await readJsonBody(req);
    const target = body.target;
    if (target === 'gas_api_settings') {
      openExternalUrl('https://script.google.com/home/usersettings');
      sendJson(res, 200, { ok: true });
      return;
    }
    if (target === 'github_repo') {
      openExternalUrl('https://github.com/busdigit/APLIKASI-HRIS-YIQUL');
      sendJson(res, 200, { ok: true });
      return;
    }
    if (target === 'local_preview') {
      openExternalUrl('http://localhost:3000');
      sendJson(res, 200, { ok: true });
      return;
    }
    if (target === 'gas_editor') {
      const cfg = readClaspConfig();
      if (!cfg) {
        sendJson(res, 400, { ok: false, message: 'Script ID belum disimpan di .clasp.json. Tempel Script ID dulu di panel kanan.' });
        return;
      }
      openExternalUrl(`https://script.google.com/home/projects/${encodeURIComponent(cfg.scriptId.trim())}/edit`);
      sendJson(res, 200, { ok: true });
      return;
    }
    sendJson(res, 400, { ok: false, message: 'Target tautan tidak dikenal.' });
    return;
  }

  // Guard untuk aksi mutasi (cegah klik ganda bersamaan)
  if (method === 'POST' && pathname.startsWith('/api/')) {
    if (isBusy) {
      sendJson(res, 409, { ok: false, message: `Sedang menjalankan "${activeTaskName}". Tunggu sampai selesai.` });
      return;
    }

    const body = await readJsonBody(req);

    // Simpan Script ID ke .clasp.json
    if (pathname === '/api/clasp/save-script-id') {
      const sid = String(body.scriptId || '').trim();
      if (!/^[a-zA-Z0-9_-]{20,120}$/.test(sid)) {
        sendJson(res, 400, { ok: false, message: 'Format Script ID tidak valid. Salin Script ID utuh dari Setelan Proyek Apps Script.' });
        return;
      }
      fs.writeFileSync(CLASP_JSON_PATH, JSON.stringify({ scriptId: sid, rootDir: '.' }, null, 2) + '\n', 'utf8');
      sendJson(res, 200, {
        ok: true,
        message: 'Script ID tersimpan aman di .clasp.json lokal (' + maskId(sid) + ').'
      });
      return;
    }

    isBusy = true;
    activeTaskName = pathname;

    try {
      // Login Clasp
      if (pathname === '/api/clasp/login') {
        const out = await runClasp(['login'], 180000);
        sendJson(res, out.code === 0 ? 200 : 500, {
          ok: out.code === 0,
          message: out.code === 0 ? 'Login Google Clasp berhasil!' : 'Login Clasp gagal atau dibatalkan.',
          output: out.stdout.trim(),
          error: out.stderr.trim()
        });
        return;
      }

      // Clasp Status
      if (pathname === '/api/clasp/status') {
        if (!readClaspConfig()) {
          sendJson(res, 400, { ok: false, message: 'Belum ada .clasp.json. Tempel Script ID dulu di panel Setup kanan.' });
          return;
        }
        const out = await runClasp(['status'], 45000);
        sendJson(res, out.code === 0 ? 200 : 500, {
          ok: out.code === 0,
          message: out.code === 0 ? 'Daftar file Apps Script berhasil dimuat.' : 'Gagal menjalankan clasp status.',
          output: out.stdout.trim(),
          error: out.stderr.trim()
        });
        return;
      }

      // Clasp Push
      if (pathname === '/api/clasp/push') {
        const jsCheck = verifyJsSyntax();
        if (!jsCheck.ok) {
          sendJson(res, 400, { ok: false, message: jsCheck.message });
          return;
        }
        if (!readClaspConfig()) {
          sendJson(res, 400, { ok: false, message: 'Belum ada .clasp.json. Selesaikan langkah Setup (kanan) terlebih dahulu.' });
          return;
        }
        const out = await runClasp(['push'], 90000);
        sendJson(res, out.code === 0 ? 200 : 500, {
          ok: out.code === 0,
          message: out.code === 0 ? 'Semua 11 file berhasil di-push ke Google Apps Script!' : 'clasp push gagal. Pastikan sudah Login & Apps Script API = ON.',
          output: out.stdout.trim(),
          error: out.stderr.trim()
        });
        return;
      }

      // Clasp Deployments List
      if (pathname === '/api/clasp/deployments') {
        if (!readClaspConfig()) {
          sendJson(res, 400, { ok: false, message: 'Belum ada .clasp.json. Simpan Script ID dulu.' });
          return;
        }
        const out = await runClasp(['deployments'], 45000);
        sendJson(res, out.code === 0 ? 200 : 500, {
          ok: out.code === 0,
          message: out.code === 0 ? 'Daftar deployment dimuat.' : 'Gagal mengambil daftar deployment.',
          output: out.stdout.trim(),
          error: out.stderr.trim()
        });
        return;
      }

      // Clasp Deploy (Update / Create Version)
      if (pathname === '/api/clasp/deploy') {
        const jsCheck = verifyJsSyntax();
        if (!jsCheck.ok) {
          sendJson(res, 400, { ok: false, message: jsCheck.message });
          return;
        }
        if (!readClaspConfig()) {
          sendJson(res, 400, { ok: false, message: 'Belum ada .clasp.json.' });
          return;
        }
        const desc = String(body.description || ('Rilis HRIS YIQUL ' + formatNow())).trim();
        const depId = String(body.deploymentId || '').trim();
        const args = depId ? ['deploy', '-i', depId, '-d', desc] : ['deploy', '-d', desc];
        const out = await runClasp(args, 90000);
        sendJson(res, out.code === 0 ? 200 : 500, {
          ok: out.code === 0,
          message: out.code === 0 ? 'Deployment Apps Script berhasil diperbarui!' : 'Gagal memperbarui deployment.',
          output: out.stdout.trim(),
          error: out.stderr.trim()
        });
        return;
      }

      // Git Push (Standalone)
      if (pathname === '/api/git/push') {
        const jsCheck = verifyJsSyntax();
        if (!jsCheck.ok) {
          sendJson(res, 400, { ok: false, message: jsCheck.message });
          return;
        }
        const logParts = [];
        const stRes = await runProcess('git', ['status', '--porcelain'], { timeoutMs: 10000 });
        if (stRes.stdout.trim()) {
          const msg = String(body.commitMessage || '').trim() || ('Update HRIS YIQUL (' + formatNow() + ')');
          const addRes = await runProcess('git', ['add', '-A'], { timeoutMs: 15000 });
          if (addRes.code !== 0) {
            sendJson(res, 500, { ok: false, message: 'git add gagal.', error: addRes.stderr });
            return;
          }
          const commitRes = await runProcess('git', ['commit', '-m', msg], { timeoutMs: 20000 });
          logParts.push(commitRes.stdout.trim());
          if (commitRes.code !== 0) {
            sendJson(res, 500, { ok: false, message: 'git commit gagal.', output: commitRes.stdout, error: commitRes.stderr });
            return;
          }
        } else {
          logParts.push('[Git] Tidak ada perubahan lokal baru, langsung sinkronisasi push...');
        }

        const pushRes = await runProcess('git', ['push', 'origin', 'main'], { timeoutMs: 120000 });
        logParts.push(pushRes.stdout.trim());
        sendJson(res, pushRes.code === 0 ? 200 : 500, {
          ok: pushRes.code === 0,
          message: pushRes.code === 0 ? 'Berhasil push ke GitHub (origin/main)!' : 'git push gagal.',
          output: logParts.filter(Boolean).join('\n'),
          error: pushRes.stderr.trim()
        });
        return;
      }

      // Push All (GitHub + Google Apps Script)
      if (pathname === '/api/push-all') {
        const jsCheck = verifyJsSyntax();
        if (!jsCheck.ok) {
          sendJson(res, 400, { ok: false, message: jsCheck.message });
          return;
        }
        const logs = ['[1/3] Validasi sintaks js.html: OK'];

        // Git
        const stRes = await runProcess('git', ['status', '--porcelain'], { timeoutMs: 10000 });
        if (stRes.stdout.trim()) {
          const msg = String(body.commitMessage || '').trim() || ('Update HRIS YIQUL (' + formatNow() + ')');
          await runProcess('git', ['add', '-A'], { timeoutMs: 15000 });
          const commitRes = await runProcess('git', ['commit', '-m', msg], { timeoutMs: 20000 });
          if (commitRes.code !== 0) {
            sendJson(res, 500, { ok: false, message: 'Gagal git commit.', output: logs.join('\n'), error: commitRes.stderr });
            return;
          }
          logs.push('[2/3] Git Commit: ' + msg);
        } else {
          logs.push('[2/3] Git working tree bersih, lanjut push origin/main...');
        }

        const gitPushRes = await runProcess('git', ['push', 'origin', 'main'], { timeoutMs: 120000 });
        if (gitPushRes.stdout.trim()) logs.push(gitPushRes.stdout.trim());
        if (gitPushRes.code !== 0) {
          sendJson(res, 500, { ok: false, message: 'Gagal push ke GitHub.', output: logs.join('\n'), error: gitPushRes.stderr.trim() });
          return;
        }
        logs.push('[2/3] GitHub (origin/main): SUKSES');

        // Clasp Push
        if (!readClaspConfig()) {
          sendJson(res, 400, {
            ok: false,
            message: 'GitHub sukses, tetapi Google Apps Script belum terhubung (.clasp.json belum ada). Isi Script ID di panel kanan lalu klik Push Apps Script.',
            output: logs.join('\n')
          });
          return;
        }

        const claspRes = await runClasp(['push'], 90000);
        if (claspRes.stdout.trim()) logs.push(claspRes.stdout.trim());
        if (claspRes.code !== 0) {
          sendJson(res, 500, {
            ok: false,
            message: 'GitHub sukses, tetapi clasp push gagal.',
            output: logs.join('\n'),
            error: claspRes.stderr.trim()
          });
          return;
        }
        logs.push('[3/3] Google Apps Script (clasp push): SUKSES');

        sendJson(res, 200, {
          ok: true,
          message: 'GitHub + Google Apps Script berhasil diperbarui sekaligus!',
          output: logs.join('\n')
        });
        return;
      }

      sendJson(res, 404, { ok: false, message: 'Endpoint tidak ditemukan.' });
    } finally {
      isBusy = false;
      activeTaskName = '';
    }
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('404 Not Found');
});

function startDeployCenter(port) {
  server.listen(port, HOST, () => {
    const url = `http://${HOST}:${port}`;
    console.log('\n================================================================');
    console.log('  🚀 HRIS YIQUL — DESKTOP DEPLOY CENTER AKTIF');
    console.log('================================================================');
    console.log(`  URL Lokal : ${url}`);
    console.log(`  Workspace : ${ROOT_DIR}`);
    console.log('================================================================\n');

    if (!process.argv.includes('--no-open')) {
      openAppWindow(url);
    }
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      startDeployCenter(port + 1);
    } else {
      console.error('[FATAL]', err);
      process.exit(1);
    }
  });
}

startDeployCenter(INITIAL_PORT);

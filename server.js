/**
 * ==============================================================================
 * HRIS YIQUL - Localhost Full Development & Preview Server
 * Yayasan Islam Qudwatul Ummah Lebak (BUSdigit Engine)
 * ==============================================================================
 * Fitur:
 * - Mengompilasi dan menggabungkan Google Apps Script template (index.html, css.html,
 *   views.html, modals.html, js.html) secara dinamis & real-time saat diakses.
 * - Menyajikan static assets (logo.png, al-qudwah-gate.jpg, icon, fonts, audio).
 * - Automatic port fallback jika port 3000 sedang terpakai (3001, 3002, dst).
 * - Auto-detect OS & membuka browser otomatis secara instan.
 * - Zero dependency (Murni Node.js HTTP murni tanpa perlu ribet npm install).
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const INITIAL_PORT = parseInt(process.env.PORT, 10) || 3000;
const ROOT_DIR = __dirname;
const VERCEL_DIR = path.join(ROOT_DIR, 'vercel');

// Peta MIME Types Lengkap
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.ogg': 'audio/ogg',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.txt': 'text/plain; charset=utf-8'
};

/**
 * Mengompilasi index.html dengan menyisipkan file sub-template
 * (seperti <?!= include('css'); ?> -> css.html)
 */
function compileAppHtml() {
  const indexPath = path.join(ROOT_DIR, 'index.html');
  if (!fs.existsSync(indexPath)) {
    return '<h1>Error: index.html tidak ditemukan di direktori root!</h1>';
  }

  let html = fs.readFileSync(indexPath, 'utf8');

  // Regex pencocokan <?!= include('subtemplate'); ?> atau <?!= include("subtemplate"); ?>
  const includeRegex = /<\?!=\s*include\(['"]([^'"]+)['"]\);\s*\?>/g;

  html = html.replace(includeRegex, (match, templateName) => {
    // Normalisasi nama (contoh 'modal' -> 'modals')
    let candidateFiles = [
      path.join(ROOT_DIR, `${templateName}.html`),
      path.join(ROOT_DIR, templateName)
    ];

    if (templateName === 'modal') {
      candidateFiles.unshift(path.join(ROOT_DIR, 'modals.html'));
    } else if (templateName === 'modals') {
      candidateFiles.push(path.join(ROOT_DIR, 'modal.html'));
    }

    for (const candidate of candidateFiles) {
      if (fs.existsSync(candidate)) {
        return fs.readFileSync(candidate, 'utf8');
      }
    }

    console.warn(`[WARN] File include tidak ditemukan untuk: ${templateName}`);
    return `<!-- Gagal menyertakan template: ${templateName} -->`;
  });

  return html;
}

/**
 * Mencari file statis di root atau di folder vercel/
 */
function findStaticFile(urlPath) {
  // Bersihkan path dari query string dan '../'
  let safePath = path.normalize(decodeURIComponent(urlPath)).replace(/^(\.\.[\/\\])+/, '');
  if (safePath.startsWith('/') || safePath.startsWith('\\')) {
    safePath = safePath.slice(1);
  }

  // 1. Cek di ROOT_DIR
  const rootTarget = path.join(ROOT_DIR, safePath);
  if (fs.existsSync(rootTarget) && fs.statSync(rootTarget).isFile()) {
    return rootTarget;
  }

  // 2. Cek di VERCEL_DIR
  const vercelTarget = path.join(VERCEL_DIR, safePath);
  if (fs.existsSync(vercelTarget) && fs.statSync(vercelTarget).isFile()) {
    return vercelTarget;
  }

  return null;
}

/**
 * Membuat HTTP Server
 */
const server = http.createServer((req, res) => {
  const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = parsedUrl.pathname;
  const method = req.method;

  // Log request ringkas
  const timeStr = new Date().toLocaleTimeString('id-ID');
  console.log(`[${timeStr}] ${method} ${pathname}`);

  // CORS Headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  // Endpoint Cek Status Server
  if (pathname === '/api/status' || pathname === '/api/health') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({
      status: 'online',
      message: 'HRIS YIQUL Localhost Engine running smoothly',
      timestamp: new Date().toISOString(),
      uptime: process.uptime()
    }, null, 2));
    return;
  }

  // Route Halaman Utama: / atau /index.html
  if (pathname === '/' || pathname === '/index.html') {
    try {
      const compiledHtml = compileAppHtml();
      res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-cache, no-store, must-revalidate'
      });
      res.end(compiledHtml);
    } catch (err) {
      console.error('[ERROR] Gagal mengompilasi HTML:', err);
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('500 Internal Server Error: ' + err.message);
    }
    return;
  }

  // Static File Serving
  const filePath = findStaticFile(pathname);
  if (filePath) {
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('Error reading file: ' + err.message);
        return;
      }

      res.writeHead(200, {
        'Content-Type': contentType,
        'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=86400'
      });
      res.end(data);
    });
    return;
  }

  // Fallback 404
  res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(`
    <!DOCTYPE html>
    <html lang="id">
    <head>
      <meta charset="UTF-8">
      <title>404 - Halaman Tidak Ditemukan</title>
      <style>
        body { font-family: sans-serif; text-align: center; padding: 50px; background: #0b0f19; color: #fff; }
        h1 { color: #ef4444; }
        a { color: #38bdf8; text-decoration: none; font-weight: bold; }
        a:hover { text-decoration: underline; }
      </style>
    </head>
    <body>
      <h1>404 - Halaman Tidak Ditemukan</h1>
      <p>Path <code>${pathname}</code> tidak tersedia di server lokal HRIS YIQUL.</p>
      <p><a href="/">Kembali ke Beranda HRIS</a></p>
    </body>
    </html>
  `);
});

/**
 * Mencari port yang tersedia & menjalankan server
 */
function startServer(port) {
  server.listen(port, () => {
    const localUrl = `http://localhost:${port}`;
    console.log('\n==============================================================');
    console.log('   🚀 HRIS YIQUL - LOCALHOST SERVER SIAP DIGUNAKAN! (BUSdigit)');
    console.log('==============================================================');
    console.log(`   🌐 Server URL  : ${localUrl}`);
    console.log(`   📂 Workspace   : ${ROOT_DIR}`);
    console.log('   ✨ Fitur Auto  : Template compiler (CSS, Views, Modals, JS)');
    console.log('   ⚡ Mode         : Zero-Lag, Real-Time Editing Live');
    console.log('==============================================================');
    console.log(`   Tekan Ctrl + C di terminal untuk menghentikan server.\n`);

    // Buka browser otomatis jika dipanggil dengan flag --open atau default start
    if (process.argv.includes('--open') || !process.argv.includes('--no-open')) {
      openBrowser(localUrl);
    }
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.warn(`[INFO] Port ${port} sedang dipakai, mencoba port ${port + 1}...`);
      startServer(port + 1);
    } else {
      console.error('[FATAL ERROR] Gagal menjalankan server:', err);
      process.exit(1);
    }
  });
}

/**
 * Membuka browser default secara otomatis di Windows / Mac / Linux
 */
function openBrowser(url) {
  const startCmd = process.platform === 'win32'
    ? `start "" "${url}"`
    : process.platform === 'darwin'
      ? `open "${url}"`
      : `xdg-open "${url}"`;

  exec(startCmd, (err) => {
    if (err) {
      console.log(`[INFO] Silakan buka browser Anda secara manual di: ${url}`);
    }
  });
}

// Jalankan server
startServer(INITIAL_PORT);

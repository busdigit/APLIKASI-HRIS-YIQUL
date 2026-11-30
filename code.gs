/**
 * ==============================================================================
 * BusDigit Apps Script Engine - Backend Logic HRIS (Secured Version)
 * Project: HRIS Mobile System Yayasan Islam Qudwatul Ummah (YIQUL)
 * File: code.gs
 * ==============================================================================
 */

function doGet(e) {
  try {
    return HtmlService.createTemplateFromFile('index')
      .evaluate()
      .setTitle('HRIS Mobile System - Yayasan Islam Qudwatul Ummah')
      .addMetaTag('viewport', 'width=device-width, initial-scale=1.0')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
  } catch (err) {
    return HtmlService.createHtmlOutput('<h3>Gagal Memuat Aplikasi: ' + err.toString() + '</h3>');
  }
}

function include(filename) {
  try {
    return HtmlService.createHtmlOutputFromFile(filename).getContent();
  } catch (err) {
    if (filename === 'modal') {
      try { return HtmlService.createHtmlOutputFromFile('modals').getContent(); } catch (e) { }
    } else if (filename === 'modals') {
      try { return HtmlService.createHtmlOutputFromFile('modal').getContent(); } catch (e) { }
    }
    return '<!-- Error menyertakan file ' + filename + ': ' + err.toString() + ' -->';
  }
}

function getSpreadsheet() {
  return SpreadsheetApp.getActiveSpreadsheet();
}

function getOrCreateSheet(ss, name) {
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
  }
  return sheet;
}

function getOrCreateDriveFolder(folderName) {
  var folders = DriveApp.getFoldersByName(folderName);
  if (folders.hasNext()) {
    return folders.next();
  }
  return DriveApp.createFolder(folderName);
}

/**
 * Mendapatkan driver database aktif dari Script Properties.
 * Opsi: 'SHEETS' (default) | 'DUAL_WRITE' | 'FIRESTORE'
 */
function getDbDriver() {
  try {
    return (PropertiesService.getScriptProperties().getProperty('DB_DRIVER') || 'SHEETS').toUpperCase().trim();
  } catch (e) {
    return 'SHEETS';
  }
}

function isFirestoreActive() {
  return getDbDriver() === 'FIRESTORE';
}

function isDualWriteActive() {
  return getDbDriver() === 'DUAL_WRITE';
}

/* ==========================================================================
   AUTO-DATABASE INITIALIZER (HRIS BUSdigit SCHEMA & SAMPLE DATA)
   ========================================================================== */

function setupDatabase() {
  var ss = getSpreadsheet();

  // 1. Sheet Users
  var sheetUsers = getOrCreateSheet(ss, "Users");
  if (sheetUsers.getLastRow() === 0) {
    sheetUsers.appendRow(["User_ID", "Username", "Password", "Full_Name", "Role", "Employee_ID", "Status"]);
    sheetUsers.appendRow(["USR-001", "admin", "bus123", "Bustomi", "Admin", "1986121120081", "Active"]);
    sheetUsers.appendRow(["USR-002", "1974112220130701-02", "pass123", "Ika Dartiah", "Pendidik", "1974112220130", "Active"]);
  }

  // 2. Sheet Employees
  var sheetEmp = getOrCreateSheet(ss, "Employees");
  if (sheetEmp.getLastRow() === 0) {
    sheetEmp.appendRow(["Employee_ID", "Full_Name", "Email", "Department", "Position", "Join_Date", "Current_Status"]);
    sheetEmp.appendRow(["1986121120081", "Bustomi", "bustomi@qudwatul.sch.id", "Management & HR", "Admin", "01/01/2020", "Bekerja"]);
    sheetEmp.appendRow(["1974112220130", "Ika Dartiah", "ika@qudwatul.sch.id", "Akademik & Guru", "Pendidik", "15/03/2021", "Bekerja"]);
  }

  // 3. Sheet Attendance
  var sheetAtt = getOrCreateSheet(ss, "Attendance");
  if (sheetAtt.getLastRow() === 0) {
    sheetAtt.appendRow(["Attendance_ID", "Employee_ID", "Full_Name", "Date", "Time_In", "Time_Out", "Photo_Drive_Link", "Location_Maps_Link", "Status"]);
  }

  // 4. Sheet Leave_Requests
  var sheetLeave = getOrCreateSheet(ss, "Leave_Requests");
  if (sheetLeave.getLastRow() === 0) {
    sheetLeave.appendRow(["Request_ID", "Employee_ID", "Full_Name", "Type", "Start_Date", "End_Date", "Reason", "Status", "Approved_By", "Processed_Date"]);
    // Sample Pengajuan
    sheetLeave.appendRow(["LV-20260901-001", "1974112220130", "Ika Dartiah", "Izin Sakit", "2026-09-01", "2026-09-02", "Flu dan demam", "Disetujui", "Bustomi", "01/09/2026 08:30"]);
    sheetLeave.appendRow(["LV-20260905-002", "1986121120081", "Bustomi", "Cuti Tahunan", "2026-09-12", "2026-09-13", "Keperluan keluarga", "Menunggu", "-", "-"]);
  }

  // 5. Sheet Data_slip (Disertai Data Sampel Lengkap Bisyaroh)
  var sheetSlip = getOrCreateSheet(ss, "Data_slip");
  if (sheetSlip.getLastRow() <= 1) {
    if (sheetSlip.getLastRow() === 0) {
      sheetSlip.appendRow([
        "ID_Slip", "Bulan_Tahun", "NIP", "Nama", "Status_Pegawai", "Lembaga",
        "Gaji_Pokok", "T_Jabatan", "T_Jenjang", "T_Beras", "T_KJM", "T_Keluarga",
        "T_Kesehatan", "T_Pensiun", "T_Absensi_Lembur", "T_Adm_Bank", "J_Pendapatan",
        "Pot_Pph21", "Pot_Terlambat", "Pot_Wakaf_Uang", "Pot_BSA", "Pot_Kesehatan",
        "Pot_Pensiun_Pot", "Pot_QM_Lembaga", "Pot_DKB", "Pot_Koperasi", "KE",
        "J_Potongan", "Bisyaroh_Bersih", "Terbilang"
      ]);
    }
    // Suntikkan Sampel Slip Bustomi (September 2026)
    sheetSlip.appendRow([
      "SLIP-202609-001", "September 2026", "1986121120081", "Bustomi", "Tetap Yayasan", "Yayasan Islam Qudwatul Ummah",
      "4500000", "1200000", "500000", "350000", "400000", "300000",
      "250000", "200000", "250000", "25000", "7975000",
      "150000", "0", "50000", "25000", "75000",
      "80000", "50000", "20000", "100000", "0",
      "550000", "7425000", "Tujuh Juta Empat Ratus Dua Puluh Lima Ribu Rupiah"
    ]);
    // Suntikkan Sampel Slip Bustomi (Agustus 2026)
    sheetSlip.appendRow([
      "SLIP-202608-001", "Agustus 2026", "1986121120081", "Bustomi", "Tetap Yayasan", "Yayasan Islam Qudwatul Ummah",
      "4500000", "1200000", "500000", "350000", "400000", "300000",
      "250000", "200000", "150000", "25000", "7875000",
      "150000", "0", "50000", "25000", "75000",
      "80000", "50000", "20000", "100000", "0",
      "550000", "7325000", "Tujuh Juta Tiga Ratus Dua Puluh Lima Ribu Rupiah"
    ]);
    // Suntikkan Sampel Slip Ika Dartiah (September 2026)
    sheetSlip.appendRow([
      "SLIP-202609-002", "September 2026", "1974112220130", "Ika Dartiah", "Pendidik Tetap", "Yayasan Islam Qudwatul Ummah",
      "3800000", "600000", "450000", "350000", "300000", "200000",
      "200000", "150000", "100000", "25000", "6175000",
      "100000", "0", "30000", "20000", "50000",
      "60000", "30000", "15000", "75000", "0",
      "380000", "5795000", "Lima Juta Tujuh Ratus Sembilan Puluh Lima Ribu Rupiah"
    ]);
  }

  // 6. Sheet Settings Admin
  var sheetSet = getOrCreateSheet(ss, "Settings");
  if (sheetSet.getLastRow() === 0) {
    sheetSet.appendRow(["Key", "Value"]);
    sheetSet.appendRow(["Radius_Aktif", "Ya"]);
    sheetSet.appendRow(["Jam_Masuk", "07:00"]);
    sheetSet.appendRow(["Jam_Keluar", "16:15"]);
    sheetSet.appendRow(["Radius_Meter", "100"]);
    sheetSet.appendRow(["Kuota_Cuti_Tahunan", "12"]);
    sheetSet.appendRow(["Office_Lat", "-6.355000"]);
    sheetSet.appendRow(["Office_Lng", "106.234000"]);
    sheetSet.appendRow(["Office_Address", "Sekolah Terpadu Al-Qudwah"]);
  }

  // 7. Sheet Config (Logo, Promo & Musik MP3)
  var sheetConfig = getOrCreateSheet(ss, "Config");
  if (sheetConfig.getLastRow() === 0) {
    sheetConfig.appendRow(["Keterangan", "URL_Photo", "URL_Photo_2", "URL_Photo_3"]);
    sheetConfig.appendRow(["logo", "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=400&q=80"]);
    sheetConfig.appendRow(["promosi", "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=800&q=80"]);
    sheetConfig.appendRow(["Musik", "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"]);
  }

  try {
    getOrCreateDriveFolder("HRIS_Attendance_Photos");
  } catch (e) { }

  Logger.log("Inisialisasi database HRIS YIQUL berhasil dilakukan!");
}

/* ==========================================================================
   SECURITY MODULE: Session Management (CacheService)
   ========================================================================== */

function validateSession(token) {
  if (!token) return null;
  var cache = CacheService.getScriptCache();
  var userData = cache.get(token);
  if (userData) {
    return JSON.parse(userData);
  }
  return null;
}

function destroySession(token) {
  if (token) {
    CacheService.getScriptCache().remove(token);
    try {
      if (typeof RepoLoginLogs !== 'undefined' && (isFirestoreActive() || isDualWriteActive())) {
        var nowStr = Utilities.formatDate(new Date(), "Asia/Jakarta", "dd/MM/yyyy HH:mm:ss");
        RepoLoginLogs.logLogout(token, nowStr);
      }
    } catch (eF) { }
    try {
      var ss = getSpreadsheet();
      var sheetLogin = ss.getSheetByName("Login_Logs");
      if (sheetLogin && sheetLogin.getLastRow() > 1) {
        var vals = sheetLogin.getDataRange().getDisplayValues();
        for (var i = vals.length - 1; i >= 1; i--) {
          if (vals[i][0] === token) {
            var nowStr = Utilities.formatDate(new Date(), "Asia/Jakarta", "dd/MM/yyyy HH:mm:ss");
            sheetLogin.getRange(i + 1, 7).setValue(nowStr);
            sheetLogin.getRange(i + 1, 8).setValue("Logout");
            break;
          }
        }
      }
    } catch (e) { }
  }
  return { success: true };
}

function isAdminRole(role) {
  var r = String(role || '').toLowerCase();
  return r === 'admin' || r === 'super admin' || r === 'kepala sekolah';
}

/* ==========================================================================
   PUBLIC ENDPOINTS
   ========================================================================== */

function loginUser(username, password) {
  try {
    var inputUser = String(username || '').trim().toLowerCase();
    var inputPwd = String(password || '').trim();

    if (!inputUser || !inputPwd) {
      return { success: false, message: 'Username & Password wajib diisi!' };
    }

    // ── HYBRID DRIVER: FIRESTORE (FAST PATH DENGAN RESILIENSI FALLBACK KE SHEETS) ──
    if (isFirestoreActive() && typeof RepoUsers !== 'undefined') {
      try {
        var userDoc = RepoUsers.getByUsernameOrNip(inputUser);
        if (userDoc) {
          var uStatus = String(userDoc.status || 'Active').trim().toLowerCase();
          if (uStatus !== 'active' && uStatus !== 'aktif') {
            return { success: false, message: 'Akun Anda sedang nonaktif. Silakan hubungi Admin.' };
          }

          if (String(userDoc.password).trim() !== inputPwd) {
            return { success: false, message: 'Password / PIN yang Anda masukkan salah!' };
          }

          var userObj = {
            userId: userDoc.userId || userDoc._id,
            username: userDoc.username,
            fullName: userDoc.fullName,
            role: userDoc.role,
            employeeId: userDoc.employeeId
          };

          var sessionToken = Utilities.getUuid();
          CacheService.getScriptCache().put(sessionToken, JSON.stringify(userObj), 21600); // 6 Jam sesi

          var nowStr = Utilities.formatDate(new Date(), "Asia/Jakarta", "dd/MM/yyyy HH:mm:ss");
          try {
            if (typeof RepoLoginLogs !== 'undefined') {
              RepoLoginLogs.logLogin(sessionToken, {
                sessionId: sessionToken,
                username: userObj.username,
                employeeId: userObj.employeeId,
                fullName: userObj.fullName,
                role: userObj.role,
                loginTime: nowStr,
                lastActive: nowStr,
                status: "Online",
                device: "Web Mobile (Firestore)"
              });
            }
          } catch (eLog) { }

          var dashData = null;
          try {
            dashData = fetchDashboardDataInternal(userObj, null);
          } catch (e) { }

          return {
            success: true,
            message: 'Login Berhasil! Selamat Datang, ' + userObj.fullName,
            sessionToken: sessionToken,
            token: sessionToken,
            user: userObj,
            dashboardData: dashData
          };
        }
      } catch (errFsLogin) {
        Logger.log('⚠️ Firestore login lookup error, fallback ke Sheets: ' + errFsLogin.toString());
      }
    }

    var ss = getSpreadsheet();
    var sheetUsers = ss.getSheetByName('Users');
    if (!sheetUsers || sheetUsers.getLastRow() <= 1) {
      setupDatabase();
      sheetUsers = ss.getSheetByName('Users');
    }

    var values = sheetUsers.getDataRange().getDisplayValues();

    // Kolom: User_ID (0), Username (1), Password (2), Full_Name (3), Role (4), Employee_ID (5), Status (6)
    for (var i = 1; i < values.length; i++) {
      var row = values[i];
      var uId = row[0];
      var uName = String(row[1] || '').trim().toLowerCase();
      var uPwd = String(row[2] || '').trim();
      var fName = row[3];
      var uRole = row[4];
      var empId = row[5];
      var status = String(row[6] || '').trim().toLowerCase();

      var isMatch = (uName === inputUser || String(empId).toLowerCase() === inputUser);

      if (isMatch) {
        if (status && status !== 'active' && status !== 'aktif') {
          return { success: false, message: 'Akun Anda sedang nonaktif. Silakan hubungi Admin.' };
        }

        if (uPwd === inputPwd) {
          var userObj = {
            userId: uId,
            username: row[1],
            fullName: fName,
            role: uRole,
            employeeId: empId
          };

          var sessionToken = Utilities.getUuid();
          CacheService.getScriptCache().put(sessionToken, JSON.stringify(userObj), 21600); // 6 Jam sesi

          // Catat Sesi Login ke Sheet Login_Logs untuk Monitoring Admin
          try {
            var sheetLogin = getOrCreateSheet(ss, "Login_Logs");
            if (sheetLogin.getLastRow() === 0) {
              sheetLogin.appendRow(["Session_ID", "Username", "Employee_ID", "Full_Name", "Role", "Login_Time", "Last_Active", "Status", "Device"]);
            }
            var nowStr = Utilities.formatDate(new Date(), "Asia/Jakarta", "dd/MM/yyyy HH:mm:ss");
            sheetLogin.appendRow([sessionToken, row[1], empId, fName, uRole, nowStr, nowStr, "Online", "Web Mobile"]);
          } catch (eLog) {
            Logger.log("Error logging session: " + eLog.toString());
          }

          if (isDualWriteActive() && typeof RepoLoginLogs !== 'undefined') {
            try {
              RepoLoginLogs.logLogin(sessionToken, {
                sessionId: sessionToken,
                username: row[1],
                employeeId: empId,
                fullName: fName,
                role: uRole,
                loginTime: nowStr,
                lastActive: nowStr,
                status: "Online",
                device: "Web Mobile (Dual-Write)"
              });
            } catch (eDW) { }
          }

          var dashData = null;
          try {
            dashData = fetchDashboardDataInternal(userObj, ss);
          } catch (e) { }

          return {
            success: true,
            message: 'Login Berhasil! Selamat Datang, ' + fName,
            sessionToken: sessionToken,
            token: sessionToken,
            user: userObj,
            dashboardData: dashData
          };
        } else {
          return { success: false, message: 'Password / PIN yang Anda masukkan salah!' };
        }
      }
    }

    return { success: false, message: 'Username / NIP tidak ditemukan!' };
  } catch (err) {
    return { success: false, message: 'Error Server: ' + err.toString() };
  }
}

/* ==========================================================================
   ENDPOINT LOGIN GOOGLE PEGAWAI (SIGN IN WITH GOOGLE)
   ========================================================================== */
function loginWithGoogleEmail(googleEmail) {
  try {
    var email = String(googleEmail || '').trim().toLowerCase();
    if (!email) {
      return { success: false, message: 'Alamat email Google tidak valid!' };
    }

    var ss = getSpreadsheet();
    var sheetUsers = getOrCreateSheet(ss, "Users");
    var sheetEmp = getOrCreateSheet(ss, "Employees");

    var userValues = sheetUsers.getDataRange().getDisplayValues();
    var empValues = sheetEmp.getDataRange().getDisplayValues();

    var matchedUser = null;

    // 1. Cari dulu di sheet Users berdasarkan Username
    for (var i = 1; i < userValues.length; i++) {
      var row = userValues[i];
      var uName = String(row[1] || '').trim().toLowerCase();
      var uStatus = String(row[6] || '').trim().toLowerCase();

      if (uName === email) {
        if (uStatus && uStatus !== 'active' && uStatus !== 'aktif') {
          return { success: false, message: 'Akun Anda sedang nonaktif. Silakan hubungi Admin.' };
        }
        matchedUser = {
          userId: row[0],
          username: row[1],
          fullName: row[3],
          role: row[4],
          employeeId: row[5]
        };
        break;
      }
    }

    // 2. Jika belum ditemukan di Users berdasarkan username, cari di Employees berdasarkan Email
    if (!matchedUser) {
      var foundInEmp = null;
      for (var j = 1; j < empValues.length; j++) {
        var empRow = empValues[j];
        var empEmail = String(empRow[2] || '').trim().toLowerCase();
        if (empEmail === email) {
          foundInEmp = {
            employeeId: empRow[0],
            fullName: empRow[1],
            email: empRow[2],
            dept: empRow[3],
            position: empRow[4]
          };
          break;
        }
      }

      if (foundInEmp) {
        // Cari apakah pegawai ini sudah punya baris di Users
        for (var k = 1; k < userValues.length; k++) {
          var uRow = userValues[k];
          if (String(uRow[5]).trim() === String(foundInEmp.employeeId).trim()) {
            var s = String(uRow[6] || '').trim().toLowerCase();
            if (s && s !== 'active' && s !== 'aktif') {
              return { success: false, message: 'Akun Anda sedang nonaktif. Silakan hubungi Admin.' };
            }
            matchedUser = {
              userId: uRow[0],
              username: uRow[1],
              fullName: uRow[3],
              role: uRow[4],
              employeeId: uRow[5]
            };
            break;
          }
        }

        // Jika belum ada di Users, otomatis inisialisasi baris di Users
        if (!matchedUser) {
          var newUid = "USR-" + Utilities.formatDate(new Date(), "Asia/Jakarta", "yyMMdd") + "-" + Math.floor(100 + Math.random() * 900);
          var newRole = (String(foundInEmp.position).toLowerCase().indexOf('admin') !== -1) ? "Admin" : "Pendidik";
          sheetUsers.appendRow([newUid, foundInEmp.employeeId, "pass123", foundInEmp.fullName, newRole, foundInEmp.employeeId, "Active"]);
          matchedUser = {
            userId: newUid,
            username: foundInEmp.employeeId,
            fullName: foundInEmp.fullName,
            role: newRole,
            employeeId: foundInEmp.employeeId
          };
        }
      }
    }

    if (!matchedUser) {
      return {
        success: false,
        message: 'Email Google (' + email + ') belum terdaftar di sistem kepegawaian YIQUL. Silakan gunakan tombol "Create account" untuk mendaftar terlebih dahulu atau hubungi Admin HRD.'
      };
    }

    // Buat Sesi Token
    var sessionToken = Utilities.getUuid();
    CacheService.getScriptCache().put(sessionToken, JSON.stringify(matchedUser), 21600); // 6 jam

    // Catat ke Login_Logs
    try {
      var sheetLogin = getOrCreateSheet(ss, "Login_Logs");
      if (sheetLogin.getLastRow() === 0) {
        sheetLogin.appendRow(["Session_ID", "Username", "Employee_ID", "Full_Name", "Role", "Login_Time", "Last_Active", "Status", "Device"]);
      }
      var nowStr = Utilities.formatDate(new Date(), "Asia/Jakarta", "dd/MM/yyyy HH:mm:ss");
      sheetLogin.appendRow([sessionToken, matchedUser.username, matchedUser.employeeId, matchedUser.fullName, matchedUser.role, nowStr, nowStr, "Online", "Web Mobile (Google Sign-In)"]);
    } catch (eLog) {
      Logger.log("Error logging session: " + eLog.toString());
    }

    var dashData = null;
    try {
      dashData = fetchDashboardDataInternal(matchedUser, ss);
    } catch (e) { }

    return {
      success: true,
      message: 'Login Google Berhasil! Selamat Datang, ' + matchedUser.fullName,
      sessionToken: sessionToken,
      token: sessionToken,
      user: matchedUser,
      dashboardData: dashData
    };
  } catch (err) {
    return { success: false, message: 'Gagal Login Google: ' + err.toString() };
  }
}

/* ==========================================================================
   ENDPOINT REGISTRASI PEGAWAI MANDIRI (CREATE ACCOUNT)
   ========================================================================== */
function registerEmployeeUser(nip, email, password) {
  try {
    var inputNip = String(nip || '').trim();
    var inputEmail = String(email || '').trim().toLowerCase();
    var inputPwd = String(password || '').trim();

    if (!inputNip || !inputEmail || !inputPwd) {
      return { success: false, message: 'NIP, Email, dan Password wajib diisi lengkap!' };
    }
    if (inputPwd.length < 4) {
      return { success: false, message: 'Password minimal 4 karakter!' };
    }

    var ss = getSpreadsheet();
    var sheetEmp = getOrCreateSheet(ss, "Employees");
    var sheetUsers = getOrCreateSheet(ss, "Users");

    var empValues = sheetEmp.getDataRange().getDisplayValues();
    var foundEmp = null;
    var empRowIndex = -1;

    for (var i = 1; i < empValues.length; i++) {
      if (String(empValues[i][0]).trim() === inputNip) {
        foundEmp = {
          employeeId: empValues[i][0],
          fullName: empValues[i][1],
          existingEmail: empValues[i][2],
          dept: empValues[i][3],
          position: empValues[i][4]
        };
        empRowIndex = i + 1;
        break;
      }
    }

    if (!foundEmp) {
      return {
        success: false,
        message: 'NIP (' + inputNip + ') tidak ditemukan di database resmi kepegawaian YIQUL. Pastikan NIP sesuai atau hubungi Admin HRD.'
      };
    }

    // Cek di Sheet Users apakah sudah pernah terdaftar
    var userValues = sheetUsers.getDataRange().getDisplayValues();
    for (var j = 1; j < userValues.length; j++) {
      var uNip = String(userValues[j][5]).trim();
      var uName = String(userValues[j][1]).trim().toLowerCase();
      if (uNip === inputNip || uName === inputNip.toLowerCase()) {
        return {
          success: false,
          message: 'Akun untuk NIP ' + inputNip + ' sudah terdaftar! Silakan login langsung atau gunakan menu Reset Password jika lupa kata sandi.'
        };
      }
    }

    // Tentukan Role
    var posLower = String(foundEmp.position || '').toLowerCase();
    var role = (posLower.indexOf('admin') !== -1 || posLower.indexOf('management') !== -1) ? 'Admin' : 'Pendidik';
    var newUid = "USR-" + Utilities.formatDate(new Date(), "Asia/Jakarta", "yyMMdd") + "-" + Math.floor(100 + Math.random() * 900);

    // Tambahkan ke Sheet Users
    sheetUsers.appendRow([newUid, inputNip, inputPwd, foundEmp.fullName, role, inputNip, "Active"]);

    // Update Email di Sheet Employees jika belum ada atau diperbarui
    if (empRowIndex > 1) {
      sheetEmp.getRange(empRowIndex, 3).setValue(inputEmail);
    }

    return {
      success: true,
      message: 'Alhamdulillah, registrasi berhasil! Akun atas nama ' + foundEmp.fullName + ' telah aktif. Silakan masuk menggunakan NIP dan Password yang baru dibuat.'
    };
  } catch (err) {
    return { success: false, message: 'Gagal Registrasi: ' + err.toString() };
  }
}

/* ==========================================================================
   ENDPOINT BUAT / RESET PASSWORD PEGAWAI MANDIRI (RESET PASSWORD)
   ========================================================================== */
function resetEmployeePassword(nip, email, newPassword) {
  try {
    var inputNip = String(nip || '').trim();
    var inputEmail = String(email || '').trim().toLowerCase();
    var inputPwd = String(newPassword || '').trim();

    if (!inputNip || !inputEmail || !inputPwd) {
      return { success: false, message: 'NIP, Email terdaftar, dan Password baru wajib diisi!' };
    }
    if (inputPwd.length < 4) {
      return { success: false, message: 'Password minimal 4 karakter!' };
    }

    var ss = getSpreadsheet();
    var sheetEmp = getOrCreateSheet(ss, "Employees");
    var sheetUsers = getOrCreateSheet(ss, "Users");

    var empValues = sheetEmp.getDataRange().getDisplayValues();
    var matchedEmp = null;

    for (var i = 1; i < empValues.length; i++) {
      var rowNip = String(empValues[i][0]).trim();
      var rowEmail = String(empValues[i][2]).trim().toLowerCase();

      if (rowNip === inputNip) {
        if (rowEmail && rowEmail !== inputEmail) {
          return { success: false, message: 'Email yang Anda masukkan tidak sesuai dengan email terdaftar untuk NIP tersebut!' };
        }
        matchedEmp = {
          employeeId: rowNip,
          fullName: empValues[i][1],
          position: empValues[i][4]
        };
        break;
      }
    }

    if (!matchedEmp) {
      return { success: false, message: 'NIP (' + inputNip + ') tidak ditemukan di data kepegawaian YIQUL.' };
    }

    // Cari di Sheet Users dan update passwordnya
    var userValues = sheetUsers.getDataRange().getDisplayValues();
    var userFound = false;

    for (var j = 1; j < userValues.length; j++) {
      var uNip = String(userValues[j][5]).trim();
      var uName = String(userValues[j][1]).trim().toLowerCase();

      if (uNip === inputNip || uName === inputNip.toLowerCase()) {
        sheetUsers.getRange(j + 1, 3).setValue(inputPwd);
        sheetUsers.getRange(j + 1, 7).setValue("Active"); // Pastikan status aktif
        userFound = true;
        break;
      }
    }

    // Jika belum ada di Users, buatkan akun baru dengan password tersebut
    if (!userFound) {
      var newUid = "USR-" + Utilities.formatDate(new Date(), "Asia/Jakarta", "yyMMdd") + "-" + Math.floor(100 + Math.random() * 900);
      var posLower = String(matchedEmp.position || '').toLowerCase();
      var role = (posLower.indexOf('admin') !== -1) ? 'Admin' : 'Pendidik';
      sheetUsers.appendRow([newUid, inputNip, inputPwd, matchedEmp.fullName, role, inputNip, "Active"]);
    }

    return {
      success: true,
      message: 'Alhamdulillah, password baru untuk NIP ' + inputNip + ' berhasil disimpan. Silakan login dengan password baru Anda.'
    };
  } catch (err) {
    return { success: false, message: 'Gagal memperbarui password: ' + err.toString() };
  }
}

/* ==========================================================================
   ENDPOINT MONITORING SESI LOGIN PEGAWAI (KHUSUS ROLE ADMIN)
   ========================================================================== */
function getActiveLoginSessions(token) {
  try {
    var session = validateSession(token);
    if (!session) {
      return { success: false, sessionExpired: true, message: 'Sesi telah berakhir. Silakan login kembali.' };
    }
    if (!isAdminRole(session.role)) {
      return { success: false, message: 'Akses ditolak! Menu ini khusus untuk Administrator.' };
    }

    var ss = getSpreadsheet();

    // 1. Ambil data presensi hari ini untuk cross-check status absen pegawai
    var todayStr = Utilities.formatDate(new Date(), "Asia/Jakarta", "dd/MM/yyyy");
    var sheetAtt = ss.getSheetByName('Attendance');
    var attendanceMap = {};
    if (sheetAtt && sheetAtt.getLastRow() > 1) {
      var attVals = sheetAtt.getDataRange().getDisplayValues();
      for (var a = 1; a < attVals.length; a++) {
        var attDate = String(attVals[a][3] || '');
        if (attDate.indexOf(todayStr) !== -1) {
          var aEmp = String(attVals[a][1] || '').trim();
          attendanceMap[aEmp] = {
            timeIn: attVals[a][4] || '-',
            timeOut: attVals[a][5] || '-',
            status: attVals[a][8] || 'Hadir'
          };
        }
      }
    }

    // 2. Ambil mapping akun & role dari Sheet Users
    var userMap = {};
    var sheetUsers = ss.getSheetByName('Users');
    if (sheetUsers && sheetUsers.getLastRow() > 1) {
      var userVals = sheetUsers.getDataRange().getDisplayValues();
      for (var u = 1; u < userVals.length; u++) {
        var uEmpId = String(userVals[u][5] || '').trim();
        var uName = String(userVals[u][1] || '').trim();
        var uRole = String(userVals[u][4] || '').trim();
        if (uEmpId) {
          userMap[uEmpId] = { username: uName, role: uRole };
        }
        if (uName) {
          userMap[uName.toLowerCase()] = { username: uName, role: uRole };
        }
      }
    }

    // 3. Ambil data sesi login terbaru dari Sheet Login_Logs (Deduplikasi: Hanya 1 Sesi Terakhir per Pegawai)
    var sheetLogin = ss.getSheetByName('Login_Logs');
    var latestSessionMap = {};
    if (sheetLogin && sheetLogin.getLastRow() > 1) {
      var loginVals = sheetLogin.getDataRange().getDisplayValues();
      for (var i = loginVals.length - 1; i >= 1; i--) {
        var sRow = loginVals[i];
        var sId = sRow[0];
        var sUName = String(sRow[1] || '').trim();
        var sEmpId = String(sRow[2] || '').trim();
        var sFName = sRow[3];
        var sRole = sRow[4];
        var sLoginTime = sRow[5];
        var sLastActive = sRow[6];
        var sStatus = String(sRow[7] || 'Online').trim();
        var sDevice = sRow[8] || 'Web Mobile';

        var keyEmp = sEmpId || sUName;
        if (!keyEmp) continue;

        // Ambil HANYA sesi teraktual agar tidak ada akun dobel
        if (!latestSessionMap[keyEmp]) {
          var isOnline = (sStatus.toLowerCase() === 'online');
          if (isOnline) {
            // Jika login lebih dari 12 jam lalu, anggap sesi otomatis berakhir
            try {
              var parts = sLoginTime.split(' ');
              if (parts.length >= 2) {
                var dParts = parts[0].split('/');
                var tParts = parts[1].split(':');
                var logDate = new Date(dParts[2], dParts[1] - 1, dParts[0], tParts[0], tParts[1], tParts[2]);
                var diffHours = (new Date().getTime() - logDate.getTime()) / (1000 * 60 * 60);
                if (diffHours > 12) {
                  isOnline = false;
                  sStatus = 'Expired';
                }
              }
            } catch (eDate) { }
          }

          var sessionObj = {
            sessionId: sId,
            username: sUName,
            employeeId: sEmpId,
            fullName: sFName,
            role: sRole,
            loginTime: sLoginTime,
            lastActive: sLastActive,
            status: isOnline ? 'Online' : sStatus,
            isOnline: isOnline,
            device: sDevice
          };

          latestSessionMap[keyEmp] = sessionObj;
          if (sEmpId && !latestSessionMap[sEmpId]) latestSessionMap[sEmpId] = sessionObj;
          if (sUName && !latestSessionMap[sUName.toLowerCase()]) latestSessionMap[sUName.toLowerCase()] = sessionObj;
        }
      }
    }

    // 4. Bangun data monitoring berbasis Seluruh Data Pegawai di Sheet Employees
    var sheetEmp = ss.getSheetByName('Employees');
    var sessions = [];
    var seenEmp = {};
    var activeCount = 0;
    var totalActiveEmployees = 0;
    var totalAttendedToday = 0;

    if (sheetEmp && sheetEmp.getLastRow() > 1) {
      var empVals = sheetEmp.getDataRange().getDisplayValues();
      for (var ep = 1; ep < empVals.length; ep++) {
        var row = empVals[ep];
        var eId = String(row[0] || '').trim();
        var fName = String(row[1] || '').trim();
        var email = String(row[2] || '').trim();
        var dept = String(row[3] || '').trim();
        var pos = String(row[4] || '').trim();
        var currentStatus = String(row[6] || 'Bekerja').trim();

        if (!eId && !fName) continue;

        var isOff = currentStatus.toLowerCase().indexOf('off') !== -1 ||
                    currentStatus.toLowerCase().indexOf('keluar') !== -1 ||
                    currentStatus.toLowerCase().indexOf('resign') !== -1 ||
                    currentStatus.toLowerCase().indexOf('nonaktif') !== -1;

        // Ambil sesi login terkini jika ada
        var sess = latestSessionMap[eId] || (email ? latestSessionMap[email.toLowerCase()] : null);
        var uInfo = userMap[eId] || (email ? userMap[email.toLowerCase()] : null);

        var isOnline = false;
        var sStatus = 'Belum Login';
        var sTime = '-';
        var sLastActive = '-';
        var sDevice = '-';
        var sId = '';
        var uName = (uInfo && uInfo.username) ? uInfo.username : (email || eId);
        var role = (uInfo && uInfo.role) ? uInfo.role : (pos.toLowerCase().indexOf('admin') !== -1 ? 'Admin' : (pos || 'Pegawai'));

        if (sess) {
          isOnline = Boolean(sess.isOnline);
          sStatus = sess.status;
          sTime = sess.loginTime || '-';
          sLastActive = sess.lastActive || '-';
          sDevice = sess.device || 'Web Mobile';
          sId = sess.sessionId || '';
          if (sess.role) role = sess.role;
          if (sess.username) uName = sess.username;
          if (sess.fullName && !fName) fName = sess.fullName;
        }

        if (isOnline) {
          activeCount++;
        }

        if (!isOff) {
          totalActiveEmployees++;
        }

        var att = attendanceMap[eId] || null;
        var hasAttended = Boolean(att && att.timeIn && att.timeIn !== '-');
        if (hasAttended) {
          totalAttendedToday++;
        }

        sessions.push({
          sessionId: sId,
          username: uName,
          employeeId: eId,
          fullName: fName,
          role: role,
          department: dept || 'Yayasan Islam Qudwatul Ummah',
          position: pos,
          email: email,
          currentStatus: currentStatus,
          isOff: isOff,
          loginTime: sTime,
          lastActive: sLastActive,
          status: isOnline ? 'Online' : sStatus,
          isOnline: isOnline,
          device: sDevice,
          attendance: att,
          hasAttended: hasAttended
        });

        seenEmp[eId] = true;
      }
    }

    // 5. Tambahkan sesi dari login_logs yang mungkin tidak ada di Employees (misal akun Super Admin khusus)
    for (var k in latestSessionMap) {
      var ls = latestSessionMap[k];
      if (ls && ls.employeeId && !seenEmp[ls.employeeId] && !seenEmp[ls.username]) {
        var lsOnline = Boolean(ls.isOnline);
        if (lsOnline && !seenEmp[ls.sessionId]) {
          activeCount++;
        }
        var lsAtt = attendanceMap[ls.employeeId] || null;
        var lsHasAtt = Boolean(lsAtt && lsAtt.timeIn && lsAtt.timeIn !== '-');
        if (lsHasAtt) totalAttendedToday++;

        sessions.push({
          sessionId: ls.sessionId || '',
          username: ls.username || k,
          employeeId: ls.employeeId || '-',
          fullName: ls.fullName || ls.username || 'User HRIS',
          role: ls.role || 'Admin',
          department: 'Management & HR',
          position: ls.role || 'Admin',
          email: '',
          currentStatus: 'Bekerja',
          isOff: false,
          loginTime: ls.loginTime || '-',
          lastActive: ls.lastActive || '-',
          status: lsOnline ? 'Online' : ls.status,
          isOnline: lsOnline,
          device: ls.device || 'Web Mobile',
          attendance: lsAtt,
          hasAttended: lsHasAtt
        });
        seenEmp[ls.employeeId] = true;
        totalActiveEmployees++;
      }
    }

    // 6. Urutkan secara cerdas: Online paling atas -> Pegawai Aktif -> Yang pernah login hari ini -> Alfabet
    sessions.sort(function(a, b) {
      if (a.isOnline && !b.isOnline) return -1;
      if (!a.isOnline && b.isOnline) return 1;

      if (!a.isOff && b.isOff) return -1;
      if (a.isOff && !b.isOff) return 1;

      var aHasLog = (a.loginTime && a.loginTime !== '-');
      var bHasLog = (b.loginTime && b.loginTime !== '-');
      if (aHasLog && !bHasLog) return -1;
      if (!aHasLog && bHasLog) return 1;

      return (a.fullName || '').localeCompare(b.fullName || '');
    });

    if (activeCount === 0 && session) {
      activeCount = 1;
    }

    return {
      success: true,
      activeCount: activeCount,
      totalActiveEmployees: totalActiveEmployees,
      totalAttendedToday: totalAttendedToday,
      totalEmployees: sessions.length,
      sessions: sessions
    };
  } catch (err) {
    return { success: false, message: 'Gagal memuat sesi login: ' + err.toString() };
  }
}

function isVideoMediaUrl(url) {
  var s = String(url || '').toLowerCase();
  return s.indexOf('.mp4') !== -1 || s.indexOf('.webm') !== -1 || s.indexOf('.mov') !== -1 || s.indexOf('.m4v') !== -1 || s.indexOf('video') !== -1;
}

function extractDriveFileId(url) {
  var str = String(url || '').trim();
  if (str.indexOf('drive.google.com') !== -1 || str.indexOf('docs.google.com') !== -1) {
    var matchFile = str.match(/\/d\/([-\w]{25,})/);
    if (matchFile && matchFile[1]) return matchFile[1];
    var matchId = str.match(/[?&]id=([-\w]{25,})/);
    if (matchId && matchId[1]) return matchId[1];
    var genericMatch = str.match(/[-\w]{25,}/);
    if (genericMatch) return genericMatch[0];
  }
  return '';
}

function checkDriveIsVideo(fileId) {
  if (!fileId) return false;
  try {
    var f = DriveApp.getFileById(fileId);
    var mime = String(f.getMimeType() || '').toLowerCase();
    return mime.indexOf('video') !== -1;
  } catch (e) {
    return false;
  }
}

function convertMediaUrlToDirect(url, mediaType) {
  var str = String(url || '').trim();
  if (!str) return '';

  // Dropbox Direct Stream (MP4, MP3, JPG, PNG)
  if (str.indexOf('dropbox.com') !== -1) {
    return str.replace('dl=0', 'raw=1').replace('?dl=1', '?raw=1');
  }

  // Google Drive
  var fileId = extractDriveFileId(str);
  if (fileId) {
    if (mediaType === 'audio' || mediaType === 'video' || mediaType === true) {
      return 'https://drive.google.com/uc?export=download&id=' + fileId;
    } else {
      return 'https://lh3.googleusercontent.com/d/' + fileId;
    }
  }

  return str;
}

function getAppConfig() {
  try {
    var ss = getSpreadsheet();
    var sheet = ss.getSheetByName('Config');
    if (!sheet) {
      setupDatabase();
      sheet = ss.getSheetByName('Config');
    }

    var values = sheet.getDataRange().getDisplayValues();
    var logoUrl = '';
    var promoUrls = [];
    var musicUrls = [];
    var bgLoginUrl = '';
    var bgVideoUrl = '';

    for (var i = 1; i < values.length; i++) {
      var row = values[i];
      var ket = String(row[0] || '').trim().toLowerCase();

      if (ket === 'logo') {
        var u = String(row[1] || '').trim();
        if (u) logoUrl = convertMediaUrlToDirect(u, 'image');
      } else if (ket === 'promosi' || ket === 'promo') {
        for (var col = 1; col < row.length; col++) {
          var p = String(row[col] || '').trim();
          if (p) promoUrls.push(convertMediaUrlToDirect(p, 'image'));
        }
      } else if (ket.indexOf('video') !== -1) {
        var v = String(row[1] || '').trim();
        if (v) {
          bgVideoUrl = convertMediaUrlToDirect(v, 'video');
          var dId = extractDriveFileId(v);
          if (dId && !bgLoginUrl) {
            bgLoginUrl = 'https://lh3.googleusercontent.com/d/' + dId;
          }
        }
      } else if (ket.indexOf('background') !== -1 || ket.indexOf('bg') !== -1 || ket.indexOf('gerbang') !== -1) {
        var bg = String(row[1] || '').trim();
        if (bg) {
          var driveId = extractDriveFileId(bg);
          var isVid = isVideoMediaUrl(bg) || (driveId ? checkDriveIsVideo(driveId) : false);

          if (isVid) {
            bgVideoUrl = convertMediaUrlToDirect(bg, 'video');
            if (driveId && !bgLoginUrl) {
              bgLoginUrl = 'https://lh3.googleusercontent.com/d/' + driveId;
            }
          } else {
            bgLoginUrl = convertMediaUrlToDirect(bg, 'image');
          }
        }
      } else if (ket === 'musik' || ket === 'music') {
        for (var col = 1; col < row.length; col++) {
          var m = String(row[col] || '').trim();
          if (m) musicUrls.push(convertMediaUrlToDirect(m, 'audio'));
        }
      }
    }

    // Default Fallback Musik Instrumental Tenang (Bisa langsung diputar lancar)
    if (musicUrls.length === 0) {
      musicUrls = [
        'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
        'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
        'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3'
      ];
    }

    return {
      success: true,
      logoUrl: logoUrl,
      bgLoginUrl: bgLoginUrl,
      bgVideoUrl: bgVideoUrl,
      promoUrls: promoUrls.length > 0 ? promoUrls : ['https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=800&q=80'],
      musicUrls: musicUrls
    };
  } catch (err) {
    return {
      success: true,
      logoUrl: '',
      bgLoginUrl: '',
      bgVideoUrl: '',
      promoUrls: ['https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=800&q=80'],
      musicUrls: [
        'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
        'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3'
      ]
    };
  }
}

/* ==========================================================================
   DASHBOARD & ATTENDANCE ENDPOINTS
   ========================================================================== */

function fetchDashboardDataInternal(session, ss) {
  if (isFirestoreActive() && typeof RepoSettings !== 'undefined') {
    try {
      return fetchDashboardDataFirestore_(session);
    } catch (eFsDash) {
      Logger.log('⚠️ fetchDashboardDataFirestore_ error, fallback ke Sheets: ' + eFsDash.toString());
    }
  }
  if (!ss) ss = getSpreadsheet();
  var now = new Date();
  var todayStr = Utilities.formatDate(now, 'Asia/Jakarta', 'dd/MM/yyyy');
  var thisMonthStr = Utilities.formatDate(now, 'Asia/Jakarta', 'MM/yyyy');

  // 1. Ambil Pengaturan
  var settings = {
    Jam_Masuk: "07:00",
    Jam_Keluar: "16:15",
    Radius_Meter: "100",
    Radius_Aktif: "Ya",
    Office_Lat: "-6.355000",
    Office_Lng: "106.234000",
    Office_Address: "Sekolah Terpadu Al-Qudwah",
    Kuota_Cuti_Tahunan: "12"
  };

  var sheetSet = ss.getSheetByName('Settings');
  if (sheetSet) {
    var setVals = sheetSet.getDataRange().getDisplayValues();
    for (var s = 1; s < setVals.length; s++) {
      var k = String(setVals[s][0] || '').trim();
      var v = String(setVals[s][1] || '').trim();
      if (k) settings[k] = v;
    }
  }

  // 2. Ambil Presensi Hari Ini & Riwayat Presensi
  var todayAttendance = null;
  var attendanceHistory = [];
  var rekapBulanIni = 0;

  var sheetAtt = ss.getSheetByName('Attendance');
  if (sheetAtt) {
    var attVals = sheetAtt.getDataRange().getDisplayValues();
    for (var a = attVals.length - 1; a >= 1; a--) {
      var r = attVals[a];
      var empId = r[1];
      var attDate = r[3];

      var isMyRow = (empId === session.employeeId);

      if (isMyRow) {
        if (attDate === todayStr && !todayAttendance) {
          todayAttendance = {
            id: r[0],
            employeeId: empId,
            fullName: r[2],
            date: attDate,
            timeIn: r[4] || '-',
            timeOut: r[5] || '-',
            status: r[8] || 'Hadir'
          };
        }

        if (attDate && attDate.indexOf(thisMonthStr) !== -1) {
          rekapBulanIni++;
        }
      }

      if (isAdminRole(session.role) || isMyRow) {
        if (attendanceHistory.length < 50) {
          attendanceHistory.push({
            id: r[0],
            employeeId: empId,
            fullName: r[2],
            date: attDate,
            timeIn: r[4] || '-',
            timeOut: r[5] || '-',
            photoUrl: r[6] || '',
            locationUrl: r[7] || '',
            status: r[8] || 'Hadir'
          });
        }
      }
    }
  }

  // 3. Hitung Kuota Cuti & Cuti Sakit
  var totalQuota = parseInt(settings.Kuota_Cuti_Tahunan || '12', 10);
  var cutiDipakai = 0;
  var cutiSakitBulanIni = 0;

  var sheetLeave = ss.getSheetByName('Leave_Requests');
  if (sheetLeave) {
    var lVals = sheetLeave.getDataRange().getDisplayValues();
    for (var l = 1; l < lVals.length; l++) {
      var lr = lVals[l];
      var lEmp = lr[1];
      var lType = String(lr[3] || '');
      var lStart = lr[4];
      var lStatus = String(lr[7] || '').toLowerCase();

      if (lEmp === session.employeeId && (lStatus === 'disetujui' || lStatus === 'approved')) {
        if (lType.toLowerCase().indexOf('tahunan') !== -1) {
          cutiDipakai++;
        }
        if (lType.toLowerCase().indexOf('sakit') !== -1 && lStart && lStart.indexOf(thisMonthStr) !== -1) {
          cutiSakitBulanIni++;
        }
      }
    }
  }

  var sisaCuti = Math.max(0, totalQuota - cutiDipakai);

  // 4. Hitung Rekap Pekanan (Weekly Recap - 7 Hari)
  var weeklyRecap = getWeeklyDaysRecap(session.employeeId, sheetAtt);

  // 5. Data Pegawai (Untuk Admin)
  var employees = [];
  if (isAdminRole(session.role)) {
    var sheetEmp = ss.getSheetByName('Employees');
    if (sheetEmp) {
      var empVals = sheetEmp.getDataRange().getDisplayValues();
      for (var e = 1; e < empVals.length; e++) {
        employees.push({
          employeeId: empVals[e][0],
          fullName: empVals[e][1],
          email: empVals[e][2],
          department: empVals[e][3],
          position: empVals[e][4],
          joinDate: empVals[e][5],
          status: empVals[e][6]
        });
      }
    }
  }

  // 6. Hitung Total Sesi Pegawai yang Sedang Online (Khusus Admin)
  var activeLoginCount = 1;
  if (isAdminRole(session.role)) {
    try {
      var sheetLogin = ss.getSheetByName('Login_Logs');
      if (sheetLogin && sheetLogin.getLastRow() > 1) {
        var lVals = sheetLogin.getDataRange().getDisplayValues();
        var onlineSet = {};
        for (var li = lVals.length - 1; li >= 1; li--) {
          if (String(lVals[li][7] || '').toLowerCase() === 'online') {
            onlineSet[lVals[li][2]] = true;
          }
        }
        var cOnline = Object.keys(onlineSet).length;
        if (cOnline > 0) activeLoginCount = cOnline;
      }
    } catch (eOnline) { }
  }

  var appCfg = getAppConfig();
  var annualSalarySummary = calculateAnnualSalarySummary_(session.employeeId, ss);

  return {
    success: true,
    logoUrl: appCfg.logoUrl,
    settings: settings,
    todayAttendance: todayAttendance,
    rekapBulanIni: rekapBulanIni,
    sisaCuti: sisaCuti,
    totalQuotaCuti: totalQuota,
    cutiSakitBulanIni: cutiSakitBulanIni,
    weeklyRecap: weeklyRecap,
    attendanceHistory: attendanceHistory,
    employees: employees,
    activeLoginCount: activeLoginCount,
    annualSalarySummary: annualSalarySummary
  };
}

function fetchDashboardDataFirestore_(session) {
  var now = new Date();
  var todayStr = Utilities.formatDate(now, 'Asia/Jakarta', 'dd/MM/yyyy');
  var thisMonthStr = Utilities.formatDate(now, 'Asia/Jakarta', 'MM/yyyy');

  var settings = RepoSettings.getAdmin();
  var todayAttendance = RepoAttendance.getByDateAndEmp(session.employeeId, todayStr);
  if (todayAttendance) {
    todayAttendance.id = todayAttendance.attendanceId || todayAttendance._id;
  }

  var myAttDocs = RepoAttendance.getRecentByEmp(session.employeeId, 50);
  var rekapBulanIni = 0;
  var attendanceHistory = [];

  for (var i = 0; i < myAttDocs.length; i++) {
    var r = myAttDocs[i];
    var attDate = r.date || '';
    if (attDate.indexOf(thisMonthStr) !== -1) {
      rekapBulanIni++;
    }
    attendanceHistory.push({
      id: r.attendanceId || r._id,
      employeeId: r.employeeId,
      fullName: r.fullName,
      date: attDate,
      timeIn: r.timeIn || '-',
      timeOut: r.timeOut || '-',
      photoUrl: r.photoDriveLink || '',
      locationUrl: r.locationMapsLink || '',
      status: r.status || 'Hadir'
    });
  }

  var totalQuota = parseInt(settings.Kuota_Cuti_Tahunan || '12', 10);
  var cutiDipakai = 0;
  var cutiSakitBulanIni = 0;

  var leaves = RepoLeave.getByEmp(session.employeeId);
  for (var l = 0; l < leaves.length; l++) {
    var lr = leaves[l];
    var lStatus = String(lr.status || '').toLowerCase();
    var lType = String(lr.type || '').toLowerCase();
    var lStart = lr.startDate || '';

    if (lStatus === 'disetujui' || lStatus === 'approved') {
      if (lType.indexOf('tahunan') !== -1) {
        cutiDipakai++;
      }
      if (lType.indexOf('sakit') !== -1 && lStart.indexOf(thisMonthStr) !== -1) {
        cutiSakitBulanIni++;
      }
    }
  }

  var sisaCuti = Math.max(0, totalQuota - cutiDipakai);
  var weeklyRecap = getWeeklyDaysRecapFirestore_(session.employeeId, myAttDocs);

  var employees = [];
  if (isAdminRole(session.role)) {
    var empDocs = RepoEmployees.getAll();
    employees = empDocs.map(function(e) {
      return {
        employeeId: e.employeeId || e._id,
        fullName: e.fullName,
        email: e.email,
        department: e.department,
        position: e.position,
        joinDate: e.joinDate,
        status: e.currentStatus || e.status
      };
    });
  }

  var appCfg = getAppConfig();
  var annualSalarySummary = calculateAnnualSalarySummary_(session.employeeId, null);

  return {
    success: true,
    logoUrl: appCfg.logoUrl,
    settings: settings,
    todayAttendance: todayAttendance,
    rekapBulanIni: rekapBulanIni,
    sisaCuti: sisaCuti,
    totalQuotaCuti: totalQuota,
    cutiSakitBulanIni: cutiSakitBulanIni,
    weeklyRecap: weeklyRecap,
    attendanceHistory: attendanceHistory,
    employees: employees,
    activeLoginCount: 1,
    annualSalarySummary: annualSalarySummary
  };
}

function calculateAnnualSalarySummary_(employeeId, ss) {
  var currentYear = new Date().getFullYear();
  var totalBruto = 0;
  var totalNetto = 0;
  var totalPotongan = 0;
  var slipCount = 0;
  var monthsFound = [];

  var targetEmpId = String(employeeId || '').trim();
  var cleanTargetEmp = targetEmpId.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();

  // A. Cek Hybrid Firestore (Jika aktif)
  if ((isFirestoreActive() || isDualWriteActive()) && typeof RepoSlips !== 'undefined') {
    try {
      var allSlips = RepoSlips.getAll();
      if (allSlips && allSlips.length > 0) {
        allSlips.forEach(function(rawS) {
          var s = normalizeFirestoreSlipDoc(rawS);
          if (!s) return;
          var sNip = String(s.nip || '').trim();
          var cleanSNip = sNip.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();

          var isMatch = (sNip === targetEmpId) || 
                        (cleanSNip && cleanTargetEmp && (cleanSNip.indexOf(cleanTargetEmp) !== -1 || cleanTargetEmp.indexOf(cleanSNip) !== -1));
          if (!isMatch) return;

          var bln = String(s.bulanTahun || s.bulan || s.periode || '');
          if (!bln || bln.indexOf(String(currentYear)) !== -1 || bln.indexOf(String(currentYear - 1)) !== -1) {
            totalBruto += Number(s.totalIncome || s.jPendapatan || 0);
            totalNetto += Number(s.bisyarohBersih || s.netSalary || 0);
            totalPotongan += Number(s.totalDeduction || s.jPotongan || 0);
            slipCount++;
            if (bln) monthsFound.push(bln);
          }
        });

        if (slipCount > 0) {
          return {
            year: currentYear,
            totalBruto: totalBruto,
            totalNetto: totalNetto,
            totalPotongan: totalPotongan,
            count: slipCount,
            months: monthsFound
          };
        }
      }
    } catch (eFs) {
      Logger.log('Firestore annual slip calc fallback: ' + eFs.toString());
    }
  }

  // B. Fallback Google Sheets Data_slip
  try {
    if (!ss) ss = getSpreadsheet();
    var sheetSlip = ss.getSheetByName('Data_slip');
    if (!sheetSlip || sheetSlip.getLastRow() <= 1) {
      return {
        year: currentYear,
        totalBruto: totalBruto,
        totalNetto: totalNetto,
        totalPotongan: totalPotongan,
        count: 0,
        months: []
      };
    }

    var vals = sheetSlip.getDataRange().getDisplayValues();
    var headers = vals[0];
    var colNip = -1, colBln = -1, colBruto = -1, colNetto = -1, colPot = -1;

    for (var h = 0; h < headers.length; h++) {
      var cleanH = String(headers[h] || '').toLowerCase().replace(/[^a-z0-9]/g, '');
      if (cleanH === 'nip') colNip = h;
      else if (cleanH === 'bulantahun' || cleanH === 'bulan' || cleanH === 'periode') colBln = h;
      else if (cleanH === 'jpendapatan' || cleanH === 'totalincome') colBruto = h;
      else if (cleanH === 'bisyarohbersih' || cleanH === 'netsalary') colNetto = h;
      else if (cleanH === 'jpotongan' || cleanH === 'totaldeduction') colPot = h;
    }

    for (var r = 1; r < vals.length; r++) {
      var row = vals[r];
      var rowNip = colNip !== -1 ? String(row[colNip] || '').trim() : '';
      var cleanRowNip = rowNip.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();

      var isMatch = (rowNip === targetEmpId) ||
                    (cleanRowNip && cleanTargetEmp && (cleanRowNip.indexOf(cleanTargetEmp) !== -1 || cleanTargetEmp.indexOf(cleanRowNip) !== -1));
      if (!isMatch) continue;

      var bln = colBln !== -1 ? String(row[colBln] || '').trim() : '';
      if (!bln || bln.indexOf(String(currentYear)) !== -1 || bln.indexOf(String(currentYear - 1)) !== -1) {
        var b = (colBruto !== -1) ? parseMoney(row[colBruto]) : 0;
        var n = (colNetto !== -1) ? parseMoney(row[colNetto]) : 0;
        var p = (colPot !== -1) ? parseMoney(row[colPot]) : 0;

        totalBruto += b;
        totalNetto += n;
        totalPotongan += p;
        slipCount++;
        if (bln) monthsFound.push(bln);
      }
    }
  } catch (eSheet) {
    Logger.log('Sheet annual slip calc error: ' + eSheet.toString());
  }

  return {
    year: currentYear,
    totalBruto: totalBruto,
    totalNetto: totalNetto,
    totalPotongan: totalPotongan,
    count: slipCount,
    months: monthsFound
  };
}

function getWeeklyDaysRecapFirestore_(employeeId, attDocs) {
  var now = new Date();
  var currentDayOfWeek = now.getDay();
  var diffToMonday = currentDayOfWeek === 0 ? -6 : 1 - currentDayOfWeek;

  var monday = new Date(now);
  monday.setDate(now.getDate() + diffToMonday);

  var dayNames = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"];
  var recap = [];

  var attMap = {};
  if (attDocs) {
    for (var i = 0; i < attDocs.length; i++) {
      var d = attDocs[i];
      attMap[d.date] = {
        timeIn: d.timeIn || '-',
        timeOut: d.timeOut || '-',
        status: d.status || 'Hadir'
      };
    }
  }

  for (var d = 0; d < 7; d++) {
    var dayDate = new Date(monday);
    dayDate.setDate(monday.getDate() + d);

    var dStr = Utilities.formatDate(dayDate, 'Asia/Jakarta', 'dd/MM/yyyy');
    var isToday = (dStr === Utilities.formatDate(now, 'Asia/Jakarta', 'dd/MM/yyyy'));
    var isFuture = dayDate > now && !isToday;
    var isWeekend = (d === 5 || d === 6);

    var record = attMap[dStr];
    var timeIn = record ? record.timeIn : '-';
    var timeOut = record ? record.timeOut : '-';
    var status = 'Belum Absen';

    if (record) {
      status = record.status;
    } else if (isWeekend) {
      status = 'Libur Akhir Pekan';
    } else if (isFuture) {
      status = 'Mendatang';
    }

    recap.push({
      dayName: dayNames[d],
      dateStr: dStr,
      isToday: isToday,
      isFuture: isFuture,
      timeIn: timeIn,
      timeOut: timeOut,
      status: status
    });
  }

  return recap;
}

function getDashboardData(token) {
  try {
    var session = validateSession(token);
    if (!session) {
      return { success: false, sessionExpired: true, message: 'Sesi telah berakhir. Silakan login kembali.' };
    }
    var ss = getSpreadsheet();
    return fetchDashboardDataInternal(session, ss);
  } catch (err) {
    return { success: false, message: 'Error Memuat Dashboard: ' + err.toString() };
  }
}

function getWeeklyDaysRecap(employeeId, sheetAtt) {
  var now = new Date();
  var currentDayOfWeek = now.getDay();
  var diffToMonday = currentDayOfWeek === 0 ? -6 : 1 - currentDayOfWeek;

  var monday = new Date(now);
  monday.setDate(now.getDate() + diffToMonday);

  var dayNames = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"];
  var recap = [];

  var attMap = {};
  if (sheetAtt) {
    var vals = sheetAtt.getDataRange().getDisplayValues();
    for (var i = 1; i < vals.length; i++) {
      if (vals[i][1] === employeeId) {
        attMap[vals[i][3]] = {
          timeIn: vals[i][4] || '-',
          timeOut: vals[i][5] || '-',
          status: vals[i][8] || 'Hadir'
        };
      }
    }
  }

  for (var d = 0; d < 7; d++) {
    var dayDate = new Date(monday);
    dayDate.setDate(monday.getDate() + d);

    var dStr = Utilities.formatDate(dayDate, 'Asia/Jakarta', 'dd/MM/yyyy');
    var isToday = (dStr === Utilities.formatDate(now, 'Asia/Jakarta', 'dd/MM/yyyy'));
    var isFuture = dayDate > now && !isToday;
    var isWeekend = (d === 5 || d === 6);

    var record = attMap[dStr];
    var timeIn = record ? record.timeIn : '-';
    var timeOut = record ? record.timeOut : '-';
    var status = 'Belum Absen';

    if (record) {
      status = record.status;
    } else if (isWeekend) {
      status = 'Libur Akhir Pekan';
    } else if (isFuture) {
      status = 'Mendatang';
    }

    recap.push({
      dayName: dayNames[d],
      dateStr: dStr,
      isToday: isToday,
      isFuture: isFuture,
      timeIn: timeIn,
      timeOut: timeOut,
      status: status
    });
  }

  return recap;
}

/* ==========================================================================
   PRESENSI (CHECK-IN & CHECK-OUT) DENGAN GOOGLE DRIVE STORAGE
   ========================================================================== */

function savePhotoToDrive(photoBase64, employeeId, type, dateStr) {
  if (!photoBase64 || photoBase64.indexOf('data:image') === -1) return '';
  try {
    var folder = getOrCreateDriveFolder("HRIS_Attendance_Photos");
    var base64Data = photoBase64.split(',')[1];
    var decoded = Utilities.base64Decode(base64Data);
    var cleanDate = (dateStr || Utilities.formatDate(new Date(), 'Asia/Jakarta', 'dd-MM-yyyy')).replace(/\//g, '-');
    var timeStamp = Utilities.formatDate(new Date(), 'Asia/Jakarta', 'HHmmss');
    var fileName = 'Selfie_' + (employeeId || 'User') + '_' + cleanDate + '_' + timeStamp + '_' + (type || 'IN') + '.jpg';
    var blob = Utilities.newBlob(decoded, 'image/jpeg', fileName);
    var file = folder.createFile(blob);
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    return 'https://drive.google.com/file/d/' + file.getId() + '/view';
  } catch (e) {
    Logger.log("Error savePhotoToDrive: " + e.toString());
    return '';
  }
}

function checkInAttendance(token, payload) {
  try {
    var session = validateSession(token);
    if (!session) return { success: false, sessionExpired: true, message: 'Sesi telah berakhir. Silakan login kembali.' };

    var now = new Date();
    var dateStr = Utilities.formatDate(now, 'Asia/Jakarta', 'dd/MM/yyyy');
    var timeInStr = Utilities.formatDate(now, 'Asia/Jakarta', 'HH:mm:ss');
    var attId = 'ATT-' + Utilities.formatDate(now, 'Asia/Jakarta', 'yyyyMMdd-HHmmss') + '-' + Math.floor(Math.random() * 900 + 100);

    // ── HYBRID DRIVER: FIRESTORE (FAST PATH) ──
    if (isFirestoreActive() && typeof RepoAttendance !== 'undefined') {
      var existing = RepoAttendance.getByDateAndEmp(session.employeeId, dateStr);
      if (existing) {
        return { success: false, message: 'Anda sudah melakukan Clock In (Presensi Masuk) hari ini!' };
      }

      var lat = (payload && payload.lat) ? payload.lat : -6.355000;
      var lng = (payload && payload.lng) ? payload.lng : 106.234000;
      var photoBase64 = (payload && payload.photoBase64) ? payload.photoBase64 : '';

      var photoUrl = savePhotoToDrive(photoBase64, session.employeeId, 'IN', dateStr);
      var mapsLink = (lat && lng) ? 'https://www.google.com/maps?q=' + lat + ',' + lng : '';
      var status = 'Hadir Tepat Waktu';

      var settings = RepoSettings.getAdmin();
      var targetJam = settings.Jam_Masuk || '07:00';
      if (timeInStr.substring(0, 5) > targetJam) {
        status = 'Terlambat';
      }

      var attDoc = {
        attendanceId: attId,
        employeeId: session.employeeId,
        fullName: session.fullName,
        date: dateStr,
        timeIn: timeInStr,
        timeOut: '-',
        photoDriveLink: photoUrl,
        locationMapsLink: mapsLink,
        status: status
      };

      RepoAttendance.save(attDoc);

      // Sinkron cadangan ke Sheets bila ada
      try {
        var ss = getSpreadsheet();
        var sheetAtt = ss.getSheetByName('Attendance');
        if (sheetAtt) {
          sheetAtt.appendRow([attId, session.employeeId, session.fullName, dateStr, timeInStr, '-', photoUrl, mapsLink, status]);
        }
      } catch (eBk) { }

      return {
        success: true,
        message: 'Alhamdulillah, Clock In (Presensi Masuk) berhasil dicatat ke Firebase!',
        attendanceId: attId,
        photoUrl: photoUrl
      };
    }

    var ss = getSpreadsheet();
    var sheetAtt = ss.getSheetByName('Attendance');
    if (!sheetAtt) {
      setupDatabase();
      sheetAtt = ss.getSheetByName('Attendance');
    }

    // Cek apakah sudah absen masuk hari ini
    var vals = sheetAtt.getDataRange().getDisplayValues();
    for (var i = 1; i < vals.length; i++) {
      if (vals[i][1] === session.employeeId && vals[i][3] === dateStr) {
        return { success: false, message: 'Anda sudah melakukan Clock In (Presensi Masuk) hari ini!' };
      }
    }

    var lat = (payload && payload.lat) ? payload.lat : -6.355000;
    var lng = (payload && payload.lng) ? payload.lng : 106.234000;
    var photoBase64 = (payload && payload.photoBase64) ? payload.photoBase64 : '';

    var photoUrl = savePhotoToDrive(photoBase64, session.employeeId, 'IN', dateStr);
    var mapsLink = (lat && lng) ? 'https://www.google.com/maps?q=' + lat + ',' + lng : '';
    var status = 'Hadir Tepat Waktu';

    var sheetSet = ss.getSheetByName('Settings');
    if (sheetSet) {
      var sVals = sheetSet.getDataRange().getDisplayValues();
      for (var s = 1; s < sVals.length; s++) {
        if (sVals[s][0] === 'Jam_Masuk') {
          var targetJam = sVals[s][1] || '07:00';
          if (timeInStr.substring(0, 5) > targetJam) {
            status = 'Terlambat';
          }
          break;
        }
      }
    }

    sheetAtt.appendRow([
      attId,
      session.employeeId,
      session.fullName,
      dateStr,
      timeInStr,
      '-',
      photoUrl,
      mapsLink,
      status
    ]);

    if (isDualWriteActive() && typeof RepoAttendance !== 'undefined') {
      try {
        RepoAttendance.save({
          attendanceId: attId,
          employeeId: session.employeeId,
          fullName: session.fullName,
          date: dateStr,
          timeIn: timeInStr,
          timeOut: '-',
          photoDriveLink: photoUrl,
          locationMapsLink: mapsLink,
          status: status
        });
      } catch (eDW) {
        Logger.log('Dual-write Attendance error: ' + eDW.toString());
      }
    }

    return {
      success: true,
      message: 'Alhamdulillah, Clock In (Presensi Masuk) berhasil dicatat!',
      attendanceId: attId,
      photoUrl: photoUrl
    };
  } catch (err) {
    return { success: false, message: 'Gagal mencatat Clock In: ' + err.toString() };
  }
}

function checkOutAttendance(token, payloadOrAttId) {
  try {
    var session = validateSession(token);
    if (!session) return { success: false, sessionExpired: true, message: 'Sesi telah berakhir. Silakan login kembali.' };

    var attId = '';
    var photoBase64 = '';
    var lat = null;
    var lng = null;

    if (typeof payloadOrAttId === 'object' && payloadOrAttId !== null) {
      attId = payloadOrAttId.attId || '';
      photoBase64 = payloadOrAttId.photoBase64 || '';
      lat = payloadOrAttId.lat;
      lng = payloadOrAttId.lng;
    } else {
      attId = String(payloadOrAttId || '');
    }

    var now = new Date();
    var dateStr = Utilities.formatDate(now, 'Asia/Jakarta', 'dd/MM/yyyy');
    var timeOutStr = Utilities.formatDate(now, 'Asia/Jakarta', 'HH:mm:ss');

    // ── HYBRID DRIVER: FIRESTORE (FAST PATH) ──
    if (isFirestoreActive() && typeof RepoAttendance !== 'undefined') {
      var attRecord = (attId ? RepoAttendance.getById(attId) : null) || RepoAttendance.getByDateAndEmp(session.employeeId, dateStr);
      if (!attRecord) {
        return { success: false, message: 'Data presensi masuk untuk hari ini belum ditemukan! Silakan lakukan Clock In terlebih dahulu.' };
      }

      var photoOutUrl = photoBase64 ? savePhotoToDrive(photoBase64, session.employeeId, 'OUT', dateStr) : '';
      attRecord.timeOut = timeOutStr;
      if (photoOutUrl) {
        attRecord.photoDriveLinkOut = photoOutUrl;
      }
      RepoAttendance.save(attRecord);

      // Sinkron cadangan ke Sheets
      try {
        var ss = getSpreadsheet();
        var sheetAtt = ss.getSheetByName('Attendance');
        if (sheetAtt) {
          var vals = sheetAtt.getDataRange().getDisplayValues();
          for (var i = vals.length - 1; i >= 1; i--) {
            if ((attId && vals[i][0] === attId) || (vals[i][1] === session.employeeId && vals[i][3] === dateStr)) {
              sheetAtt.getRange(i + 1, 6).setValue(timeOutStr);
              if (photoOutUrl) {
                var prevP = sheetAtt.getRange(i + 1, 7).getValue();
                sheetAtt.getRange(i + 1, 7).setValue(prevP ? (prevP + '\n[OUT]: ' + photoOutUrl) : photoOutUrl);
              }
              break;
            }
          }
        }
      } catch (eBk) { }

      return {
        success: true,
        message: 'Presensi Pulang (Clock Out) berhasil dicatat ke Firebase pada pukul ' + timeOutStr + ' WIB!'
      };
    }

    var ss = getSpreadsheet();
    var sheetAtt = ss.getSheetByName('Attendance');
    if (!sheetAtt) return { success: false, message: 'Tabel presensi tidak ditemukan.' };

    var vals = sheetAtt.getDataRange().getDisplayValues();
    var targetRow = -1;
    for (var i = vals.length - 1; i >= 1; i--) {
      var rAttId = vals[i][0];
      var rEmpId = vals[i][1];
      var rDate = vals[i][3];
      if (attId && rAttId === attId) {
        targetRow = i + 1;
        break;
      } else if (rEmpId === session.employeeId && rDate === dateStr) {
        targetRow = i + 1;
        break;
      }
    }

    if (targetRow === -1) {
      return { success: false, message: 'Data presensi masuk untuk hari ini belum ditemukan! Silakan lakukan Clock In terlebih dahulu.' };
    }

    // 1. Catat Jam Pulang di kolom 6 (F - Time_Out)
    sheetAtt.getRange(targetRow, 6).setValue(timeOutStr);

    // 2. Simpan foto selfie pulang jika ada dan update Photo_Drive_Link di kolom 7 (G)
    var photoOutUrl = '';
    if (photoBase64) {
      photoOutUrl = savePhotoToDrive(photoBase64, session.employeeId, 'OUT', dateStr);
      if (photoOutUrl) {
        var existingPhoto = sheetAtt.getRange(targetRow, 7).getValue();
        if (!existingPhoto || existingPhoto === '-') {
          sheetAtt.getRange(targetRow, 7).setValue(photoOutUrl);
        } else {
          sheetAtt.getRange(targetRow, 7).setValue(existingPhoto + ' \n[OUT]: ' + photoOutUrl);
        }
      }
    }

    if (isDualWriteActive() && typeof RepoAttendance !== 'undefined') {
      try {
        var attRecord = RepoAttendance.getByDateAndEmp(session.employeeId, dateStr);
        if (attRecord) {
          attRecord.timeOut = timeOutStr;
          if (photoOutUrl) attRecord.photoDriveLinkOut = photoOutUrl;
          RepoAttendance.save(attRecord);
        }
      } catch (eDW) { }
    }

    return {
      success: true,
      message: 'Presensi Pulang (Clock Out) berhasil dicatat pada pukul ' + timeOutStr + ' WIB!'
    };
  } catch (err) {
    return { success: false, message: 'Gagal mencatat Clock Out: ' + err.toString() };
  }
}

function deleteAttendance(token, attId) {
  try {
    var session = validateSession(token);
    if (!session || !isAdminRole(session.role)) {
      return { success: false, message: 'Akses Ditolak: Hanya Admin yang dapat menghapus data presensi.' };
    }

    var ss = getSpreadsheet();
    var sheet = ss.getSheetByName('Attendance');
    if (!sheet) return { success: false, message: 'Sheet presensi tidak ditemukan.' };

    var vals = sheet.getDataRange().getDisplayValues();
    for (var i = 1; i < vals.length; i++) {
      if (vals[i][0] === attId) {
        sheet.deleteRow(i + 1);
        return { success: true, message: 'Data presensi berhasil dihapus!' };
      }
    }

    return { success: false, message: 'Data presensi tidak ditemukan.' };
  } catch (err) {
    return { success: false, message: err.toString() };
  }
}

/* ==========================================================================
   PENGAJUAN CUTI & IZIN (DENGAN DELETE ENDPOINT CEPAT)
   ========================================================================== */

function submitLeaveRequest(token, payload) {
  try {
    var session = validateSession(token);
    if (!session) return { success: false, sessionExpired: true, message: 'Sesi telah berakhir.' };

    var now = new Date();
    var reqId = 'LV-' + Utilities.formatDate(now, 'Asia/Jakarta', 'yyyyMMdd-HHmmss');
    var leaveDoc = {
      id: reqId,
      requestId: reqId,
      employeeId: session.employeeId,
      fullName: session.fullName,
      type: payload.type || 'Cuti Tahunan',
      startDate: payload.startDate || '',
      endDate: payload.endDate || '',
      reason: payload.reason || '-',
      status: 'Menunggu',
      approvedBy: '-',
      processedDate: '-'
    };

    // ── HYBRID DRIVER: FIRESTORE (FAST PATH) ──
    if (isFirestoreActive() && typeof RepoLeave !== 'undefined') {
      RepoLeave.save(leaveDoc);
      try {
        var ss = getSpreadsheet();
        var sheet = ss.getSheetByName('Leave_Requests');
        if (sheet) {
          sheet.appendRow([reqId, session.employeeId, session.fullName, leaveDoc.type, leaveDoc.startDate, leaveDoc.endDate, leaveDoc.reason, 'Menunggu', '-', '-']);
        }
      } catch (eBk) { }

      return {
        success: true,
        message: 'Pengajuan cuti/izin berhasil dikirim ke Firebase!',
        requestId: reqId
      };
    }

    var ss = getSpreadsheet();
    var sheet = ss.getSheetByName('Leave_Requests');
    if (!sheet) {
      setupDatabase();
      sheet = ss.getSheetByName('Leave_Requests');
    }

    sheet.appendRow([
      reqId,
      session.employeeId,
      session.fullName,
      leaveDoc.type,
      leaveDoc.startDate,
      leaveDoc.endDate,
      leaveDoc.reason,
      'Menunggu',
      '-',
      '-'
    ]);

    if (isDualWriteActive() && typeof RepoLeave !== 'undefined') {
      try {
        RepoLeave.save(leaveDoc);
      } catch (eDW) { }
    }

    return {
      success: true,
      message: 'Pengajuan cuti/izin berhasil dikirim!',
      requestId: reqId
    };
  } catch (err) {
    return { success: false, message: 'Gagal mengirim pengajuan: ' + err.toString() };
  }
}

function getLeaveRequests(token) {
  try {
    var session = validateSession(token);
    if (!session) return { success: false, sessionExpired: true, requests: [] };

    // ── HYBRID DRIVER: FIRESTORE (FAST PATH) ──
    if (isFirestoreActive() && typeof RepoLeave !== 'undefined') {
      var leaves = isAdminRole(session.role) ? RepoLeave.getAll() : RepoLeave.getByEmp(session.employeeId);
      return { success: true, requests: leaves };
    }

    var ss = getSpreadsheet();
    var sheet = ss.getSheetByName('Leave_Requests');
    if (!sheet) return { success: true, requests: [] };

    var vals = sheet.getDataRange().getDisplayValues();
    var list = [];

    for (var i = vals.length - 1; i >= 1; i--) {
      var r = vals[i];
      var empId = r[1];

      if (isAdminRole(session.role) || empId === session.employeeId) {
        list.push({
          id: r[0],
          requestId: r[0],
          employeeId: empId,
          fullName: r[2],
          type: r[3],
          startDate: r[4],
          endDate: r[5],
          reason: r[6],
          status: r[7] || 'Menunggu',
          approvedBy: r[8] || '-',
          processedDate: r[9] || '-'
        });
      }
    }

    return { success: true, requests: list };
  } catch (err) {
    return { success: false, requests: [], message: err.toString() };
  }
}

function approveRejectLeave(token, reqId, status) {
  try {
    var session = validateSession(token);
    if (!session || !isAdminRole(session.role)) {
      return { success: false, message: 'Akses Ditolak: Hanya Admin yang dapat memproses pengajuan.' };
    }

    var now = new Date();
    var dateStr = Utilities.formatDate(now, 'Asia/Jakarta', 'dd/MM/yyyy HH:mm');

    // ── HYBRID DRIVER: FIRESTORE (FAST PATH) ──
    if (isFirestoreActive() && typeof RepoLeave !== 'undefined') {
      RepoLeave.updateStatus(reqId, status, session.fullName, dateStr);
      try {
        var ss = getSpreadsheet();
        var sheet = ss.getSheetByName('Leave_Requests');
        if (sheet) {
          var vals = sheet.getDataRange().getDisplayValues();
          for (var i = 1; i < vals.length; i++) {
            if (vals[i][0] === reqId) {
              sheet.getRange(i + 1, 8).setValue(status);
              sheet.getRange(i + 1, 9).setValue(session.fullName);
              sheet.getRange(i + 1, 10).setValue(dateStr);
              break;
            }
          }
        }
      } catch (eBk) { }
      return { success: true, message: 'Pengajuan berhasil di-' + status.toLowerCase() + ' di Firebase!' };
    }

    var ss = getSpreadsheet();
    var sheet = ss.getSheetByName('Leave_Requests');
    if (!sheet) return { success: false, message: 'Sheet tidak ditemukan.' };

    var vals = sheet.getDataRange().getDisplayValues();

    for (var i = 1; i < vals.length; i++) {
      if (vals[i][0] === reqId) {
        sheet.getRange(i + 1, 8).setValue(status);
        sheet.getRange(i + 1, 9).setValue(session.fullName);
        sheet.getRange(i + 1, 10).setValue(dateStr);

        if (isDualWriteActive() && typeof RepoLeave !== 'undefined') {
          try {
            RepoLeave.updateStatus(reqId, status, session.fullName, dateStr);
          } catch (eDW) { }
        }

        return { success: true, message: 'Pengajuan berhasil di-' + status.toLowerCase() + '!' };
      }
    }

    return { success: false, message: 'Data pengajuan tidak ditemukan.' };
  } catch (err) {
    return { success: false, message: err.toString() };
  }
}

function deleteLeaveRequest(token, reqId) {
  try {
    var session = validateSession(token);
    if (!session) return { success: false, sessionExpired: true, message: 'Sesi telah berakhir.' };

    // ── HYBRID DRIVER: FIRESTORE (FAST PATH) ──
    if (isFirestoreActive() && typeof RepoLeave !== 'undefined') {
      RepoLeave.delete(reqId);
      try {
        var ss = getSpreadsheet();
        var sheet = ss.getSheetByName('Leave_Requests');
        if (sheet) {
          var vals = sheet.getDataRange().getDisplayValues();
          for (var i = 1; i < vals.length; i++) {
            if (vals[i][0] === reqId) {
              sheet.deleteRow(i + 1);
              break;
            }
          }
        }
      } catch (eBk) { }
      return { success: true, message: 'Pengajuan cuti/izin berhasil dibatalkan/dihapus dari Firebase!' };
    }

    var ss = getSpreadsheet();
    var sheet = ss.getSheetByName('Leave_Requests');
    if (!sheet) return { success: false, message: 'Sheet tidak ditemukan.' };

    var vals = sheet.getDataRange().getDisplayValues();
    for (var i = 1; i < vals.length; i++) {
      if (vals[i][0] === reqId) {
        // Hanya Admin atau pemilik pengajuan yang bisa menghapus
        if (!isAdminRole(session.role) && vals[i][1] !== session.employeeId) {
          return { success: false, message: 'Akses Ditolak: Anda hanya dapat membatalkan pengajuan milik sendiri.' };
        }
        sheet.deleteRow(i + 1);

        if (isDualWriteActive() && typeof RepoLeave !== 'undefined') {
          try {
            RepoLeave.delete(reqId);
          } catch (eDW) { }
        }

        return { success: true, message: 'Pengajuan cuti/izin berhasil dibatalkan/dihapus!' };
      }
    }

    return { success: false, message: 'Data pengajuan tidak ditemukan.' };
  } catch (err) {
    return { success: false, message: err.toString() };
  }
}

/* ==========================================================================
   SLIP GAJI (BISYAROH) - PERBAIKAN FILTER & AUTO-DATA SAMPEL
   ========================================================================== */

function isMonthMatch(sourceMonth, targetMonth) {
  if (!targetMonth || targetMonth === 'ALL') return true;
  if (!sourceMonth) return false;

  var s = String(sourceMonth).toLowerCase().trim();
  var t = String(targetMonth).toLowerCase().trim();

  // 1. Cocok persis
  if (s === t) return true;

  // 2. Substring langsung (contoh: "sep" dalam "sep-2026" atau "september 2026")
  if (s.indexOf(t) !== -1 || t.indexOf(s) !== -1) return true;

  // 3. Normalisasi nama bulan Indonesia & Inggris ke digit 01-12
  var monthMap = {
    'jan': '01', 'januari': '01', 'january': '01',
    'feb': '02', 'februari': '02', 'february': '02',
    'mar': '03', 'maret': '03', 'march': '03',
    'apr': '04', 'april': '04',
    'mei': '05', 'may': '05',
    'jun': '06', 'juni': '06', 'june': '06',
    'jul': '07', 'juli': '07', 'july': '07',
    'agu': '08', 'ags': '08', 'agus': '08', 'agustus': '08', 'aug': '08', 'august': '08',
    'sep': '09', 'sept': '09', 'september': '09',
    'okt': '10', 'oct': '10', 'oktober': '10', 'october': '10',
    'nov': '11', 'nop': '11', 'november': '11',
    'des': '12', 'dec': '12', 'desember': '12', 'december': '12'
  };

  function parseMonthYear(str) {
    var clean = str.replace(/[^a-z0-9]/gi, ' ').toLowerCase();
    var tokens = clean.split(/\s+/).filter(Boolean);
    var monthNum = null;
    var yearNum = null;

    tokens.forEach(function(tok) {
      if (/^\d{4}$/.test(tok)) {
        yearNum = tok;
      } else if (monthMap[tok]) {
        monthNum = monthMap[tok];
      } else if (/^\d{1,2}$/.test(tok)) {
        var n = parseInt(tok, 10);
        if (n >= 1 && n <= 12 && !monthNum) {
          monthNum = (n < 10 ? '0' : '') + n;
        }
      }
    });

    return { month: monthNum, year: yearNum };
  }

  var sParsed = parseMonthYear(s);
  var tParsed = parseMonthYear(t);

  if (sParsed.month && tParsed.month) {
    if (sParsed.month !== tParsed.month) return false;
    // Jika filter menyertakan tahun tertentu, periksa tahunnya juga
    if (tParsed.year && sParsed.year) {
      return sParsed.year === tParsed.year;
    }
    return true;
  }

  return false;
}

function normalizeFirestoreSlipDoc(s) {
  if (!s) return null;
  var slipId = s.idSlip || s.slipId || s.id || s._id || '';
  var bln = s.bulanTahun || s.bulan || s.periode || '';
  var nip = s.nip || '';
  var nama = s.nama || '';
  var statusPegawai = s.statusPegawai || s.status || '-';
  var lembaga = s.lembaga || 'Yayasan Islam Qudwatul Ummah';

  if (Array.isArray(s.incomes) && s.incomes.length > 0 && Array.isArray(s.deductions)) {
    return s;
  }

  var incomes = [];
  var incDefs = [
    { label: 'Gaji Pokok', val: parseMoney(s.gajiPokok) },
    { label: 'T. Jabatan', val: parseMoney(s.tJabatan) },
    { label: 'T. Jenjang', val: parseMoney(s.tJenjang) },
    { label: 'T. Beras', val: parseMoney(s.tBeras) },
    { label: 'T. KJM', val: parseMoney(s.tKjm || s.tKJM) },
    { label: 'T. Keluarga', val: parseMoney(s.tKeluarga) },
    { label: 'T. Kesehatan', val: parseMoney(s.tKesehatan) },
    { label: 'T. Pensiun', val: parseMoney(s.tPensiun) },
    { label: 'T. Absensi Lembur', val: parseMoney(s.tAbsensiLembur || s.tLembur) },
    { label: 'T. Adm Bank', val: parseMoney(s.tAdmBank) }
  ];

  var calcTotInc = 0;
  incDefs.forEach(function(item) {
    if (item.val > 0) {
      calcTotInc += item.val;
      incomes.push({ label: item.label, amount: item.val, val: item.val, isMoney: true });
    }
  });

  var deductions = [];
  var decDefs = [
    { label: 'Pot. PPh21', val: parseMoney(s.potPph21) },
    { label: 'Pot. Terlambat', val: parseMoney(s.potTerlambat) },
    { label: 'Pot. Wakaf Uang', val: parseMoney(s.potWakafUang) },
    { label: 'Pot. BSA', val: parseMoney(s.potBsa || s.potBSA) },
    { label: 'Pot. BPJS Kesehatan', val: parseMoney(s.potKesehatan) },
    { label: 'Pot. Pensiun', val: parseMoney(s.potPensiun || s.potPensiunPot) },
    { label: 'Pot. Pinjaman/QM', val: parseMoney(s.potPinjaman || s.potQMLembaga) },
    { label: 'Pot. DKB/Lain-Lain', val: parseMoney(s.potLainLain || s.potDKB) },
    { label: 'Pot. Koperasi', val: parseMoney(s.potKoperasi) },
    { label: 'Pot. Adm Bank', val: parseMoney(s.potAdmBank) }
  ];

  var calcTotDec = 0;
  decDefs.forEach(function(item) {
    if (item.val > 0) {
      calcTotDec += item.val;
      deductions.push({ label: item.label, amount: item.val, val: item.val, isMoney: true });
    }
  });

  if (s.ke && s.ke !== '-' && s.ke !== '0') {
    deductions.push({ label: 'KE', amount: s.ke, val: s.ke, isMoney: false });
  }

  var rawTotInc = parseMoney(s.jPendapatan || s.totalIncome);
  var finalTotInc = rawTotInc > 0 ? rawTotInc : calcTotInc;

  var rawTotDec = parseMoney(s.jPotongan || s.totalDeduction);
  var finalTotDec = rawTotDec > 0 ? rawTotDec : calcTotDec;

  var rawNet = parseMoney(s.bisyarohBersih || s.netSalary || s.statusKirim);
  var finalNet = rawNet > 0 ? rawNet : (finalTotInc - finalTotDec);

  var terbilangVal = s.terbilang || s.tanggalKirim || '';
  if (terbilangVal && terbilangVal.charAt(0) === '#') {
    terbilangVal = terbilangVal.replace(/#/g, '').trim();
  }

  return {
    id: slipId,
    slipId: slipId,
    idSlip: slipId,
    bulan: bln,
    bulanTahun: bln,
    periode: bln,
    nip: nip,
    nama: nama,
    statusPegawai: statusPegawai,
    lembaga: lembaga,
    incomes: incomes,
    totalIncome: finalTotInc,
    jPendapatan: finalTotInc,
    deductions: deductions,
    totalDeduction: finalTotDec,
    jPotongan: finalTotDec,
    bisyarohBersih: finalNet,
    netSalary: finalNet,
    terbilang: terbilangVal,
    ke: s.ke || '-'
  };
}

function getPaySlips(token, month, nip) {
  try {
    var session = validateSession(token);
    if (!session) return { success: false, sessionExpired: true, slips: [], availableMonths: [], availableEmployees: [] };

    // ── HYBRID DRIVER: FIRESTORE (FAST PATH) ──
    if ((isFirestoreActive() || isDualWriteActive()) && typeof RepoSlips !== 'undefined') {
      try {
        var allSlips = RepoSlips.getAll();
        if (allSlips && allSlips.length > 0) {
          var availableMonths = [];
          var availableEmployees = [];
          var monthsSet = {};
          var empSet = {};
          var slips = [];

          var filterMonth = (month && month !== 'ALL') ? String(month).trim() : null;
          var filterNip = (nip && nip !== 'ALL') ? String(nip).trim() : null;

          allSlips.forEach(function(rawS) {
            var s = normalizeFirestoreSlipDoc(rawS);
            if (!s) return;
            var bln = s.bulanTahun || s.bulan || s.periode || '';
            var empNip = s.nip || '';
            var empNama = s.nama || '';

            if (bln && !monthsSet[bln]) {
              monthsSet[bln] = true;
              availableMonths.push(bln);
            }
            if (empNip && !empSet[empNip]) {
              empSet[empNip] = true;
              availableEmployees.push({ nip: empNip, nama: empNama });
            }

            var canView = isAdminRole(session.role) || (empNip === session.employeeId);
            if (!canView) return;

            // Filter Bulan Menggunakan isMonthMatch yang toleran perbedaan format (contoh: "Sep" vs "Sep-2026")
            if (filterMonth && !isMonthMatch(bln, filterMonth)) return;
            if (filterNip && empNip !== filterNip) return;

            slips.push(s);
          });

          return {
            success: true,
            availableMonths: availableMonths,
            availableEmployees: availableEmployees,
            slips: slips
          };
        }
      } catch (errFs) {
        Logger.log('Firestore slips fallback ke Sheets: ' + errFs.toString());
      }
    }

    var ss = getSpreadsheet();
    var sheet = ss.getSheetByName('Data_slip');
    if (!sheet || sheet.getLastRow() <= 1) {
      setupDatabase();
      sheet = ss.getSheetByName('Data_slip');
    }

    var vals = sheet.getDataRange().getDisplayValues();
    if (vals.length <= 1) return { success: true, slips: [], availableMonths: [], availableEmployees: [] };

    var headers = vals[0];
    var availableMonths = [];
    var availableEmployees = [];
    var monthsSet = {};
    var empSet = {};
    var slips = [];

    // Normalisasi Peta Kolom Cerdas (Bebas sensitivitas spasi, underscore, kapitalisasi)
    var headerMap = {};
    for (var h = 0; h < headers.length; h++) {
      var rawH = String(headers[h] || '').trim();
      var cleanH = rawH.toLowerCase().replace(/[^a-z0-9]/g, '');
      headerMap[cleanH] = h;
    }

    function findCol(aliases, fallbackIdx) {
      for (var a = 0; a < aliases.length; a++) {
        var key = aliases[a].toLowerCase().replace(/[^a-z0-9]/g, '');
        if (headerMap[key] !== undefined) return headerMap[key];
      }
      return (fallbackIdx !== undefined && fallbackIdx < headers.length) ? fallbackIdx : -1;
    }

    var colId = findCol(['idslip', 'id', 'noslip', 'slipid'], 0);
    var colBulan = findCol(['bulantahun', 'bulan', 'periode', 'blnthn'], 1);
    var colNip = findCol(['nip', 'nik', 'employeeid', 'idpegawai'], 2);
    var colNama = findCol(['nama', 'namalengkap', 'fullname', 'pegawai'], 3);
    var colStatus = findCol(['statuspegawai', 'status', 'statuskerja'], 4);
    var colLembaga = findCol(['lembaga', 'unit', 'instansi', 'sekolah'], 5);
    var colTotIncome = findCol(['jpendapatan', 'jumlahpendapatan', 'totalpendapatan', 'totalincome'], 16);
    var colTotDeduction = findCol(['jpotongan', 'jumlahpotongan', 'totalpotongan', 'totaldeduction'], 27);
    var colNet = findCol(['bisyarohbersih', 'gajibersih', 'takehomepay', 'thp', 'netsalary', 'bisyaroh'], 28);
    var colTerbilang = findCol(['terbilang'], 29);
    var colKe = findCol(['ke', 'potke', 'angsuranke', 'cicilanke'], 26);

    // Identifikasi kolom pendapatan & potongan
    var incomeCols = [];
    var deductionCols = [];

    var startInc = (colLembaga >= 0) ? (colLembaga + 1) : 6;
    var endInc = (colTotIncome > startInc) ? (colTotIncome - 1) : 15;
    if (endInc >= headers.length) endInc = headers.length - 1;

    var startDec = (colTotIncome >= 0) ? (colTotIncome + 1) : 17;
    var endDec = (colTotDeduction > startDec) ? (colTotDeduction - 1) : 26;
    if (endDec >= headers.length) endDec = headers.length - 1;

    for (var c = startInc; c <= endInc; c++) {
      if (c === colTotIncome || c === colTotDeduction || c === colNet || c === colTerbilang) continue;
      incomeCols.push(c);
    }
    if (incomeCols.length === 0) {
      for (var c = 6; c <= Math.min(15, headers.length - 1); c++) incomeCols.push(c);
    }

    for (var c = startDec; c <= endDec; c++) {
      if (c === colTotIncome || c === colTotDeduction || c === colNet || c === colTerbilang) continue;
      deductionCols.push(c);
    }
    if (deductionCols.length === 0) {
      for (var c = 17; c <= Math.min(26, headers.length - 1); c++) deductionCols.push(c);
    }

    // Normalisasi Filter
    var filterMonth = (month && month !== 'ALL') ? String(month).trim() : null;
    var filterNip = (nip && nip !== 'ALL') ? String(nip).trim() : null;

    for (var i = 1; i < vals.length; i++) {
      var r = vals[i];
      var empNip = (colNip >= 0 && r[colNip]) ? String(r[colNip]).trim() : '';
      var empNama = (colNama >= 0 && r[colNama]) ? String(r[colNama]).trim() : '';
      var blnThn = (colBulan >= 0 && r[colBulan]) ? String(r[colBulan]).trim() : '';
      var rawSlipId = (colId >= 0 && r[colId]) ? String(r[colId]).trim() : '';
      var slipId = rawSlipId && rawSlipId !== '-' ? rawSlipId : ('SLIP-' + (blnThn ? blnThn.replace(/[^a-zA-Z0-9]/g, '') : '') + '-' + (i < 10 ? '00' + i : (i < 100 ? '0' + i : i)));
      var statusPegawai = (colStatus >= 0 && r[colStatus]) ? String(r[colStatus]).trim() : '-';
      var lembaga = (colLembaga >= 0 && r[colLembaga]) ? String(r[colLembaga]).trim() : 'Yayasan Islam Qudwatul Ummah';

      if (blnThn && !monthsSet[blnThn]) {
        monthsSet[blnThn] = true;
        availableMonths.push(blnThn);
      }
      if (empNip && !empSet[empNip]) {
        empSet[empNip] = true;
        availableEmployees.push({ nip: empNip, nama: empNama });
      }

      var canView = isAdminRole(session.role) || (empNip === session.employeeId);
      if (!canView) continue;

      if (filterMonth && !isMonthMatch(blnThn, filterMonth)) continue;
      if (filterNip && empNip !== filterNip) continue;

      var incomeItems = [];
      var calcTotalInc = 0;
      for (var idx = 0; idx < incomeCols.length; idx++) {
        var cIdx = incomeCols[idx];
        var rawIncCell = String(r[cIdx] || '').trim();
        if (!rawIncCell || rawIncCell === '-' || rawIncCell === '0') continue;

        var hName = String(headers[cIdx] || '').trim();
        var isMoney = !/^(keterangan|ket|ke|status)$/i.test(hName);

        if (isMoney) {
          var val = parseMoney(rawIncCell);
          if (val > 0) {
            calcTotalInc += val;
            incomeItems.push({
              label: formatHeaderLabel(headers[cIdx]),
              amount: val,
              val: val,
              isMoney: true
            });
          }
        } else {
          incomeItems.push({
            label: formatHeaderLabel(headers[cIdx]),
            amount: rawIncCell,
            val: rawIncCell,
            isMoney: false
          });
        }
      }

      var deductionItems = [];
      var calcTotalDec = 0;
      for (var idx = 0; idx < deductionCols.length; idx++) {
        var cIdx = deductionCols[idx];
        var rawCell = String(r[cIdx] || '').trim();
        if (!rawCell || rawCell === '-' || rawCell === '0') continue;

        var hName = String(headers[cIdx] || '').trim();
        var isMoney = !/^KE$/i.test(hName) && !/^(ke|potke|angsuranke|cicilanke|keterangan)$/i.test(hName);

        if (isMoney) {
          var val = parseMoney(rawCell);
          if (val > 0) {
            calcTotalDec += val;
            deductionItems.push({
              label: formatHeaderLabel(headers[cIdx]),
              amount: val,
              val: val,
              isMoney: true
            });
          }
        } else {
          // Kolom Non-Uang (seperti KE: 11/6, 17/4, 4/1, 8/1) disimpan teks asli secara utuh
          deductionItems.push({
            label: formatHeaderLabel(headers[cIdx]),
            amount: rawCell,
            val: rawCell,
            isMoney: false
          });
        }
      }

      var rawTotInc = (colTotIncome >= 0) ? parseMoney(r[colTotIncome]) : 0;
      var totalIncomeVal = rawTotInc > 0 ? rawTotInc : calcTotalInc;

      var rawTotDec = (colTotDeduction >= 0) ? parseMoney(r[colTotDeduction]) : 0;
      var totalDeductionVal = rawTotDec > 0 ? rawTotDec : calcTotalDec;

      var rawNet = (colNet >= 0) ? parseMoney(r[colNet]) : 0;
      var netSalaryVal = rawNet > 0 ? rawNet : (totalIncomeVal - totalDeductionVal);

      var terbilangVal = (colTerbilang >= 0 && r[colTerbilang]) ? String(r[colTerbilang]).trim() : '';

      slips.push({
        id: slipId,
        slipId: slipId,
        idSlip: slipId,
        bulan: blnThn,
        bulanTahun: blnThn,
        periode: blnThn,
        nip: empNip,
        nama: empNama,
        statusPegawai: statusPegawai,
        lembaga: lembaga,
        incomes: incomeItems,
        totalIncome: totalIncomeVal,
        jPendapatan: totalIncomeVal,
        deductions: deductionItems,
        totalDeduction: totalDeductionVal,
        jPotongan: totalDeductionVal,
        bisyarohBersih: netSalaryVal,
        netSalary: netSalaryVal,
        terbilang: terbilangVal,

        // Flat properties mapping untuk kompatibilitas penuh:
        gajiPokok: parseMoney(r[findCol(['gajipokok', 'gaji'], 6)]),
        tJabatan: parseMoney(r[findCol(['tjabatan', 'tunjanganjabatan'], 7)]),
        tJenjang: parseMoney(r[findCol(['tjenjang', 'tunjanganjenjang'], 8)]),
        tBeras: parseMoney(r[findCol(['tberas', 'tunjanganberas'], 9)]),
        tKJM: parseMoney(r[findCol(['tkjm', 'kjm'], 10)]),
        tKeluarga: parseMoney(r[findCol(['tkeluarga', 'tunjangankeluarga'], 11)]),
        tKesehatan: parseMoney(r[findCol(['tkesehatan', 'tunjangankesehatan'], 12)]),
        tPensiun: parseMoney(r[findCol(['tpensiun', 'tunjanganpensiun'], 13)]),
        tAbsensiLembur: parseMoney(r[findCol(['tabsensilembur', 'tlembur', 'lembur', 'kehadiran'], 14)]),
        tAdmBank: parseMoney(r[findCol(['tadmbank', 'admbank', 'biayaadm'], 15)]),

        potPph21: parseMoney(r[findCol(['potpph21', 'pph21', 'pajak'], 17)]),
        potTerlambat: parseMoney(r[findCol(['potterlambat', 'terlambat'], 18)]),
        potWakafUang: parseMoney(r[findCol(['potwakafuang', 'wakafuang', 'wakaf'], 19)]),
        potBSA: parseMoney(r[findCol(['potbsa', 'bsa'], 20)]),
        potKesehatan: parseMoney(r[findCol(['potkesehatan', 'bpjskesehatan'], 21)]),
        potPensiun: parseMoney(r[findCol(['potpensiunpot', 'potpensiun', 'bpjstk', 'dplk'], 22)]),
        potQMLembaga: parseMoney(r[findCol(['potqmlembaga', 'qmlembaga'], 23)]),
        potDKB: parseMoney(r[findCol(['potdkb', 'dkb'], 24)]),
        potKoperasi: parseMoney(r[findCol(['potkoperasi', 'koperasi'], 25)]),
        ke: (colKe >= 0 && r[colKe] !== undefined && r[colKe] !== null && String(r[colKe]).trim() !== '') ? String(r[colKe]).trim() : '-'
      });
    }

    return {
      success: true,
      availableMonths: availableMonths,
      availableEmployees: availableEmployees,
      slips: slips
    };
  } catch (err) {
    return { success: false, slips: [], message: err.toString() };
  }
}

function parseMoney(val) {
  if (val === null || val === undefined || val === '') return 0;
  if (typeof val === 'number') return Math.round(val);
  var str = String(val).trim().replace(/Rp|\s/gi, '');
  if (!str || str === '-') return 0;
  // Jika formatnya teks pecahan seperti "11/6" atau "17/4", bukan nominal uang
  if (str.indexOf('/') !== -1) return 0;
  if (str.indexOf(',') !== -1 && str.indexOf('.') !== -1) {
    str = str.replace(/\./g, '').replace(',', '.');
  } else if (str.indexOf(',') !== -1 && str.indexOf('.') === -1) {
    var parts = str.split(',');
    str = (parts[1] && parts[1].length <= 2) ? (parts[0] + '.' + parts[1]) : str.replace(/,/g, '');
  } else if (str.indexOf('.') !== -1) {
    var parts = str.split('.');
    if (parts.length > 2) str = str.replace(/\./g, '');
    else if (parts.length === 2 && parts[1].length === 3) str = parts[0] + parts[1];
  }
  var num = parseFloat(str);
  return isNaN(num) ? 0 : Math.round(num);
}

function formatHeaderLabel(header) {
  var h = String(header || '').trim();
  if (/^T_/i.test(h)) {
    h = 'T. ' + h.substring(2);
  } else if (/^Pot_/i.test(h)) {
    h = 'Pot. ' + h.substring(4);
  }
  h = h.replace(/_/g, ' ');
  return h;
}

/* ==========================================================================
   USER PROFILE & SETTINGS
   ========================================================================== */

function changeUserPassword(token, oldPassword, newPassword) {
  try {
    var session = validateSession(token);
    if (!session) return { success: false, sessionExpired: true, message: 'Sesi telah berakhir.' };

    // ── HYBRID DRIVER: FIRESTORE (FAST PATH) ──
    if (isFirestoreActive() && typeof RepoUsers !== 'undefined') {
      var uDoc = RepoUsers.getById(session.userId) || RepoUsers.getByUsernameOrNip(session.employeeId);
      if (!uDoc) return { success: false, message: 'Akun tidak ditemukan.' };
      if (String(uDoc.password).trim() !== String(oldPassword).trim()) {
        return { success: false, message: 'Password lama Anda tidak sesuai!' };
      }
      uDoc.password = String(newPassword).trim();
      RepoUsers.save(uDoc);

      try {
        var ss = getSpreadsheet();
        var sheet = ss.getSheetByName('Users');
        if (sheet) {
          var vals = sheet.getDataRange().getDisplayValues();
          for (var i = 1; i < vals.length; i++) {
            if (vals[i][0] === session.userId || vals[i][5] === session.employeeId) {
              sheet.getRange(i + 1, 3).setValue(String(newPassword).trim());
              break;
            }
          }
        }
      } catch (eBk) { }
      return { success: true, message: 'Alhamdulillah, password akun berhasil diperbarui di Firebase!' };
    }

    var ss = getSpreadsheet();
    var sheet = ss.getSheetByName('Users');
    if (!sheet) return { success: false, message: 'Sheet Users tidak ditemukan.' };

    var vals = sheet.getDataRange().getDisplayValues();
    for (var i = 1; i < vals.length; i++) {
      if (vals[i][0] === session.userId || vals[i][5] === session.employeeId) {
        if (vals[i][2] !== String(oldPassword).trim()) {
          return { success: false, message: 'Password lama Anda tidak sesuai!' };
        }
        sheet.getRange(i + 1, 3).setValue(String(newPassword).trim());

        if (isDualWriteActive() && typeof RepoUsers !== 'undefined') {
          try {
            var uDoc = RepoUsers.getById(session.userId) || RepoUsers.getByUsernameOrNip(session.employeeId);
            if (uDoc) {
              uDoc.password = String(newPassword).trim();
              RepoUsers.save(uDoc);
            }
          } catch (eDW) { }
        }

        return { success: true, message: 'Alhamdulillah, password akun berhasil diperbarui!' };
      }
    }

    return { success: false, message: 'Akun tidak ditemukan.' };
  } catch (err) {
    return { success: false, message: err.toString() };
  }
}

function saveAdminSettings(token, settingsObj) {
  try {
    var session = validateSession(token);
    if (!session || !isAdminRole(session.role)) {
      return { success: false, message: 'Akses ditolak.' };
    }

    // ── HYBRID DRIVER: FIRESTORE (FAST PATH) ──
    if (isFirestoreActive() && typeof RepoSettings !== 'undefined') {
      RepoSettings.saveAdmin(settingsObj);
      try {
        var ss = getSpreadsheet();
        var sheet = ss.getSheetByName('Settings');
        if (sheet) {
          var vals = sheet.getDataRange().getDisplayValues();
          var mapRow = {};
          for (var i = 1; i < vals.length; i++) mapRow[vals[i][0]] = i + 1;
          for (var key in settingsObj) {
            if (mapRow[key]) sheet.getRange(mapRow[key], 2).setValue(settingsObj[key]);
            else sheet.appendRow([key, settingsObj[key]]);
          }
        }
      } catch (eBk) { }
      return { success: true, message: 'Pengaturan Admin berhasil disimpan ke Firebase!' };
    }

    var ss = getSpreadsheet();
    var sheet = ss.getSheetByName('Settings');
    if (!sheet) {
      setupDatabase();
      sheet = ss.getSheetByName('Settings');
    }

    var vals = sheet.getDataRange().getDisplayValues();
    var mapRow = {};
    for (var i = 1; i < vals.length; i++) {
      mapRow[vals[i][0]] = i + 1;
    }

    for (var key in settingsObj) {
      if (mapRow[key]) {
        sheet.getRange(mapRow[key], 2).setValue(settingsObj[key]);
      } else {
        sheet.appendRow([key, settingsObj[key]]);
      }
    }

    if (isDualWriteActive() && typeof RepoSettings !== 'undefined') {
      try {
        RepoSettings.saveAdmin(settingsObj);
      } catch (eDW) { }
    }

    return { success: true, message: 'Pengaturan Admin berhasil disimpan!' };
  } catch (err) {
    return { success: false, message: err.toString() };
  }
}

function updateAdminSettings(token, payload) {
  return saveAdminSettings(token, payload);
}

/* ==========================================================================
   ADMIN ENDPOINTS: DATABASE DRIVER & HYBRID STACK CONTROL
   ========================================================================== */

function getDatabaseConfigStatus(token) {
  try {
    var session = validateSession(token);
    if (!session || !isAdminRole(session.role)) {
      return { success: false, message: 'Akses ditolak. Khusus Admin.' };
    }

    var currentDriver = getDbDriver();
    var testResult = null;
    try {
      testResult = testFirestoreConnection();
    } catch (eT) {
      testResult = { success: false, message: eT.toString() };
    }

    var quotaStats = null;
    try {
      quotaStats = getQuotaStatus();
    } catch (eQ) { }

    return {
      success: true,
      activeDriver: currentDriver,
      connectionTest: testResult,
      quota: quotaStats
    };
  } catch (err) {
    return { success: false, message: err.toString() };
  }
}

function updateDatabaseDriver(token, newDriver) {
  try {
    var session = validateSession(token);
    if (!session || !isAdminRole(session.role)) {
      return { success: false, message: 'Akses ditolak. Khusus Admin.' };
    }
    return setDatabaseDriver(newDriver);
  } catch (err) {
    return { success: false, message: err.toString() };
  }
}

function triggerMigrationFromAdmin(token) {
  try {
    var session = validateSession(token);
    if (!session || !isAdminRole(session.role)) {
      return { success: false, message: 'Akses ditolak. Khusus Admin.' };
    }
    return runFullMigration();
  } catch (err) {
    return { success: false, message: err.toString() };
  }
}

/**
 * Mengambil seluruh data Spreadsheet murni (Users, Pegawai, Presensi, Cuti, Slip, Settings)
 * Fungsi ini HANYA memakai SpreadsheetApp internal (100% aman tanpa izin UrlFetchApp).
 * Data kemudian dapat disuntikkan langsung oleh Browser ke Firebase Cloud Firestore!
 */
function getAllSheetsDataForMigration(token) {
  try {
    var session = validateSession(token);
    if (!session || !isAdminRole(session.role)) {
      return { success: false, message: 'Akses ditolak. Khusus Admin.' };
    }

    var ss = getSpreadsheet();
    var data = {
      users: [],
      employees: [],
      attendance: [],
      leaveRequests: [],
      slips: [],
      settings: {}
    };

    // 1. Users
    var sUsers = ss.getSheetByName('Users');
    if (sUsers && sUsers.getLastRow() > 1) {
      var rows = sUsers.getDataRange().getDisplayValues();
      for (var i = 1; i < rows.length; i++) {
        var r = rows[i];
        var uId = String(r[0] || '').trim();
        if (!uId) continue;
        data.users.push({
          userId: uId,
          username: String(r[1] || '').trim(),
          password: String(r[2] || '').trim(),
          fullName: String(r[3] || '').trim(),
          role: String(r[4] || '').trim(),
          employeeId: String(r[5] || '').trim(),
          status: String(r[6] || 'Active').trim()
        });
      }
    }

    // 2. Employees
    var sEmp = ss.getSheetByName('Employees');
    if (sEmp && sEmp.getLastRow() > 1) {
      var rows = sEmp.getDataRange().getDisplayValues();
      for (var i = 1; i < rows.length; i++) {
        var r = rows[i];
        var empId = String(r[0] || '').trim();
        if (!empId) continue;
        data.employees.push({
          employeeId: empId,
          fullName: String(r[1] || '').trim(),
          email: String(r[2] || '').trim(),
          department: String(r[3] || '').trim(),
          position: String(r[4] || '').trim(),
          joinDate: String(r[5] || '').trim(),
          status: String(r[6] || 'Bekerja').trim()
        });
      }
    }

    // 3. Attendance
    var sAtt = ss.getSheetByName('Attendance');
    if (sAtt && sAtt.getLastRow() > 1) {
      var rows = sAtt.getDataRange().getDisplayValues();
      for (var i = 1; i < rows.length; i++) {
        var r = rows[i];
        var attId = String(r[0] || '').trim();
        if (!attId) continue;
        data.attendance.push({
          attendanceId: attId,
          employeeId: String(r[1] || '').trim(),
          fullName: String(r[2] || '').trim(),
          date: String(r[3] || '').trim(),
          timeIn: String(r[4] || '').trim(),
          timeOut: String(r[5] || '').trim(),
          photoDriveLink: String(r[6] || '').trim(),
          locationMapsLink: String(r[7] || '').trim(),
          status: String(r[8] || '').trim()
        });
      }
    }

    // 4. Leave_Requests
    var sLeave = ss.getSheetByName('Leave_Requests');
    if (sLeave && sLeave.getLastRow() > 1) {
      var rows = sLeave.getDataRange().getDisplayValues();
      for (var i = 1; i < rows.length; i++) {
        var r = rows[i];
        var reqId = String(r[0] || '').trim();
        if (!reqId) continue;
        data.leaveRequests.push({
          requestId: reqId,
          employeeId: String(r[1] || '').trim(),
          fullName: String(r[2] || '').trim(),
          type: String(r[3] || '').trim(),
          startDate: String(r[4] || '').trim(),
          endDate: String(r[5] || '').trim(),
          reason: String(r[6] || '').trim(),
          status: String(r[7] || '').trim(),
          approvedBy: String(r[8] || '').trim(),
          processedDate: String(r[9] || '').trim()
        });
      }
    }

    // 5. Data_slip
    var sSlip = ss.getSheetByName('Data_slip');
    if (sSlip && sSlip.getLastRow() > 1) {
      var rows = sSlip.getDataRange().getDisplayValues();
      for (var i = 1; i < rows.length; i++) {
        var r = rows[i];
        var sId = String(r[0] || '').trim();
        if (!sId) continue;
        data.slips.push({
          idSlip: sId,
          bulanTahun: String(r[1] || '').trim(),
          nip: String(r[2] || '').trim(),
          nama: String(r[3] || '').trim(),
          statusPegawai: String(r[4] || '').trim(),
          lembaga: String(r[5] || '').trim(),
          gajiPokok: String(r[6] || '0').trim(),
          tJabatan: String(r[7] || '0').trim(),
          tJenjang: String(r[8] || '0').trim(),
          tBeras: String(r[9] || '0').trim(),
          tKjm: String(r[10] || '0').trim(),
          tKeluarga: String(r[11] || '0').trim(),
          tKesehatan: String(r[12] || '0').trim(),
          tPensiun: String(r[13] || '0').trim(),
          tAbsensiLembur: String(r[14] || '0').trim(),
          tAdmBank: String(r[15] || '0').trim(),
          jPendapatan: String(r[16] || '0').trim(),
          potPph21: String(r[17] || '0').trim(),
          potTerlambat: String(r[18] || '0').trim(),
          potWakafUang: String(r[19] || '0').trim(),
          potBsa: String(r[20] || '0').trim(),
          potKesehatan: String(r[21] || '0').trim(),
          potPensiun: String(r[22] || '0').trim(),
          potPinjaman: String(r[23] || '0').trim(),
          potLainLain: String(r[24] || '0').trim(),
          potAdmBank: String(r[25] || '0').trim(),
          ke: String(r[26] || '-').trim(),
          jPotongan: String(r[27] || '0').trim(),
          bisyarohBersih: String(r[28] || '0').trim(),
          terbilang: String(r[29] || '').trim(),
          statusKirim: String(r[28] || '').trim(),
          tanggalKirim: String(r[29] || '').trim()
        });
      }
    }

    // 6. Settings
    var sSet = ss.getSheetByName('Settings');
    if (sSet && sSet.getLastRow() > 1) {
      var rows = sSet.getDataRange().getDisplayValues();
      for (var i = 1; i < rows.length; i++) {
        var k = String(rows[i][0] || '').trim();
        var v = String(rows[i][1] || '').trim();
        if (k) data.settings[k] = v;
      }
    }

    return {
      success: true,
      data: data
    };
  } catch (err) {
    return { success: false, message: err.toString() };
  }
}


/**
 * ==============================================================================
 * OTORISASI GOOGLE APPS SCRIPT (JALANKAN 1X DI APPS SCRIPT EDITOR)
 * ==============================================================================
 * Fungsi ini digunakan untuk memunculkan dialog persetujuan izin Google
 * (OAuth Scope: https://www.googleapis.com/auth/script.external_request)
 * yang diperlukan oleh UrlFetchApp untuk menghubungi Firebase.
 */
function authorizeExternalRequests() {
  var testUrl = 'https://firestore.googleapis.com/v1/projects/hris-yiqul/databases/(default)/documents?key=AIzaSyBLGfPf2RdDgWQ7LQ9kHECGmQA8ZEInHS4';
  try {
    var resp = UrlFetchApp.fetch(testUrl, { muteHttpExceptions: true });
    Logger.log('Status HTTP Response: ' + resp.getResponseCode());
    Logger.log('✅ IZIN BERHASIL DIBERIKAN! Sekarang Anda bisa Deploy New Version.');
    return 'Alhamdulillah, izin UrlFetchApp berhasil diaktifkan!';
  } catch (err) {
    Logger.log('Error: ' + err.toString());
    return err.toString();
  }
}

/**
 * Reset Driver Database ke SHEETS
 * Jalankan fungsi ini jika ingin memastikan HRIS menggunakan Google Spreadsheet
 */
function resetDbDriverToSheets() {
  try {
    PropertiesService.getScriptProperties().setProperty('DB_DRIVER', 'SHEETS');
    Logger.log('✅ Berhasil! DB_DRIVER telah di-reset ke SHEETS.');
    return 'Alhamdulillah, Driver Database telah di-reset ke SHEETS.';
  } catch (e) {
    Logger.log('Error: ' + e.toString());
    return e.toString();
  }
}
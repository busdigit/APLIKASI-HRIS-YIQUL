/**
 * ==============================================================================
 * MigrateToFirestore.gs - Bulk Migration, Connectivity Test & Verification
 * Toolset Migrasi Google Sheets ke Firebase Cloud Firestore (HRIS YIQUL)
 * ==============================================================================
 */

/**
 * 1. Uji Konektivitas ke Firebase Firestore
 * Jalankan fungsi ini dari Apps Script Editor untuk memastikan Service Account aktif.
 */
function testFirestoreConnection() {
  try {
    var pId = getFirestoreProjectId_();
    var apiKey = getFirestoreApiKey_();

    Logger.log('Menguji konektivitas ke Firebase Firestore (Project: ' + pId + ')...');

    // Ping write & read ke collection system/ping_test via REST API Key
    var testData = {
      ping: 'pong',
      timestamp: new Date().toISOString(),
      appName: 'HRIS YIQUL Hybrid Engine',
      projectId: pId,
      status: 'Connected'
    };

    firestoreSet('system', 'ping_test', testData);
    var readBack = firestoreGet('system', 'ping_test');

    if (readBack && readBack.ping === 'pong') {
      Logger.log('✅ Uji Koneksi Sukses! Firebase Cloud Firestore siap digunakan.');
      return {
        success: true,
        message: '✅ Alhamdulillah! Koneksi ke Firebase Cloud Firestore (' + pId + ') BERHASIL!',
        details: readBack
      };
    } else {
      return {
        success: false,
        message: 'Koneksi terhubung namun verifikasi data uji tidak cocok.'
      };
    }
  } catch (err) {
    var errMsg = err.toString();
    Logger.log('❌ Error testFirestoreConnection: ' + errMsg);
    if (errMsg.indexOf('UrlFetchApp.fetch') !== -1 || errMsg.indexOf('script.external_request') !== -1) {
      return {
        success: false,
        isAuthError: true,
        message: 'Google Apps Script membutuhkan otorisasi izin (1 kali saja): Buka Editor Apps Script > Pilih fungsi "authorizeExternalRequests" > Klik Run (▶) > Izinkan > lalu Deploy Versi Baru.'
      };
    }
    return {
      success: false,
      message: 'Gagal terhubung ke Firebase: ' + errMsg
    };
  }
}

/**
 * 2. Migrasi Seluruh Data dari Google Sheets ke Firestore
 * Memindahkan Users, Employees, Attendance, Leave_Requests, Data_slip, dan Settings.
 */
function runFullMigration() {
  var startTime = Date.now();
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var report = {
    users: 0,
    employees: 0,
    attendance: 0,
    leaveRequests: 0,
    slips: 0,
    settings: 0,
    errors: []
  };

  Logger.log('=== MEMULAI MIGRASI DATA DARI SPREADSHEET KE FIRESTORE ===');

  // A. Migrasi Users
  try {
    var sUsers = ss.getSheetByName('Users');
    if (sUsers && sUsers.getLastRow() > 1) {
      var rows = sUsers.getDataRange().getDisplayValues();
      for (var i = 1; i < rows.length; i++) {
        var r = rows[i];
        var uId = String(r[0] || '').trim();
        if (!uId) continue;
        var docData = {
          userId: uId,
          username: String(r[1] || '').trim(),
          password: String(r[2] || '').trim(),
          fullName: String(r[3] || '').trim(),
          role: String(r[4] || '').trim(),
          employeeId: String(r[5] || '').trim(),
          status: String(r[6] || 'Active').trim()
        };
        firestoreSet('users', uId, docData);
        report.users++;
      }
      Logger.log('Users migrated: ' + report.users);
    }
  } catch (e) {
    report.errors.push('Users error: ' + e.toString());
  }

  // B. Migrasi Employees
  try {
    var sEmp = ss.getSheetByName('Employees');
    if (sEmp && sEmp.getLastRow() > 1) {
      var rows = sEmp.getDataRange().getDisplayValues();
      for (var i = 1; i < rows.length; i++) {
        var r = rows[i];
        var empId = String(r[0] || '').trim();
        if (!empId) continue;
        var docData = {
          employeeId: empId,
          fullName: String(r[1] || '').trim(),
          email: String(r[2] || '').trim(),
          department: String(r[3] || '').trim(),
          position: String(r[4] || '').trim(),
          joinDate: String(r[5] || '').trim(),
          currentStatus: String(r[6] || 'Bekerja').trim()
        };
        firestoreSet('employees', empId, docData);
        report.employees++;
      }
      Logger.log('Employees migrated: ' + report.employees);
    }
  } catch (e) {
    report.errors.push('Employees error: ' + e.toString());
  }

  // C. Migrasi Attendance
  try {
    var sAtt = ss.getSheetByName('Attendance');
    if (sAtt && sAtt.getLastRow() > 1) {
      var rows = sAtt.getDataRange().getDisplayValues();
      for (var i = 1; i < rows.length; i++) {
        var r = rows[i];
        var attId = String(r[0] || '').trim();
        if (!attId) continue;
        var docData = {
          attendanceId: attId,
          employeeId: String(r[1] || '').trim(),
          fullName: String(r[2] || '').trim(),
          date: String(r[3] || '').trim(),
          timeIn: String(r[4] || '').trim(),
          timeOut: String(r[5] || '').trim(),
          photoDriveLink: String(r[6] || '').trim(),
          locationMapsLink: String(r[7] || '').trim(),
          status: String(r[8] || 'Hadir').trim()
        };
        firestoreSet('attendance', attId, docData);
        report.attendance++;
      }
      Logger.log('Attendance migrated: ' + report.attendance);
    }
  } catch (e) {
    report.errors.push('Attendance error: ' + e.toString());
  }

  // D. Migrasi Leave Requests
  try {
    var sLeave = ss.getSheetByName('Leave_Requests');
    if (sLeave && sLeave.getLastRow() > 1) {
      var rows = sLeave.getDataRange().getDisplayValues();
      for (var i = 1; i < rows.length; i++) {
        var r = rows[i];
        var reqId = String(r[0] || '').trim();
        if (!reqId) continue;
        var docData = {
          requestId: reqId,
          employeeId: String(r[1] || '').trim(),
          fullName: String(r[2] || '').trim(),
          type: String(r[3] || '').trim(),
          startDate: String(r[4] || '').trim(),
          endDate: String(r[5] || '').trim(),
          reason: String(r[6] || '').trim(),
          status: String(r[7] || 'Menunggu').trim(),
          approvedBy: String(r[8] || '-').trim(),
          processedDate: String(r[9] || '-').trim()
        };
        firestoreSet('leave_requests', reqId, docData);
        report.leaveRequests++;
      }
      Logger.log('Leave Requests migrated: ' + report.leaveRequests);
    }
  } catch (e) {
    report.errors.push('Leave_Requests error: ' + e.toString());
  }

  // E. Migrasi Data Slip Gaji
  try {
    var sSlip = ss.getSheetByName('Data_slip');
    if (sSlip && sSlip.getLastRow() > 1) {
      var rows = sSlip.getDataRange().getDisplayValues();
      var headers = rows[0];

      // Petakan kolom
      var headerMap = {};
      for (var h = 0; h < headers.length; h++) {
        var cleanH = String(headers[h] || '').trim().toLowerCase().replace(/[^a-z0-9]/g, '');
        headerMap[cleanH] = h;
      }

      function getCol(aliases, fallback) {
        for (var a = 0; a < aliases.length; a++) {
          var k = aliases[a].toLowerCase().replace(/[^a-z0-9]/g, '');
          if (headerMap[k] !== undefined) return headerMap[k];
        }
        return fallback;
      }

      var colId = getCol(['idslip', 'id', 'noslip', 'slipid'], 0);
      var colBulan = getCol(['bulantahun', 'bulan', 'periode'], 1);
      var colNip = getCol(['nip', 'nik', 'employeeid'], 2);
      var colNama = getCol(['nama', 'namalengkap', 'fullname'], 3);
      var colStatus = getCol(['statuspegawai', 'status'], 4);
      var colLembaga = getCol(['lembaga', 'unit'], 5);
      var colTotInc = getCol(['jpendapatan', 'totalpendapatan'], 16);
      var colTotDec = getCol(['jpotongan', 'totalpotongan'], 27);
      var colNet = getCol(['bisyarohbersih', 'gajibersih', 'thp'], 28);
      var colTerbilang = getCol(['terbilang'], 29);
      var colKe = getCol(['ke'], 26);

      for (var i = 1; i < rows.length; i++) {
        var r = rows[i];
        var rawId = String(r[colId] || '').trim();
        var blnThn = String(r[colBulan] || '').trim();
        var slipId = rawId && rawId !== '-' ? rawId : ('SLIP-' + (blnThn ? blnThn.replace(/[^a-zA-Z0-9]/g, '') : '') + '-' + (i < 10 ? '00' + i : (i < 100 ? '0' + i : i)));

        var empNip = String(r[colNip] || '').trim();
        var empNama = String(r[colNama] || '').trim();
        if (!empNip && !empNama) continue;

        var incomeItems = [];
        var totalInc = 0;
        for (var c = 6; c <= Math.min(15, headers.length - 1); c++) {
          var val = parseMoney(r[c]);
          if (val > 0) {
            totalInc += val;
            incomeItems.push({ label: formatHeaderLabel(headers[c]), amount: val, val: val, isMoney: true });
          }
        }

        var deductionItems = [];
        var totalDec = 0;
        for (var c = 17; c <= Math.min(26, headers.length - 1); c++) {
          var hName = String(headers[c] || '').trim();
          var isKE = /^ke$/i.test(hName);
          var cellVal = String(r[c] || '').trim();
          if (cellVal && cellVal !== '-' && cellVal !== '0') {
            if (isKE) {
              deductionItems.push({ label: formatHeaderLabel(headers[c]), amount: cellVal, val: cellVal, isMoney: false });
            } else {
              var val = parseMoney(cellVal);
              if (val > 0) {
                totalDec += val;
                deductionItems.push({ label: formatHeaderLabel(headers[c]), amount: val, val: val, isMoney: true });
              }
            }
          }
        }

        var recordedTotInc = parseMoney(r[colTotInc]);
        var recordedTotDec = parseMoney(r[colTotDec]);
        var finalTotInc = recordedTotInc > 0 ? recordedTotInc : totalInc;
        var finalTotDec = recordedTotDec > 0 ? recordedTotDec : totalDec;
        var recordedNet = parseMoney(r[colNet]);
        var finalNet = recordedNet > 0 ? recordedNet : (finalTotInc - finalTotDec);

        var slipDoc = {
          id: slipId,
          slipId: slipId,
          idSlip: slipId,
          bulan: blnThn,
          bulanTahun: blnThn,
          periode: blnThn,
          nip: empNip,
          nama: empNama,
          statusPegawai: String(r[colStatus] || '-').trim(),
          lembaga: String(r[colLembaga] || 'Yayasan Islam Qudwatul Ummah').trim(),
          incomes: incomeItems,
          totalIncome: finalTotInc,
          jPendapatan: finalTotInc,
          deductions: deductionItems,
          totalDeduction: finalTotDec,
          jPotongan: finalTotDec,
          bisyarohBersih: finalNet,
          netSalary: finalNet,
          terbilang: String(r[colTerbilang] || '').trim(),
          ke: (colKe >= 0 && r[colKe]) ? String(r[colKe]).trim() : '-'
        };

        firestoreSet('slips', slipId, slipDoc);
        report.slips++;
      }
      Logger.log('Slips migrated: ' + report.slips);
    }
  } catch (e) {
    report.errors.push('Data_slip error: ' + e.toString());
  }

  // F. Migrasi Settings & Config
  try {
    var sSettings = ss.getSheetByName('Settings');
    if (sSettings && sSettings.getLastRow() > 1) {
      var rows = sSettings.getDataRange().getDisplayValues();
      var adminObj = {};
      for (var i = 1; i < rows.length; i++) {
        var key = String(rows[i][0] || '').trim();
        var val = String(rows[i][1] || '').trim();
        if (key) adminObj[key] = val;
      }
      firestoreSet('settings', 'admin_config', adminObj);
      report.settings++;
    }

    var sConfig = ss.getSheetByName('Config');
    if (sConfig && sConfig.getLastRow() > 1) {
      var rows = sConfig.getDataRange().getDisplayValues();
      var mediaObj = {};
      for (var i = 1; i < rows.length; i++) {
        var ket = String(rows[i][0] || '').trim().toLowerCase();
        var urls = [];
        for (var c = 1; c < rows[i].length; c++) {
          var u = String(rows[i][c] || '').trim();
          if (u) urls.push(u);
        }
        if (ket === 'logo') mediaObj.logo = urls[0] || '';
        else if (ket === 'promosi') mediaObj.promosi = urls;
        else if (ket === 'musik') mediaObj.Musik = urls;
      }
      firestoreSet('settings', 'media_config', mediaObj);
      report.settings++;
    }
  } catch (e) {
    report.errors.push('Settings/Config error: ' + e.toString());
  }

  var duration = ((Date.now() - startTime) / 1000).toFixed(1);
  Logger.log('=== MIGRASI SELESAI (' + duration + ' detik) ===');
  Logger.log(JSON.stringify(report, null, 2));

  return {
    success: report.errors.length === 0,
    durationSeconds: duration,
    report: report,
    message: 'Migrasi berhasil diselesaikan dalam ' + duration + ' detik.'
  };
}

/**
 * 3. Verifikasi Jumlah Data (Spreadsheet vs Firestore)
 */
function verifyMigrationCounts() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();

  function countSheet(name) {
    var s = ss.getSheetByName(name);
    return (s && s.getLastRow() > 1) ? (s.getLastRow() - 1) : 0;
  }

  function countFirestore(collection) {
    try {
      var res = firestoreList(collection, 1000);
      return res.documents ? res.documents.length : 0;
    } catch (e) {
      return 'Error: ' + e.message;
    }
  }

  var comparison = [
    { module: 'Users', sheetCount: countSheet('Users'), firestoreCount: countFirestore('users') },
    { module: 'Employees', sheetCount: countSheet('Employees'), firestoreCount: countFirestore('employees') },
    { module: 'Attendance', sheetCount: countSheet('Attendance'), firestoreCount: countFirestore('attendance') },
    { module: 'Leave_Requests', sheetCount: countSheet('Leave_Requests'), firestoreCount: countFirestore('leave_requests') },
    { module: 'Data_slip', sheetCount: countSheet('Data_slip'), firestoreCount: countFirestore('slips') }
  ];

  Logger.log('=== REKONSILIASI DATA SPREADSHEET VS FIRESTORE ===');
  Logger.log(JSON.stringify(comparison, null, 2));
  return comparison;
}

/**
 * 4. Helper untuk Mengatur Database Driver
 * Opsi: 'SHEETS' | 'DUAL_WRITE' | 'FIRESTORE'
 * @param {'SHEETS'|'DUAL_WRITE'|'FIRESTORE'} driver
 */
function setDatabaseDriver(driver) {
  var valid = ['SHEETS', 'DUAL_WRITE', 'FIRESTORE'];
  var mode = String(driver || '').toUpperCase().trim();
  if (valid.indexOf(mode) === -1) {
    throw new Error('Driver tidak valid! Pilihan: SHEETS, DUAL_WRITE, FIRESTORE');
  }

  PropertiesService.getScriptProperties().setProperty('DB_DRIVER', mode);
  Logger.log('DB_DRIVER berhasil diubah menjadi: ' + mode);
  return { success: true, activeDriver: mode };
}

/**
 * Mendapatkan status driver database yang aktif
 */
function getActiveDatabaseDriver() {
  var driver = PropertiesService.getScriptProperties().getProperty('DB_DRIVER');
  return driver || 'SHEETS';
}

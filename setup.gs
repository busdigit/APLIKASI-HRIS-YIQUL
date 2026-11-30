function setupDatabase() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  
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
    sheetEmp.appendRow(["1986121120081", "Bustomi", "bustomi@school.id", "Management", "Admin", "01/01/2020", "Bekerja"]);
    sheetEmp.appendRow(["1974112220130", "Ika Dartiah", "ika@school.id", "Akademik", "Pendidik", "15/03/2021", "Bekerja"]);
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
  }

  // 5. Sheet Data_slip
  var sheetSlip = getOrCreateSheet(ss, "Data_slip");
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

  // 6. Sheet Settings Admin
  var sheetSet = getOrCreateSheet(ss, "Settings");
  if (sheetSet.getLastRow() === 0) {
    sheetSet.appendRow(["Key", "Value"]);
    sheetSet.appendRow(["Radius_Aktif", "Ya"]);
    sheetSet.appendRow(["Jam_Masuk", "08:00"]);
    sheetSet.appendRow(["Jam_Keluar", "17:00"]);
    sheetSet.appendRow(["Radius_Meter", "100"]);
    sheetSet.appendRow(["Kuota_Cuti_Tahunan", "12"]);
    sheetSet.appendRow(["Office_Lat", "-6.200000"]);
    sheetSet.appendRow(["Office_Lng", "106.816666"]);
  }

  // 7. Sheet Config (Logo, Promo, Background Foto & Video, Musik MP3)
  var sheetConfig = getOrCreateSheet(ss, "Config");
  if (sheetConfig.getLastRow() === 0) {
    sheetConfig.appendRow(["Keterangan", "URL_Photo", "URL_Photo_2", "URL_Photo_3"]);
    sheetConfig.appendRow(["logo", "https://drive.google.com/file/d/1SAMPLE_FILE_ID/view"]);
    sheetConfig.appendRow(["promosi", "https://drive.google.com/file/d/1PROMO1/view", "https://drive.google.com/file/d/1PROMO2/view"]);
    sheetConfig.appendRow(["background", "https://drive.google.com/file/d/1SAMPLE_BG_GATE/view"]);
    sheetConfig.appendRow(["video_background", "https://drive.google.com/file/d/1SAMPLE_BG_VIDEO/view"]);
    sheetConfig.appendRow(["Musik", "https://www.dropbox.com/scl/fi/sample1.mp3?rlkey=xyz&dl=0", "https://www.dropbox.com/scl/fi/sample2.mp3?rlkey=xyz&dl=0", "https://www.dropbox.com/scl/fi/sample3.mp3?rlkey=xyz&dl=0"]);
  }

  getOrCreateDriveFolder("HRIS_Attendance_Photos");
  Logger.log("Inisialisasi database HRIS Busdigit berhasil dilakukan!");
}

function getOrCreateSheet(ss, name) {
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
  }
  return sheet;
}
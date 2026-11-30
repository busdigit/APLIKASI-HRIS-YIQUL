/**
 * ==============================================================================
 * Firebase Firestore Adapter & Domain Repositories for HRIS YIQUL
 * Hybrid Architecture: Direct REST Fetching via Firebase API Key & Project ID
 * ==============================================================================
 */

// ─── FIREBASE CONFIGURATION ───────────────────────────────────

var FIREBASE_CONFIG = {
  apiKey: "AIzaSyBLGfPf2RdDgWQ7LQ9kHECGmQA8ZEInHS4",
  authDomain: "hris-yiqul.firebaseapp.com",
  projectId: "hris-yiqul",
  storageBucket: "hris-yiqul.firebasestorage.app",
  messagingSenderId: "933503416346",
  appId: "1:933503416346:web:3c586c753caa0bb5d8b9a3"
};

var FIRESTORE_BASE_URL_ = 'https://firestore.googleapis.com/v1';

/**
 * Mendapatkan API Key Firebase aktif
 * @return {string}
 * @private
 */
function getFirestoreApiKey_() {
  try {
    var props = PropertiesService.getScriptProperties();
    return props.getProperty('FIREBASE_API_KEY') || FIREBASE_CONFIG.apiKey;
  } catch (e) {
    return FIREBASE_CONFIG.apiKey;
  }
}

/**
 * Mendapatkan Project ID Firebase aktif
 * @return {string}
 * @private
 */
function getFirestoreProjectId_() {
  try {
    var props = PropertiesService.getScriptProperties();
    return props.getProperty('FIRESTORE_PROJECT_ID') || FIREBASE_CONFIG.projectId;
  } catch (e) {
    return FIREBASE_CONFIG.projectId;
  }
}

/**
 * Membangun URL REST Firestore lengkap dengan query API Key
 * @param {string} [subpath]
 * @return {string}
 * @private
 */
function buildFirestoreUrl_(subpath) {
  var projectId = getFirestoreProjectId_();
  var apiKey = getFirestoreApiKey_();
  var base = FIRESTORE_BASE_URL_ + '/projects/' + projectId + '/databases/(default)/documents';
  if (!subpath) {
    return base + '?key=' + encodeURIComponent(apiKey);
  }
  var sep = subpath.indexOf('?') !== -1 ? '&' : '?';
  return base + '/' + subpath + sep + 'key=' + encodeURIComponent(apiKey);
}

/**
 * Eksekusi HTTP Fetch dengan retry eksponensial untuk kode 429 atau 5xx
 * @private
 */
function fetchWithRetry_(url, options, maxRetries) {
  var retries = maxRetries || 3;
  var delay = 500;
  var opts = options || {};

  for (var i = 0; i <= retries; i++) {
    var resp = UrlFetchApp.fetch(url, opts);
    if (typeof incrementQuota === 'function') {
      incrementQuota('urlFetchApp', 1);
    }

    var code = resp.getResponseCode();
    if (code === 429 || (code >= 500 && code < 600)) {
      if (i === retries) return resp;
      Utilities.sleep(delay + Math.floor(Math.random() * 200));
      delay *= 2;
      continue;
    }
    return resp;
  }
}

// ─── LOW-LEVEL CRUD OPERATIONS (REST API KEY FETCHING) ─────────

/**
 * Mengambil satu dokumen berdasarkan ID
 * @param {string} collection
 * @param {string} docId
 * @return {Object|null}
 */
function firestoreGet(collection, docId) {
  var url = buildFirestoreUrl_(collection + '/' + encodeURIComponent(docId));
  var response = fetchWithRetry_(url, {
    method: 'get',
    muteHttpExceptions: true
  });

  if (typeof incrementQuota === 'function') {
    incrementQuota('firestoreReads', 1);
  }

  var code = response.getResponseCode();
  if (code === 404) return null;
  if (code !== 200) {
    throw new Error('Firestore GET error (' + code + '): ' + response.getContentText());
  }

  return parseFirestoreDoc_(JSON.parse(response.getContentText()));
}

/**
 * Menyimpan atau menimpa dokumen berdasarkan ID (Upsert via PATCH)
 * @param {string} collection
 * @param {string} docId
 * @param {Object} fields
 * @return {Object}
 */
function firestoreSet(collection, docId, fields) {
  var url = buildFirestoreUrl_(collection + '/' + encodeURIComponent(docId));
  var body = { fields: toFirestoreFields_(fields) };

  var response = fetchWithRetry_(url, {
    method: 'patch',
    contentType: 'application/json',
    payload: JSON.stringify(body),
    muteHttpExceptions: true
  });

  if (typeof incrementQuota === 'function') {
    incrementQuota('firestoreWrites', 1);
  }

  var code = response.getResponseCode();
  if (code !== 200) {
    throw new Error('Firestore SET error (' + code + '): ' + response.getContentText());
  }

  return parseFirestoreDoc_(JSON.parse(response.getContentText()));
}

/**
 * Menghapus dokumen berdasarkan ID
 * @param {string} collection
 * @param {string} docId
 */
function firestoreDelete(collection, docId) {
  var url = buildFirestoreUrl_(collection + '/' + encodeURIComponent(docId));
  var response = fetchWithRetry_(url, {
    method: 'delete',
    muteHttpExceptions: true
  });

  if (typeof incrementQuota === 'function') {
    incrementQuota('firestoreWrites', 1);
  }

  var code = response.getResponseCode();
  if (code !== 200 && code !== 404) {
    throw new Error('Firestore DELETE error (' + code + '): ' + response.getContentText());
  }
  return true;
}

/**
 * Mendapatkan seluruh list dokumen dalam suatu collection
 * @param {string} collection
 * @param {number} pageSize
 * @param {string} pageToken
 * @return {{ documents: Object[], nextPageToken: string|null }}
 */
function firestoreList(collection, pageSize, pageToken) {
  var size = pageSize || 300;
  var sub = collection + '?pageSize=' + size;
  if (pageToken) sub += '&pageToken=' + encodeURIComponent(pageToken);

  var url = buildFirestoreUrl_(sub);
  var response = fetchWithRetry_(url, {
    method: 'get',
    muteHttpExceptions: true
  });

  var code = response.getResponseCode();
  if (code !== 200) {
    throw new Error('Firestore LIST error (' + code + '): ' + response.getContentText());
  }

  var data = JSON.parse(response.getContentText());
  var rawDocs = data.documents || [];
  var docs = rawDocs.map(parseFirestoreDoc_);

  if (typeof incrementQuota === 'function') {
    incrementQuota('firestoreReads', Math.max(docs.length, 1));
  }

  return {
    documents: docs,
    nextPageToken: data.nextPageToken || null
  };
}

/**
 * Menjalankan structured query pada collection dengan filter & sort
 * @param {string} collection
 * @param {Array<{field: string, op: string, value: any}>} filters
 * @param {Array<{field: string, direction: 'ASCENDING'|'DESCENDING'}>} orderBy
 * @param {number} limit
 * @return {Object[]}
 */
function firestoreQuery(collection, filters, orderBy, limit) {
  var projectId = getFirestoreProjectId_();
  var apiKey = getFirestoreApiKey_();
  var url = FIRESTORE_BASE_URL_ + '/projects/' + projectId + '/databases/(default)/documents:runQuery?key=' + encodeURIComponent(apiKey);

  var structuredQuery = {
    from: [{ collectionId: collection }],
    limit: limit || 500
  };

  if (filters && filters.length > 0) {
    if (filters.length === 1) {
      structuredQuery.where = {
        fieldFilter: {
          field: { fieldPath: filters[0].field },
          op: filters[0].op,
          value: toFirestoreValue_(filters[0].value)
        }
      };
    } else {
      structuredQuery.where = {
        compositeFilter: {
          op: 'AND',
          filters: filters.map(function(f) {
            return {
              fieldFilter: {
                field: { fieldPath: f.field },
                op: f.op,
                value: toFirestoreValue_(f.value)
              }
            };
          })
        }
      };
    }
  }

  if (orderBy && orderBy.length > 0) {
    structuredQuery.orderBy = orderBy.map(function(o) {
      return {
        field: { fieldPath: o.field },
        direction: o.direction || 'ASCENDING'
      };
    });
  }

  var response = fetchWithRetry_(url, {
    method: 'post',
    contentType: 'application/json',
    payload: JSON.stringify({ structuredQuery: structuredQuery }),
    muteHttpExceptions: true
  });

  var code = response.getResponseCode();
  if (code !== 200) {
    throw new Error('Firestore QUERY error (' + code + '): ' + response.getContentText());
  }

  var results = JSON.parse(response.getContentText());
  var docs = [];
  results.forEach(function(r) {
    if (r.document) {
      docs.push(parseFirestoreDoc_(r.document));
    }
  });

  if (typeof incrementQuota === 'function') {
    incrementQuota('firestoreReads', Math.max(docs.length, 1));
  }

  return docs;
}

// ─── SERIALISASI & PARSER VALUE FIRESTORE ──────────────────────

function parseFirestoreDoc_(doc) {
  if (!doc || !doc.fields) return null;
  var id = doc.name ? doc.name.split('/').pop() : '';
  var res = { _id: id };
  for (var key in doc.fields) {
    res[key] = fromFirestoreValue_(doc.fields[key]);
  }
  return res;
}

function toFirestoreFields_(obj) {
  var fields = {};
  for (var key in obj) {
    if (key === '_id') continue;
    fields[key] = toFirestoreValue_(obj[key]);
  }
  return fields;
}

function toFirestoreValue_(val) {
  if (val === null || val === undefined) return { nullValue: null };
  if (typeof val === 'boolean') return { booleanValue: val };
  if (typeof val === 'number') {
    return Number.isInteger(val)
      ? { integerValue: String(val) }
      : { doubleValue: val };
  }
  if (typeof val === 'string') return { stringValue: val };
  if (val instanceof Date) return { timestampValue: val.toISOString() };
  if (Array.isArray(val)) {
    return { arrayValue: { values: val.map(toFirestoreValue_) } };
  }
  if (typeof val === 'object') {
    return { mapValue: { fields: toFirestoreFields_(val) } };
  }
  return { stringValue: String(val) };
}

function fromFirestoreValue_(fv) {
  if (!fv) return null;
  if ('nullValue' in fv) return null;
  if ('booleanValue' in fv) return fv.booleanValue;
  if ('integerValue' in fv) return parseInt(fv.integerValue, 10);
  if ('doubleValue' in fv) return fv.doubleValue;
  if ('stringValue' in fv) return fv.stringValue;
  if ('timestampValue' in fv) return new Date(fv.timestampValue);
  if ('arrayValue' in fv) {
    var arr = fv.arrayValue.values || [];
    return arr.map(fromFirestoreValue_);
  }
  if ('mapValue' in fv) {
    var fields = fv.mapValue.fields || {};
    var res = {};
    for (var k in fields) {
      res[k] = fromFirestoreValue_(fields[k]);
    }
    return res;
  }
  return null;
}

// ─── DOMAIN REPOSITORIES (ABSTRAKSI BISNIS HRIS YIQUL) ─────────

var RepoUsers = {
  getById: function(userId) {
    return firestoreGet('users', userId);
  },
  getByUsernameOrNip: function(input) {
    var clean = String(input || '').trim().toLowerCase();
    var docs = firestoreList('users', 300).documents;
    for (var i = 0; i < docs.length; i++) {
      var u = docs[i];
      var uName = String(u.username || '').trim().toLowerCase();
      var uEmp = String(u.employeeId || '').trim().toLowerCase();
      if (uName === clean || uEmp === clean) {
        return u;
      }
    }
    return null;
  },
  save: function(userObj) {
    var id = userObj.userId || userObj.User_ID || ('USR-' + Date.now());
    return firestoreSet('users', id, userObj);
  },
  getAll: function() {
    return firestoreList('users', 500).documents;
  }
};

var RepoEmployees = {
  getById: function(empId) {
    return firestoreGet('employees', String(empId).trim());
  },
  getAll: function() {
    return firestoreList('employees', 500).documents;
  },
  save: function(empObj) {
    var id = String(empObj.employeeId || empObj.Employee_ID).trim();
    return firestoreSet('employees', id, empObj);
  }
};

var RepoAttendance = {
  getById: function(attId) {
    return firestoreGet('attendance', attId);
  },
  getByDateAndEmp: function(empId, dateStr) {
    var filters = [
      { field: 'employeeId', op: 'EQUAL', value: String(empId).trim() },
      { field: 'date', op: 'EQUAL', value: String(dateStr).trim() }
    ];
    var results = firestoreQuery('attendance', filters, null, 5);
    return results.length > 0 ? results[0] : null;
  },
  getRecentByEmp: function(empId, limit) {
    var filters = [
      { field: 'employeeId', op: 'EQUAL', value: String(empId).trim() }
    ];
    return firestoreQuery('attendance', filters, null, limit || 31);
  },
  getAllByDate: function(dateStr) {
    var filters = [
      { field: 'date', op: 'EQUAL', value: String(dateStr).trim() }
    ];
    return firestoreQuery('attendance', filters, null, 300);
  },
  save: function(attObj) {
    var id = attObj.attendanceId || attObj.Attendance_ID;
    return firestoreSet('attendance', id, attObj);
  },
  delete: function(attId) {
    return firestoreDelete('attendance', attId);
  }
};

var RepoLeave = {
  getById: function(reqId) {
    return firestoreGet('leave_requests', reqId);
  },
  getAll: function() {
    return firestoreList('leave_requests', 500).documents;
  },
  getByEmp: function(empId) {
    var filters = [
      { field: 'employeeId', op: 'EQUAL', value: String(empId).trim() }
    ];
    return firestoreQuery('leave_requests', filters, null, 100);
  },
  save: function(leaveObj) {
    var id = leaveObj.requestId || leaveObj.Request_ID;
    return firestoreSet('leave_requests', id, leaveObj);
  },
  updateStatus: function(reqId, status, approvedBy, processedDate) {
    var existing = firestoreGet('leave_requests', reqId);
    if (!existing) return null;
    existing.status = status;
    existing.approvedBy = approvedBy;
    existing.processedDate = processedDate;
    return firestoreSet('leave_requests', reqId, existing);
  },
  delete: function(reqId) {
    return firestoreDelete('leave_requests', reqId);
  }
};

var RepoSlips = {
  getById: function(slipId) {
    return firestoreGet('slips', slipId);
  },
  getAll: function() {
    var all = [];
    var pageToken = null;
    do {
      var res = firestoreList('slips', 300, pageToken);
      if (res && res.documents && res.documents.length > 0) {
        all = all.concat(res.documents);
      }
      pageToken = res ? res.nextPageToken : null;
    } while (pageToken && all.length < 1500);
    return all;
  },
  getByNipOrMonth: function(nip, month) {
    var filters = [];
    if (nip && nip !== 'ALL') {
      filters.push({ field: 'nip', op: 'EQUAL', value: String(nip).trim() });
    }
    if (month && month !== 'ALL') {
      filters.push({ field: 'bulanTahun', op: 'EQUAL', value: String(month).trim() });
    }
    return firestoreQuery('slips', filters, null, 500);
  },
  save: function(slipObj) {
    var id = slipObj.id || slipObj.slipId || slipObj.idSlip;
    return firestoreSet('slips', id, slipObj);
  }
};

var RepoSettings = {
  getAdmin: function() {
    var doc = firestoreGet('settings', 'admin_config');
    if (!doc) {
      return {
        Radius_Aktif: 'Ya',
        Jam_Masuk: '07:00',
        Jam_Keluar: '16:15',
        Radius_Meter: '100',
        Kuota_Cuti_Tahunan: '12',
        Office_Lat: '-6.355000',
        Office_Lng: '106.234000',
        Office_Address: 'Sekolah Terpadu Al-Qudwah'
      };
    }
    return doc;
  },
  saveAdmin: function(settingsObj) {
    return firestoreSet('settings', 'admin_config', settingsObj);
  },
  getConfigMedia: function() {
    var doc = firestoreGet('settings', 'media_config');
    if (!doc) {
      return {
        logo: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=400&q=80',
        promosi: ['https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=800&q=80'],
        Musik: ['https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3']
      };
    }
    return doc;
  },
  saveConfigMedia: function(mediaObj) {
    return firestoreSet('settings', 'media_config', mediaObj);
  }
};

var RepoLoginLogs = {
  logLogin: function(token, logData) {
    return firestoreSet('login_logs', token, logData);
  },
  logLogout: function(token, logoutTime) {
    var existing = firestoreGet('login_logs', token);
    if (existing) {
      existing.logoutTime = logoutTime;
      existing.status = 'Logout';
      return firestoreSet('login_logs', token, existing);
    }
  }
};

/**
 * Uji Konektivitas ke Firebase Firestore
 * Dapat dipanggil dari Web App maupun Editor Apps Script
 */
function testFirestoreConnection() {
  try {
    var pId = getFirestoreProjectId_();
    var apiKey = getFirestoreApiKey_();

    Logger.log('Menguji konektivitas ke Firebase Firestore (Project: ' + pId + ')...');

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
        message: 'Google Apps Script membutuhkan otorisasi izin di appsscript.json. Tambahkan https://www.googleapis.com/auth/script.external_request di oauthScopes appsscript.json lalu jalankan fungsi authorizeExternalRequests.'
      };
    }
    return {
      success: false,
      message: 'Gagal terhubung ke Firebase: ' + errMsg
    };
  }
}

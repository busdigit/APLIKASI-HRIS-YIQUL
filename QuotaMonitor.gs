/**
 * ==============================================================================
 * QuotaMonitor.gs - Free-Tier Quota Tracking & Alerting for HRIS YIQUL
 * Pattern A: Firebase Spark + Google Apps Script UrlFetchApp
 * ==============================================================================
 */

var QUOTA_CONFIG = {
  urlFetchApp: {
    service: 'Google Apps Script',
    metric: 'UrlFetchApp calls',
    dailyLimit: 20000,
    propertyKey: 'quota_urlfetch_count'
  },
  firestoreReads: {
    service: 'Firebase Firestore',
    metric: 'Document reads',
    dailyLimit: 50000,
    propertyKey: 'quota_firestore_reads'
  },
  firestoreWrites: {
    service: 'Firebase Firestore',
    metric: 'Document writes',
    dailyLimit: 20000,
    propertyKey: 'quota_firestore_writes'
  }
};

var QUOTA_THRESHOLDS = {
  normal: 0.70,   // 70%
  warning: 0.90,  // 90%
  critical: 1.00  // 100%
};

/**
 * Increment quota counter di ScriptProperties
 * @param {string} configKey ('urlFetchApp' | 'firestoreReads' | 'firestoreWrites')
 * @param {number} [amount=1]
 */
function incrementQuota(configKey, amount) {
  try {
    var props = PropertiesService.getScriptProperties();
    var config = QUOTA_CONFIG[configKey];
    if (!config) return;

    var inc = (typeof amount === 'number' && amount > 0) ? amount : 1;
    var current = parseInt(props.getProperty(config.propertyKey) || '0', 10);
    props.setProperty(config.propertyKey, String(current + inc));
  } catch (e) {
    // Non-blocking error
  }
}

/**
 * Mendapatkan hitungan saat ini untuk metrik kuota
 * @param {string} configKey
 * @return {number}
 */
function getQuotaCount(configKey) {
  var props = PropertiesService.getScriptProperties();
  var config = QUOTA_CONFIG[configKey];
  if (!config) return 0;
  return parseInt(props.getProperty(config.propertyKey) || '0', 10);
}

/**
 * Reset seluruh hitungan harian (dipanggil tiap tengah malam WIB)
 */
function resetDailyQuotas() {
  var props = PropertiesService.getScriptProperties();
  for (var key in QUOTA_CONFIG) {
    if (QUOTA_CONFIG[key].dailyLimit) {
      props.setProperty(QUOTA_CONFIG[key].propertyKey, '0');
    }
  }
  Logger.log('Semua kuota harian Firebase & Apps Script telah di-reset pada ' + new Date().toISOString());
}

/**
 * Mendapatkan status seluruh kuota dalam bentuk JSON
 * @return {Object}
 */
function getQuotaStatus() {
  var results = {};
  for (var key in QUOTA_CONFIG) {
    var config = QUOTA_CONFIG[key];
    var used = getQuotaCount(key);
    var limit = config.dailyLimit;
    var percent = limit > 0 ? (used / limit) : 0;

    var status = '🟢 NORMAL';
    if (percent >= QUOTA_THRESHOLDS.critical) status = '🔴 EXCEEDED';
    else if (percent >= QUOTA_THRESHOLDS.warning) status = '🟠 CRITICAL';
    else if (percent >= QUOTA_THRESHOLDS.normal) status = '🟡 WARNING';

    results[key] = {
      service: config.service,
      metric: config.metric,
      used: used,
      limit: limit,
      remaining: Math.max(0, limit - used),
      percent: Math.round(percent * 100),
      status: status
    };
  }
  return results;
}

/**
 * Pengecekan otomatis berkala dan pengiriman email alert jika kuota mendekati batas
 */
function runQuotaCheck() {
  var stats = getQuotaStatus();
  var alertNeeded = false;
  var warningLines = [];

  for (var key in stats) {
    var item = stats[key];
    if (item.percent >= Math.round(QUOTA_THRESHOLDS.normal * 100)) {
      alertNeeded = true;
      warningLines.push(item.status + ' ' + item.service + ' (' + item.metric + '): Terpakai ' + item.used.toLocaleString() + ' dari ' + item.limit.toLocaleString() + ' (' + item.percent + '%)');
    }
  }

  if (alertNeeded) {
    var alertEmail = PropertiesService.getScriptProperties().getProperty('ALERT_EMAIL') || Session.getEffectiveUser().getEmail();
    if (alertEmail) {
      var subject = '⚠️ [PERINGATAN KUOTA] HRIS YIQUL Firebase & Apps Script';
      var body = 'Pemberitahuan Kuota Hybrid Stack HRIS YIQUL:\n\n' +
        warningLines.join('\n') + '\n\n' +
        'Detail seluruh metrik:\n' +
        JSON.stringify(stats, null, 2) + '\n\n' +
        'Waktu Pengecekan: ' + Utilities.formatDate(new Date(), 'Asia/Jakarta', 'dd/MM/yyyy HH:mm:ss') + ' WIB';

      try {
        MailApp.sendEmail(alertEmail, subject, body);
        Logger.log('Email peringatan kuota berhasil dikirim ke ' + alertEmail);
      } catch (err) {
        Logger.log('Gagal mengirim email alert kuota: ' + err.toString());
      }
    }
  }
}

/**
 * Pasang trigger otomatis satu kali untuk Quota Monitor
 */
function setupQuotaTriggers() {
  var triggers = ScriptApp.getProjectTriggers();
  triggers.forEach(function(t) {
    var fn = t.getHandlerFunction();
    if (fn === 'runQuotaCheck' || fn === 'resetDailyQuotas') {
      ScriptApp.deleteTrigger(t);
    }
  });

  // Pengecekan kuota tiap hari pukul 22:00 WIB
  ScriptApp.newTrigger('runQuotaCheck')
    .timeBased()
    .everyDays(1)
    .atHour(22)
    .create();

  // Reset kuota tiap hari pukul 00:00 WIB
  ScriptApp.newTrigger('resetDailyQuotas')
    .timeBased()
    .everyDays(1)
    .atHour(0)
    .create();

  Logger.log('Triggers Quota Monitor berhasil dipasang!');
  return { success: true, message: 'Triggers Quota Monitor berhasil diaktifkan!' };
}

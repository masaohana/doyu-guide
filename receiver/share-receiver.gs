/**
 * DOYU! 千葉版：投稿の受付（Google Apps Script のウェブアプリ）
 *
 * サイト内のフォーム → ここ（doPost） → 受付シートに1行、写真・動画は受付フォルダへ
 * 担当者がシートで「確認」→「公開OK」にしたものだけ、メニューの「公開用に書き出す」で書き出す。
 * 書き出したフォルダを scripts/import-approved-posts.mjs で取り込むと、サイトに載る。
 *
 * 秘密の値（合言葉・フォルダID・シートID・通知先）はこのファイルに書かず、
 * 「プロジェクトの設定 → スクリプト プロパティ」に入れる（このファイルは公開リポジトリにある）。
 *   PASSCODE   会員向けの合言葉
 *   FOLDER_ID  原本を入れる受付フォルダ（見られるのは担当者だけにする）
 *   SHEET_ID   受付シート（同じく担当者だけ）
 *   NOTIFY_TO  新しい投稿を知らせる担当者のメール（省略可・複数はカンマ区切り）
 */

var KINDS = ['reikai', 'event', 'hitokoto', 'scene'];
var STATES = ['未確認', '確認中', '公開OK', '保留', '見送り'];
var HEAD = ['受付日時', '受付番号', '状態', '種類', '支部', 'タイトル', 'ひとこと', '表示名', '連絡先メール（非公開）',
  '写真・動画フォルダ', '写真・動画の情報', '写っている人の許可', '個人情報なしの確認',
  '確認した人', '確認日', '公開OKにした人', '公開OK日', 'メモ'];
var COL = {}; HEAD.forEach(function (h, i) { COL[h] = i + 1; });

var TYPES = { 'image/jpeg': 'jpg', 'image/png': 'png', 'video/mp4': 'mp4', 'video/quicktime': 'mov' };
var MAX_FILES = 4;
var MAX_VIDEO = 25 * 1024 * 1024;
var MAX_IMAGE = 5 * 1024 * 1024;
var PHONE = /0\d{1,4}[-ー−‐\s]?\d{1,4}[-ー−‐\s]?\d{3,4}/;
var MAIL = /[\w.+-]+@[\w-]+\.[\w.-]+/;

function prop_(k) { return PropertiesService.getScriptProperties().getProperty(k) || ''; }
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function ng_(msg) { return out_({ ok: false, error: msg }); }
function str_(v, max) { return typeof v === 'string' && v.trim() && v.length <= max ? v.trim() : null; }

function doGet() { return out_({ ok: true, service: 'doyu-chiba-share' }); }

function doPost(e) {
  var d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return ng_('送られた内容を読めませんでした。'); }

  // 機械の送信よけ：見えない欄が埋まっている、開いてすぐ送った
  if (d.hp) return out_({ ok: true, id: 'X' });
  if (!(Date.now() - Number(d.startedAt) > 5000)) return ng_('少し時間をおいて、もう一度お試しください。');

  // 送りすぎよけ：10分で30件まで（全体）
  var cache = CacheService.getScriptCache();
  var n = Number(cache.get('n') || 0);
  if (n >= 30) return ng_('いま受付が混み合っています。少し時間をおいてお試しください。');
  cache.put('n', String(n + 1), 600);

  if (!prop_('PASSCODE') || d.pass !== prop_('PASSCODE')) return ng_('合言葉がちがうようです。支部の担当の方に確かめてください。');

  var kind = KINDS.indexOf(d.kind) >= 0 ? d.kind : null;
  var branch = typeof d.branch === 'string' && /^[a-z0-9-]{1,30}$/.test(d.branch) ? d.branch : null;
  var title = str_(d.title, 40), body = str_(d.body, 400), by = str_(d.by, 30), mail = str_(d.mail, 120);
  if (!kind || !branch || !title || !body || !by || !mail || !MAIL.test(mail)) return ng_('入っていない欄があります。');
  var pub = title + '\n' + body + '\n' + by;
  if (PHONE.test(pub) || MAIL.test(pub)) return ng_('タイトル・ひとこと・表示名に、電話番号やメールアドレスのような文字が入っています。');
  if (d.noPersonal !== true) return ng_('個人の情報が入っていないことの確認をお願いします。');

  var files = Array.isArray(d.files) ? d.files : [];
  if (files.length > MAX_FILES) return ng_('写真・動画は4つまでです。');
  if (files.length && d.peopleOk !== true) return ng_('写っている人の許可の確認をお願いします。');

  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var id = Utilities.formatDate(new Date(), 'Asia/Tokyo', 'yyMMdd-HHmmss') + '-' + Math.floor(Math.random() * 900 + 100);
    var info = [];
    var url = '';
    if (files.length) {
      var dir = DriveApp.getFolderById(prop_('FOLDER_ID')).createFolder(id);
      url = dir.getUrl();
      for (var i = 0; i < files.length; i++) {
        var f = files[i], ext = TYPES[f.type];
        if (!ext || typeof f.data !== 'string') { dir.setTrashed(true); return ng_('送れない形式のファイルがあります。'); }
        var bytes = Utilities.base64Decode(f.data);
        var video = f.type.indexOf('video/') === 0;
        if (bytes.length > (video ? MAX_VIDEO : MAX_IMAGE)) { dir.setTrashed(true); return ng_('大きすぎるファイルがあります。'); }
        var name = (i + 1) + '.' + ext;
        dir.createFile(Utilities.newBlob(bytes, f.type, name));
        var m = { file: name, type: video ? 'video' : 'image', w: Math.round(Number(f.w)) || 0, h: Math.round(Number(f.h)) || 0 };
        if (video && typeof f.poster === 'string') {
          dir.createFile(Utilities.newBlob(Utilities.base64Decode(f.poster), 'image/jpeg', (i + 1) + '-poster.jpg'));
          m.poster = (i + 1) + '-poster.jpg';
        }
        info.push(m);
      }
    }
    var sh = sheet_();
    var row = HEAD.map(function () { return ''; });
    row[COL['受付日時'] - 1] = new Date();
    row[COL['受付番号'] - 1] = id;
    row[COL['状態'] - 1] = '未確認';
    row[COL['種類'] - 1] = kind;
    row[COL['支部'] - 1] = branch;
    row[COL['タイトル'] - 1] = safe_(title);
    row[COL['ひとこと'] - 1] = safe_(body);
    row[COL['表示名'] - 1] = safe_(by);
    row[COL['連絡先メール（非公開）'] - 1] = safe_(mail);
    row[COL['写真・動画フォルダ'] - 1] = url;
    row[COL['写真・動画の情報'] - 1] = JSON.stringify(info);
    row[COL['写っている人の許可'] - 1] = files.length ? 'はい' : '（写真・動画なし）';
    row[COL['個人情報なしの確認'] - 1] = 'はい';
    sh.appendRow(row);
  } finally {
    lock.releaseLock();
  }

  var to = prop_('NOTIFY_TO');
  if (to) {
    MailApp.sendEmail(to, '【DOYU千葉】新しい投稿が届きました（' + id + '）',
      '受付シートで中身を確認してください。承認するまでサイトには載りません。\n\nタイトル：' + title + '\n受付シート：https://docs.google.com/spreadsheets/d/' + prop_('SHEET_ID'));
  }
  return out_({ ok: true, id: id });
}

// シートで数式として扱われないようにする
function safe_(s) { return /^[=+\-@]/.test(s) ? "'" + s : s; }

function sheet_() {
  var ss = SpreadsheetApp.openById(prop_('SHEET_ID'));
  return ss.getSheetByName('受付') || ss.insertSheet('受付');
}

/** 最初に1回だけ実行：見出しと「状態」の選択肢を作る */
function setup() {
  var sh = sheet_();
  sh.getRange(1, 1, 1, HEAD.length).setValues([HEAD]).setFontWeight('bold');
  sh.setFrozenRows(1);
  var rule = SpreadsheetApp.newDataValidation().requireValueInList(STATES, true).setAllowInvalid(false).build();
  sh.getRange(2, COL['状態'], 1000, 1).setDataValidation(rule);
}

/** 受付シートを開いたときのメニュー（シートに紐づけたスクリプトにしたときに出る） */
function onOpen() {
  SpreadsheetApp.getUi().createMenu('DOYU投稿').addItem('公開用に書き出す', 'exportApproved').addToUi();
}

/**
 * 「公開OK」で、確認した人と公開OKにした人が別の人になっている行だけを書き出す。
 * 書き出すのは公開してよい項目だけ（連絡先メールは出さない）。
 */
function exportApproved() {
  var sh = sheet_();
  var rows = sh.getDataRange().getValues().slice(1);
  var stamp = Utilities.formatDate(new Date(), 'Asia/Tokyo', 'yyyyMMdd-HHmm');
  var outDir = DriveApp.getFolderById(prop_('FOLDER_ID')).createFolder('公開用_' + stamp);
  var posts = [], skipped = [];
  rows.forEach(function (r) {
    if (r[COL['状態'] - 1] !== '公開OK') return;
    var a = String(r[COL['確認した人'] - 1]).trim(), b = String(r[COL['公開OKにした人'] - 1]).trim();
    var id = String(r[COL['受付番号'] - 1]);
    if (!a || !b || a === b) { skipped.push(id); return; }
    var date = r[COL['公開OK日'] - 1] instanceof Date ? r[COL['公開OK日'] - 1] : new Date();
    var info = JSON.parse(r[COL['写真・動画の情報'] - 1] || '[]');
    var media = [];
    if (info.length) {
      var src = DriveApp.getFolderById(String(r[COL['写真・動画フォルダ'] - 1]).replace(/.*folders\//, '').replace(/[?#].*/, ''));
      info.forEach(function (m) {
        var copy = function (n) { var it = src.getFilesByName(n); if (it.hasNext()) it.next().makeCopy(id + '-' + n, outDir); return id + '-' + n; };
        var e = { type: m.type, file: copy(m.file), w: m.w, h: m.h };
        if (m.poster) e.poster = copy(m.poster);
        media.push(e);
      });
    }
    posts.push({
      id: 'u' + id.replace(/-/g, ''),
      date: Utilities.formatDate(date, 'Asia/Tokyo', 'yyyy-MM-dd'),
      kind: r[COL['種類'] - 1],
      branch: r[COL['支部'] - 1],
      title: String(r[COL['タイトル'] - 1]).replace(/^'/, ''),
      body: String(r[COL['ひとこと'] - 1]).replace(/^'/, ''),
      by: String(r[COL['表示名'] - 1]).replace(/^'/, ''),
      media: media
    });
  });
  outDir.createFile('approved.json', JSON.stringify({ exportedAt: stamp, posts: posts }, null, 2), 'application/json');
  SpreadsheetApp.getUi().alert(posts.length + '件を書き出しました（フォルダ：公開用_' + stamp + '）。' +
    (skipped.length ? '\n確認した人と公開OKにした人が同じ・空欄のため外した行：' + skipped.join(', ') : ''));
}

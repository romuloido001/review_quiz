// Google Apps Script backend: stores quiz scores in the "Scores" tab of this spreadsheet.
const SHEET_NAME = 'Scores';

function sheet_() {
  const ss = SpreadsheetApp.getActive();
  let s = ss.getSheetByName(SHEET_NAME);
  if (!s) { s = ss.insertSheet(SHEET_NAME); s.appendRow(['Timestamp','Name','Section','Score','Total','Time (s)','Topic','ts']); }
  return s;
}
function safe_(v, n) { v = String(v).trim().slice(0, n); return /^[=+\-@]/.test(v) ? "'" + v : v; } // block formula injection

function doPost(e) {
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents), score = Number(d.score), total = Number(d.total);
    if (!d.name || !d.section || isNaN(score) || isNaN(total) || score < 0 || score > total || total > 51) throw new Error('invalid');
    sheet_().appendRow([new Date(), safe_(d.name,30), safe_(d.section,20), score, total, Number(d.time)||0, safe_(d.topic||'all',10), Number(d.ts)||Date.now()]);
    return out_({ ok: true });
  } catch (err) { return out_({ ok: false }); }
  finally { lock.releaseLock(); }
}
function doGet() {
  const rows = sheet_().getDataRange().getValues().slice(1);
  return out_(rows.map(r => ({ name:r[1], section:r[2], score:r[3], total:r[4], time:r[5], topic:r[6], ts:r[7] })));
}
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

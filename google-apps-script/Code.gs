/**
 * SMS WALA — Google Sheets Lead Capture Apps Script
 * Target Sheet: https://docs.google.com/spreadsheets/d/1rsjaoVD-QK06ZgM5FuikGeFN4oNF2zl3xyTFl8maDEw/edit?usp=sharing
 *
 * Setup:
 * 1. Open the Google Sheet above -> Extensions -> Apps Script
 * 2. Replace any code in Code.gs with this file and click Save
 * 3. Click Deploy -> New deployment -> Select type: Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 4. Authorize permissions, copy the Web app URL (ends with /exec),
 *    and paste it into window.GOOGLE_SHEET.webAppUrl in js/content.js.
 */

const SHEET_ID = "1rsjaoVD-QK06ZgM5FuikGeFN4oNF2zl3xyTFl8maDEw";
const HEADERS = ["Timestamp", "Source", "Name", "Phone", "Email", "Service", "Message", "Page"];

function getTargetSheet_() {
  const ss = SpreadsheetApp.openById(SHEET_ID);
  const sheet = ss.getSheets()[0];
  if (sheet.getLastRow() === 0) {
    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setValues([HEADERS]);
    headerRange.setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function jsonReply_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  const sheet = getTargetSheet_();
  return jsonReply_({
    ok: true,
    sheetId: SHEET_ID,
    sheetName: sheet.getName(),
    rows: sheet.getLastRow(),
  });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    let data = {};
    if (e && e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (_) {
        data = e.parameter || {};
      }
    } else if (e && e.parameter) {
      data = e.parameter;
    }

    const sheet = getTargetSheet_();
    const timestamp = data.timestamp || Utilities.formatDate(new Date(), "Asia/Kolkata", "dd/MM/yyyy, hh:mm:ss a");
    const row = [
      String(timestamp),
      String(data.source || "Website"),
      String(data.name || ""),
      String(data.phone || ""),
      String(data.email || ""),
      String(data.service || ""),
      String(data.message || ""),
      String(data.page || ""),
    ];

    const nextRow = sheet.getLastRow() + 1;
    sheet.getRange(nextRow, 4).setNumberFormat("@"); // Keep phone numbers as plain text
    sheet.getRange(nextRow, 1, 1, row.length).setValues([row]);

    return jsonReply_({ ok: true, row: nextRow });
  } catch (err) {
    return jsonReply_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

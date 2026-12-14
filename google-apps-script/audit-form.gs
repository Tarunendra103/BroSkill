/**
 * broskill: free audit form handler (Google Apps Script)
 *
 * Paste this into the "broskill Audit Requests" Google Sheet:
 * Extensions > Apps Script. Then Deploy > New deployment > Web app.
 *
 * Every time someone submits the audit form on the website:
 *   1. a new row is added to this sheet
 *   2. an email with the details is sent to NOTIFY_EMAIL
 */

const NOTIFY_EMAIL = 'tarunendraparihar2005@gmail.com';
const SHEET_NAME = ''; // leave empty to use the first tab

function doPost(e) {
  const p = (e && e.parameter) || {};
  const clean = (v, max) => String(v || '').trim().slice(0, max);

  // Spam trap: real visitors never see or fill the "company" field.
  if (clean(p.company, 200)) return reply_({ ok: true });

  const name = clean(p.name, 120);
  const reach = clean(p.reach, 160);
  const site = clean(p.site, 300);
  const problem = clean(p.problem, 2000);
  if (!name || !reach) return reply_({ ok: false, error: 'missing-fields' });

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const book = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = SHEET_NAME ? book.getSheetByName(SHEET_NAME) : book.getSheets()[0];
    const when = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'dd MMM yyyy, h:mm a');
    sheet.appendRow([when, name, reach, site, problem, 'New', '']);

    const body = [
      'New free audit request from the broskill website',
      '',
      'Name: ' + name,
      'Contact: ' + reach,
      'Website: ' + (site || 'not given'),
      'What to look at: ' + (problem || 'not given'),
      'Received: ' + when + ' IST',
      '',
      'All requests: ' + book.getUrl(),
    ].join('\n');

    const options = { name: 'broskill website' };
    if (reach.indexOf('@') > 0) options.replyTo = reach;
    MailApp.sendEmail(NOTIFY_EMAIL, 'New audit request: ' + name + (site ? ' (' + site + ')' : ''), body, options);
  } finally {
    lock.releaseLock();
  }
  return reply_({ ok: true });
}

// Opening the web app link in a browser shows this, so you can check it is live.
function doGet() {
  return reply_({ ok: true, message: 'broskill audit form is live' });
}

function reply_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
